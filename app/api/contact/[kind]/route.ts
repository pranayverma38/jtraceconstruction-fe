import { NextResponse } from "next/server";
import { z } from "zod";

const consent = { privacyConsent: z.literal(true), marketingConsent: z.boolean().optional(), whatsappConsent: z.boolean().optional() };
const utm = { utmSource: z.string().optional(), utmMedium: z.string().optional(), utmCampaign: z.string().optional(), utmTerm: z.string().optional(), utmContent: z.string().optional() };
const schemas = {
  request: z.object({ firstName: z.string().min(1), lastName: z.string().min(1), email: z.email(), phone: z.string().min(6), ...consent, ...utm }),
  callback: z.object({ firstName: z.string().min(1), lastName: z.string().min(1), phone: z.string().min(6), callTime: z.string().min(1), ...consent, ...utm }),
  business: z.object({ fullName: z.string().min(1), companyName: z.string().min(1), email: z.email(), phone: z.string().min(6), ...consent, ...utm }),
} as const;

/**
 * Validates the enquiry the same way the client does. Delivery (CRM / e-mail / HubSpot) is intentionally not wired up:
 * plug your provider in where the TODO is.
 */
export async function POST(req: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  const schema = schemas[kind as keyof typeof schemas];
  if (!schema) return NextResponse.json({ ok: false }, { status: 404 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, issues: parsed.error.issues }, { status: 400 });
  // TODO: forward `parsed.data` to the CRM / mailbox of your choice.
  return NextResponse.json({ ok: true });
}
