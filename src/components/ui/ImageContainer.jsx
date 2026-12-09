import Image from "next/image";

const SIDE_STYLES = {
	top: {
		corners: { borderTopLeftRadius: 0, borderTopRightRadius: 0 },
		mask: "linear-gradient(to bottom, transparent 0%, black 28%)",
	},
	right: {
		corners: { borderTopRightRadius: 0, borderBottomRightRadius: 0 },
		mask: "linear-gradient(to left, transparent 0%, black 28%)",
	},
	bottom: {
		corners: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
		mask: "linear-gradient(to top, transparent 0%, black 28%)",
	},
	left: {
		corners: { borderTopLeftRadius: 0, borderBottomLeftRadius: 0 },
		mask: "linear-gradient(to right, transparent 0%, black 28%)",
	},
};

/**
 * Responsive, optimized image with a stable aspect-ratio frame.
 *
 * Provide descriptive alt text for informative images, or alt="" for images
 * that are purely decorative. Use `sizes` to match the rendered layout when
 * the image is displayed in a grid or a narrow column.
 */
function ImageContainer({
	src,
	alt,
	aspectRatio = "16 / 9",
	objectFit = "cover",
	objectPosition = "center",
	side,
	sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1200px",
	loading = "lazy",
	preload = false,
	quality = 100,
	placeholder,
	blurDataURL,
	className = "",
	frameClassName = "",
	imageClassName = "",
	interactive = true,
	caption,
	captionClassName = "",
	overlay,
	overlayClassName = "",
	style,
	frameStyle,
	imageStyle,
	...imageProps
}) {
	const sideStyle = SIDE_STYLES[side];
	const figureClasses = ["group w-full", className].filter(Boolean).join(" ");
	const frameClasses = [
		"relative isolate w-full overflow-hidden rounded-2xl bg-surface shadow-[0_18px_56px_rgba(0,0,0,0.2)] ring-0 ring-inset ring-white/10 transition-[box-shadow,ring-color] duration-500 motion-reduce:transition-none",
		interactive
			? "group-hover:shadow-[0_24px_72px_rgba(0,0,0,0.28)] group-hover:ring-white/20"
			: "",
		frameClassName,
	]
		.filter(Boolean)
		.join(" ");
	const imageClasses = [
		"object-cover transition-transform duration-700 ease-out motion-reduce:transition-none",
		interactive ? "group-hover:scale-[1.035]" : "",
		imageClassName,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<figure className={figureClasses} style={style}>
			<div
				className={frameClasses}
				style={{
					aspectRatio,
					...(sideStyle ? { backgroundColor: "transparent" } : {}),
					...frameStyle,
					...sideStyle?.corners,
				}}>
				<Image
					{...imageProps}
					src={src}
					alt={alt}
					fill
					sizes={sizes}
					loading={loading}
					preload={preload}
					quality={quality}
					placeholder={placeholder}
					blurDataURL={blurDataURL}
					className={imageClasses}
					style={{
						objectFit,
						objectPosition,
						...imageStyle,
						...(sideStyle
							? {
								maskImage: sideStyle.mask,
								WebkitMaskImage: sideStyle.mask,
							}
							: {}),
					}}
				/>
				{overlay ? (
					<div
						aria-hidden="true"
						className={[
							"pointer-events-none absolute inset-0",
							overlayClassName,
						]
							.filter(Boolean)
							.join(" ")}>
						{overlay}
					</div>
				) : null}
			</div>
			{caption ? (
				<figcaption
					className={[
						"mt-3 text-sm leading-relaxed text-foreground-secondary",
						captionClassName,
					]
						.filter(Boolean)
						.join(" ")}>
					{caption}
				</figcaption>
			) : null}
		</figure>
	);
}

export default ImageContainer;
