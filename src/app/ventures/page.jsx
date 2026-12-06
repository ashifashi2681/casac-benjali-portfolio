import BusinessOpportunities from '@/components/Ventures/BusinessOpportunities';
import Entrepreneur from '@/components/Ventures/Entrepreneur';
import EntrepreneurialJourney from '@/components/Ventures/EntrepreneurialJourney';
import Execution from '@/components/Ventures/Execution';
import IndustryVentures from '@/components/Ventures/IndustryVentures';
import Venture from '@/components/Ventures/Venture';
import React from 'react'

function Ventures() {
  return (
		<div className="bg-yellow-800">
			<BusinessOpportunities /* title, desc, button */ />
			<Entrepreneur /* title, desc, button */ />
			<EntrepreneurialJourney /* title, desc, button */ />
			<Venture /* title, desc, button */ />
			<IndustryVentures /* title, desc, button */ />
			<Execution /* title, desc, button */ />
		</div>
  );
}

export default Ventures


