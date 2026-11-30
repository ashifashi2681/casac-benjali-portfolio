"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";

const ENQUIRY_TYPES = ["Consulting", "Coaching", "Sales", "Training", "Business Opportunity", "Other"];
const INITIAL_FORM = { name: "", email: "", phone: "", organisation: "", type: "", message: "", website: "" };

function Enquiry() {
	const rootRef = useRef(null);
	const [form, setForm] = useState(INITIAL_FORM);
	const [errors, setErrors] = useState({});
	const [status, setStatus] = useState("idle");

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const stored = window.sessionStorage.getItem("enquiryTopic") || "";
		const topic = params.get("topic") || stored;
		if (topic) {
			const matched = ENQUIRY_TYPES.find((type) => topic.toLowerCase().startsWith(type.toLowerCase()));
			setForm((current) => ({ ...current, type: matched || "Other" }));
		}
	}, []);

	useGsap(() => {
		const root = rootRef.current;
		if (!root) return;
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		return gsap.from(root.querySelectorAll("[data-enquiry-reveal]"), { y: reducedMotion ? 0 : 22, opacity: reducedMotion ? 1 : 0, duration: reducedMotion ? 0.01 : 0.7, ease: "power3.out", stagger: reducedMotion ? 0 : 0.08, scrollTrigger: { trigger: root, start: "top 78%", toggleActions: "play none none reverse" } });
	}, { scope: rootRef });

	const updateField = (event) => {
		const { name, value } = event.target;
		setForm((current) => ({ ...current, [name]: value }));
		if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
		if (status !== "idle") setStatus("idle");
	};

	const validate = () => {
		const nextErrors = {};
		if (!form.name.trim()) nextErrors.name = "Please enter your name.";
		if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) nextErrors.email = "Please enter a valid email address.";
		if (!ENQUIRY_TYPES.includes(form.type)) nextErrors.type = "Please choose an enquiry type.";
		if (!form.message.trim()) nextErrors.message = "Please tell us a little about your requirements.";
		return nextErrors;
	};

	const submitForm = async (event) => {
		event.preventDefault();
		const nextErrors = validate();
		if (Object.keys(nextErrors).length) {
			setErrors(nextErrors);
			return;
		}
		setStatus("submitting");
		try {
			const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
			if (!response.ok) throw new Error("Submission failed");
			setForm(INITIAL_FORM);
			setErrors({});
			setStatus("success");
		} catch {
			setStatus("error");
		}
	};

	const fieldClass = (name) => `peer w-full rounded-lg border bg-white/[0.035] px-4 pb-3 pt-6 text-base text-[#f4f7fa] outline-none transition-colors placeholder:text-transparent focus:border-[#aa91d1] ${errors[name] ? "border-red-300/80" : "border-white/15"}`;
	const labelClass = "pointer-events-none absolute left-4 top-4 origin-left text-sm text-[#9ba2ae] transition-all duration-200 peer-placeholder-shown:top-5 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:scale-[0.78] peer-focus:text-[#c2a8ea] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:scale-[0.78]";

	return (
		<Container
			ref={rootRef}
			id="enquiry"
			aria-labelledby="enquiry-heading"
			className="relative isolate overflow-hidden bg-[#09090e]  text-[#f4f7fa]">
				<span
					aria-hidden="true"
					className="pointer-events-none absolute -left-[15%] top-[4%] h-[min(62vw,760px)] w-[min(62vw,760px)] rounded-full bg-[radial-gradient(circle,rgba(142,105,205,0.16)_0%,rgba(88,59,142,0.055)_42%,transparent_70%)]"
				/>
				<div className="relative mx-auto grid max-w-[78rem] gap-12 lg:grid-cols-[minmax(0,0.84fr)_minmax(28rem,1.16fr)] lg:items-start lg:gap-[clamp(62px,9vw,132px)]">
					<div data-enquiry-reveal="" className="lg:sticky lg:top-28">
						<p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b998e7]">
							Let&apos;s connect
						</p>
						<h2
							id="enquiry-heading"
							className="mt-5 max-w-[12ch] text-xxxxl font-extrabold leading-[0.94] tracking-[-0.06em] sm:text-xxxxxl">
							Tell Us What You&apos;re Looking to Achieve.
						</h2>
						<p className="mt-7 max-w-[46ch] text-base leading-[1.75] text-[#a8a9b2]">
							Have a business goal, a challenge to solve, or a
							development opportunity to explore? Share your
							requirements with Casac Benjali and start a
							conversation about the right way forward.
						</p>
						<div className="mt-10 border-l border-[#aa91d1]/55 pl-5">
							<p className="text-xs uppercase tracking-[0.16em] text-[#81818c]">
								A considered first step
							</p>
							<p className="mt-3 max-w-[34ch] text-md font-semibold leading-[1.45] text-[#e0dbe9]">
								Tell us where you are now and what you&apos;d
								like to move towards.
							</p>
						</div>
					</div>

					<div
						data-enquiry-reveal=""
						className="rounded-[1.4rem] border border-white/10 bg-[#12121a]/90 p-[clamp(22px,5vw,48px)] shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-md">
						<div className="flex items-center justify-between border-b border-white/10 pb-5">
							<h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#d9d2e8]">
								Send your enquiry
							</h3>
							<span className="text-xxs uppercase tracking-[0.14em] text-[#777582]">
								Secure contact form
							</span>
						</div>
						<form
							onSubmit={submitForm}
							noValidate
							className="mt-7 space-y-5">
							<div className="grid gap-5 sm:grid-cols-2">
								<label className="relative block">
									<input
										name="name"
										value={form.name}
										onChange={updateField}
										placeholder="Full Name"
										autoComplete="name"
										className={fieldClass("name")}
									/>
									<span className={labelClass}>
										Full Name{" "}
										<span className="text-[#b998e7]">
											*
										</span>
									</span>
									{errors.name && (
										<span className="mt-1 block text-xs text-red-300">
											{errors.name}
										</span>
									)}
								</label>
								<label className="relative block">
									<input
										name="email"
										value={form.email}
										onChange={updateField}
										placeholder="Email Address"
										type="email"
										autoComplete="email"
										className={fieldClass("email")}
									/>
									<span className={labelClass}>
										Email Address{" "}
										<span className="text-[#b998e7]">
											*
										</span>
									</span>
									{errors.email && (
										<span className="mt-1 block text-xs text-red-300">
											{errors.email}
										</span>
									)}
								</label>
								<label className="relative block">
									<input
										name="phone"
										value={form.phone}
										onChange={updateField}
										placeholder="Phone / WhatsApp Number"
										autoComplete="tel"
										className={fieldClass("phone")}
									/>
									<span className={labelClass}>
										Phone / WhatsApp Number
									</span>
								</label>
								<label className="relative block">
									<input
										name="organisation"
										value={form.organisation}
										onChange={updateField}
										placeholder="Organisation / Company"
										autoComplete="organization"
										className={fieldClass("organisation")}
									/>
									<span className={labelClass}>
										Organisation / Company
									</span>
								</label>
							</div>
							<fieldset>
								<legend className="mb-3 text-sm text-[#9ba2ae]">
									Enquiry Type{" "}
									<span className="text-[#b998e7]">*</span>
								</legend>
								<div className="flex flex-wrap gap-2">
									{ENQUIRY_TYPES.map((type) => (
										<button
											key={type}
											type="button"
											onClick={() =>
												updateField({
													target: {
														name: "type",
														value: type,
													},
												})
											}
											className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-200 ${
												form.type === type
													? "border-[#b998e7] bg-[#b998e7]/15 text-[#e9ddfb]"
													: "border-white/15 text-[#9ba2ae] hover:border-[#b998e7]/60 hover:text-white"
											}`}>
											{type}
										</button>
									))}
								</div>
								{errors.type && (
									<span className="mt-2 block text-xs text-red-300">
										{errors.type}
									</span>
								)}
							</fieldset>
							<label className="relative block">
								<textarea
									name="message"
									value={form.message}
									onChange={updateField}
									placeholder="Your Message"
									rows={5}
									className={`${fieldClass(
										"message"
									)} resize-y`}
								/>
								<span className={labelClass}>
									Your Message{" "}
									<span className="text-[#b998e7]">*</span>
								</span>
								{errors.message && (
									<span className="mt-1 block text-xs text-red-300">
										{errors.message}
									</span>
								)}
							</label>
							<label
								className="absolute left-[-9999px] h-px w-px overflow-hidden"
								aria-hidden="true">
								Website
								<input
									name="website"
									value={form.website}
									onChange={updateField}
									tabIndex={-1}
									autoComplete="off"
								/>
							</label>
							<div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
								<p className="text-xs leading-relaxed text-[#777582]">
									Required fields are marked with an asterisk.
								</p>
								<button
									type="submit"
									disabled={status === "submitting"}
									className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-lg bg-[#b998e7] px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#17121e] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#cbb3f1] hover:shadow-[0_16px_32px_rgba(185,152,231,0.2)] disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
									{status === "submitting"
										? "Sending…"
										: "Send My Enquiry"}
									{/* <Arrow /> */}
								</button>
							</div>
							{status === "success" && (
								<p
									role="status"
									className="rounded-lg border border-emerald-300/25 bg-emerald-300/10 px-4 py-3 text-sm text-emerald-200">
									Thank you for reaching out. Your enquiry has
									been submitted successfully.
								</p>
							)}
							{status === "error" && (
								<p
									role="alert"
									className="rounded-lg border border-red-300/25 bg-red-300/10 px-4 py-3 text-sm text-red-200">
									We couldn&apos;t submit your enquiry right
									now. Please try again.
								</p>
							)}
						</form>
					</div>
				</div>
		</Container>
	);
}

export default Enquiry;
