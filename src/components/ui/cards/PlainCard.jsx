const CARD_CLASSES =
	"grid w-full min-w-0 rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-md transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.06]";

const SIZE_CLASSES = {
	normal: "gap-2 p-4 sm:p-5 lg:p-6",
	sm: "gap-1.5 p-3 sm:p-4 lg:p-5",
};

const ALIGN_CLASSES = {
	left: "text-left",
	center: "text-center",
	right: "text-right",
	justify: "text-justify",
	start: "text-start",
	end: "text-end",
};

function PlainCard({
	children,
	className = "",
	align = "left",
	size = "normal",
	...props
}) {
	return (
		<article
			className={`${CARD_CLASSES} ${SIZE_CLASSES[size] ?? SIZE_CLASSES.normal} ${ALIGN_CLASSES[align] ?? ALIGN_CLASSES.left} ${className}`.trim()}
			{...props}>
			{children}
		</article>
	);
}

export default PlainCard;
