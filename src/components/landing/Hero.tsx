import { Eyebrow } from "../ui/Eyebrow";
import { UploadPanel } from "./UploadPanel";

export function Hero() {
	return (
		<section className="relative overflow-hidden">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(80%_62%_at_50%_-14%,#dce8ff_0%,#f4eeda_45%,transparent_75%)]"
			/>

			<div className="relative mx-auto max-w-[1200px] px-5 pt-16 pb-16 text-center sm:pt-24">
				<div className="flex justify-center">
					<Eyebrow>Upload · Score · Rank</Eyebrow>
				</div>

				<h1 className="mx-auto mt-5 max-w-3xl text-5xl font-semibold tracking-normal text-balance sm:text-6xl">
					Find the signal in your leads
				</h1>

				<p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-muted text-balance">
					Drop in a raw lead export. <b>Signal</b> cleans it, scores fit and
					buying intent separately, and hands back a ranked list where every row says
					why it landed where it did.
				</p>

				<div className="mt-10">
					<UploadPanel />
				</div>
			</div>
		</section>
	);
}
