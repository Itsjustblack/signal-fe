import { Hero } from "../components/landing/Hero";
import { ExampleOutput } from "../components/landing/ExampleOutput";
import { Pipeline } from "../components/landing/Pipeline";
import { ScoreBreakdown } from "../components/landing/ScoreBreakdown";
import { DecisionMatrix } from "../components/landing/DecisionMatrix";
import { RunHistory } from "../components/landing/RunHistory";

export function LandingPage() {
	return (
		<main>
			<Hero />
			<RunHistory />
			<ExampleOutput />
			<Pipeline />
			<ScoreBreakdown />
			<DecisionMatrix />
		</main>
	);
}
