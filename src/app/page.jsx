import Hero from "@/components/home/Hero/Hero";
import ImpactAtAGlance from "@/components/home/ImpactAtAGlance/ImpactAtAGlance";
import MyExpertise from "@/components/home/MyExpertise";
import PerformanceBusinessCoaching from "@/components/home/PerformanceBusinessCoaching";
import SalesLeadershipCoaching from "@/components/home/SalesLeadershipCoaching";
import StrategicConsulting from "@/components/home/StrategicConsulting";

import FeaturedProgrammesBooks from "@/components/home/FeaturedProgrammesBooks";
import UnlockYourNextLevel from "@/components/home/UnlockYourNextLevel";

export default function Home() {
	return (
		<div className="bg-amber-800">
			{/* <Hero /> */}
			<ImpactAtAGlance /* tile, desc */ />
			<MyExpertise /* tile, desc */ />
			<PerformanceBusinessCoaching /* tile, desc */ />
			<StrategicConsulting /* tile, desc */ />
			<SalesLeadershipCoaching /* tile, desc */ />
			<FeaturedProgrammesBooks /* container */ />;
			<UnlockYourNextLevel /* tile, desc */ />
		</div>
	);
}
