const VARIANT_CLASSES = {
	primary:
		"border-brand-gold/30 hover:border-brand-gold/50",
	secondary:
		"border-brand-blue/30 hover:border-brand-blue/50",
};

const BASE_CLASSES =
	"group relative flex items-center gap-4 overflow-hidden rounded-xl border bg-surface/70 p-[clamp(16px,2vw,22px)] transition-colors duration-300 hover:bg-surface-hover";

function LinupCard({
	children,
	variant = "primary",
	as: Component = "article",
	className = "",
	...props
}) {
	const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary;

	return (
		<Component
			className={`${BASE_CLASSES} ${variantClass} ${className}`.trim()}
			{...props}>
			{children}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-brand-blue to-brand-gold transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:scale-x-100"
			/>
		</Component>
	);
}

export default LinupCard;
