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
		<div className="">
			{/* <Hero /> */}
			<ImpactAtAGlance /* tile, desc, button */ />
			<MyExpertise /* tile, desc, button */ />
			<PerformanceBusinessCoaching /* tile, desc, button */ />
			<StrategicConsulting /* tile, desc, button */ />
			<SalesLeadershipCoaching /* tile, desc, button */ />
			<FeaturedProgrammesBooks /* container, button, image */ />;
			<UnlockYourNextLevel /* tile, desc, button */ />
		</div>
	);
}
