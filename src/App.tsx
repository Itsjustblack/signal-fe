import { Navigate, Route, Routes, useParams } from "react-router";
import { TopBar } from "./components/TopBar";
import { SiteFooter } from "./components/SiteFooter";
import { LandingPage } from "./pages/LandingPage";
import { RunPage } from "./pages/RunPage";
import { RowsPage } from "./pages/RowsPage";
import { useRun } from "./hooks/useRuns";

/** The crumb reads the same cache the page does, so it costs nothing extra. */
function RunCrumb() {
	const { id = "" } = useParams();
	const { data: run } = useRun(id);
	return <TopBar crumb={run?.title ?? "Run"} />;
}

function HomeRoute() {
	return (
		<div className="flex min-h-dvh flex-col">
			<TopBar />
			<div className="flex-1">
				<LandingPage />
			</div>
			<SiteFooter />
		</div>
	);
}

function RunRoute() {
	const { id = "" } = useParams();
	return (
		<div className="flex min-h-dvh flex-col">
			<RunCrumb />
			<div className="flex-1">
				<RunPage id={id} />
			</div>
			<SiteFooter />
		</div>
	);
}

function DataRoute() {
	const { id = "" } = useParams();
	return (
		<div className="flex min-h-dvh flex-col">
			<RunCrumb />
			<RowsPage id={id} />
		</div>
	);
}

export default function App() {
	return (
		<Routes>
			<Route
				path="/"
				element={<HomeRoute />}
			/>
			<Route
				path="/runs/:id"
				element={<RunRoute />}
			/>
			<Route
				path="/runs/:id/data"
				element={<DataRoute />}
			/>
			<Route
				path="*"
				element={
					<Navigate
						to="/"
						replace
					/>
				}
			/>
		</Routes>
	);
}
