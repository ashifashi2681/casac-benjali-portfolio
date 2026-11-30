import React from 'react'

function TransformationLine({array}) {
  return (
		<>
			{array.map((word, i) => (
				<span
					key={word}
					className="inline-flex items-baseline gap-[clamp(16px,3vw,40px)]">
					<span
						data-word=""
						className="text-[clamp(1.6rem,1rem+2.6vw,4rem)] font-extrabold leading-none tracking-[-0.04em] text-slate-500">
						{word}
					</span>
					{i < array.length - 1 ? (
						<span
							aria-hidden="true"
							className="text-[clamp(1rem,0.7rem+1.4vw,2rem)] font-bold text-slate-700">
							→
						</span>
					) : null}
				</span>
			))}
		</>
  );
}

export default TransformationLine