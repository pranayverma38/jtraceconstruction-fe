import { NextResponse } from "next/server";
import { z } from "zod";
import { sendContactNotificationEmail } from "@/lib/cloudflareEmail";

const utm = { utmSource: z.string().optional(), utmMedium: z.string().optional(), utmCampaign: z.string().optional(), utmTerm: z.string().optional(), utmContent: z.string().optional() };
const BUDGET_THRESHOLD = 40;
// Keep in sync with BUDGET_MAX in components/pages/ContactPage.tsx.
const BUDGET_MAX = 150;
const schemas = {
  request: z
    .object({ firstName: z.string().min(1), lastName: z.string().min(1), email: z.email(), phone: z.string().min(6), budget: z.number().min(10).max(BUDGET_MAX), projectDescription: z.string().optional(), ...utm })
    .superRefine((v, ctx) => {
      if (v.budget < BUDGET_THRESHOLD && !v.projectDescription?.trim()) {
        ctx.addIssue({ code: "custom", path: ["projectDescription"], message: "Project description is required" });
      }
    }),
} as const;

/** Validates the enquiry the same way the client does, then e-mails it via Cloudflare's Email Sending API. */
export async function POST(req: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  const schema = schemas[kind as keyof typeof schemas];
  if (!schema) return NextResponse.json({ ok: false }, { status: 404 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, issues: parsed.error.issues }, { status: 400 });
  try {
    await sendContactNotificationEmail(parsed.data);
  } catch (err) {
    console.error("Failed to send contact notification email", err);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
