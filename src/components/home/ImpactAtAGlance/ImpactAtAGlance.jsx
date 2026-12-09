import SectionTitle from "../../ui/SectionTitle";
import { IMPACTATGLANCE } from "@/data/home";
import Desc from "../../ui/Desc";
import Container from "@/components/ui/Container";
import MainCard from "@/components/ui/cards/MainCard";
import ImpactAtGlanceAnm from "./anm";

function ImpactAtAGlance() {
	return (
		<Container
			aria-labelledby="impact-heading"
			className="bg-background relative isolate overflow-hidden">
			<ImpactAtGlanceAnm />
			<span
				aria-hidden="true"
				className="pointer-events-none absolute top-[30%] left-1/2 z-0 h-[min(880px,90vw)] w-[min(880px,90vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.02)_40%,transparent_70%)]"
			/>

			<div className="relative z-10 mx-auto grid w-full max-w-6xl gap-[clamp(40px,6vw,72px)]">
				<SectionTitle
					eyebrow={IMPACTATGLANCE.eybrow}
					title={IMPACTATGLANCE.title}
				/>

				<div className="grid max-w-240 gap-5">
					<SectionTitle as="h5">
						{IMPACTATGLANCE.subTitle}
					</SectionTitle>
					<Desc id="impact-description" data={IMPACTATGLANCE.desc} />
				</div>
				<div id="impact-counter">
					<ul
						id="impact-stats"
						className="grid list-none grid-cols-1 gap-[clamp(18px,2vw,28px)] sm:grid-cols-2 lg:grid-cols-3">
						{IMPACTATGLANCE?.STATS.map((stat) => (
							<li key={stat.label}>
								<MainCard cardClass={"relative grid gap-3"}>
									<p className="flex flex-wrap items-baseline gap-1.5 text-xxl font-extrabold leading-none tracking-[-0.04em] tabular-nums text-foreground">
										{stat.value != null ? (
											<span
												data-count={stat.value}></span>
										) : (
											<span>{stat.display}</span>
										)}
										{stat.suffix ? (
											<span className="text-md font-bold tracking-[-0.01em] text-foreground/62">
												{stat.suffix}
											</span>
										) : null}
									</p>

									<h4 className="mt-1 text-sm font-bold leading-[1.3] tracking-[0.12em] text-foreground/90 uppercase">
										{stat.label}
									</h4>

									<p className="text-sm leading-[1.55] text-foreground-secondary">
										{stat.description}
									</p>
								</MainCard>
							</li>
						))}
					</ul>
				</div>
			</div>
		</Container>
	);
}

export default ImpactAtAGlance;
