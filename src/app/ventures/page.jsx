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
			<BusinessOpportunities /* title, desc */ />
			<Entrepreneur /* title, desc */ />
			<EntrepreneurialJourney /* title, desc */ />
			<Venture /* title, desc */ />
			<IndustryVentures /* title, desc */ />
			<Execution /* title, desc */ />
		</div>
  );
}

export default Ventures

