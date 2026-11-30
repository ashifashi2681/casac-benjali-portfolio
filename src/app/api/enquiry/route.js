import { NextResponse } from "next/server";

const ENQUIRY_TYPES = new Set(["Consulting", "Coaching", "Sales", "Training", "Business Opportunity", "Other"]);

function clean(value, limit) {
	return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

export async function POST(request) {
	try {
		const body = await request.json();
		if (clean(body.website, 200)) return NextResponse.json({ ok: true });

		const name = clean(body.name, 120);
		const email = clean(body.email, 180);
		const type = clean(body.type, 60);
		const message = clean(body.message, 4000);
		const phone = clean(body.phone, 60);
		const organisation = clean(body.organisation, 180);
		if (!name || !/^\S+@\S+\.\S+$/.test(email) || !ENQUIRY_TYPES.has(type) || !message) {
			return NextResponse.json({ error: "Please check the required fields." }, { status: 400 });
		}

		/* Connect this validated payload to the chosen email/CRM provider here. */
		return NextResponse.json({ ok: true }, { status: 201 });
	} catch {
		return NextResponse.json({ error: "Invalid enquiry payload." }, { status: 400 });
	}
}
