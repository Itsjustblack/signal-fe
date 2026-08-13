import { LinkButton } from "../ui/Button";
import { ArrowLeftIcon } from "../icons";
import { paths } from "../../lib/paths";

export function RunMissing() {
	return (
		<div className="mx-auto max-w-[1200px] px-5 py-24 text-center">
			<h1 className="text-2xl font-semibold tracking-tight">Can't find that run.</h1>
			<p className="mx-auto mt-3 max-w-md text-[15px] text-muted">
				It may still be processing, or the link is wrong. Check the run list, or upload the export
				again.
			</p>
			<div className="mt-7 flex justify-center">
				<LinkButton to={paths.home()} pill size="lg">
					<ArrowLeftIcon className="size-4" />
					Back to upload
				</LinkButton>
			</div>
		</div>
	);
}
