"use client";
import { Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { M } from "@/lib/messages";
import { Button } from "@/components/Button";
import { ContactDetails } from "@/components/ContactDetails";
import { Icon } from "@/components/Icon";
import { NavLink } from "@/components/NavLink";
import { SplitReveal } from "@/components/SplitReveal";
import { useLenis } from "@/components/SmoothScroll";

const C = M.Contact;
const F = C.formFields;

/* ------------------------------ left: cover image ------------------------------ */
function Cover({ isSubmitted }: { isSubmitted: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const to = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);

  useGSAP(
    () => {
      if (!img.current) return;
      to.current = {
        x: gsap.quickTo(img.current, "x", { duration: 1.2, ease: "power3" }),
        y: gsap.quickTo(img.current, "y", { duration: 1.2, ease: "power3" }),
      };
    },
    { scope: root },
  );
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!to.current) return;
      to.current.x((e.clientX - window.innerWidth / 2) * 0.05);
      to.current.y((e.clientY - window.innerHeight / 2) * 0.05);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div ref={root} className="relative flex h-full w-full items-end pb-25 pl-24 max-lg:items-start max-lg:px-10 max-lg:pt-30 max-lg:pb-20 max-md:px-6 max-md:pt-27 max-md:pb-15">
      <div className={cn("absolute inset-0 overflow-hidden", isSubmitted ? "max-lg:block" : "max-lg:hidden")}>
        <img ref={img} src="https://pub-1e975e515b6c46b9b238f5c847c06be6.r2.dev/images/4001university-43.webp" alt="Contact cover image" draggable={false} loading="eager" className="absolute inset-0 h-full w-full scale-120 object-cover" />
      </div>
      <div className={cn("text-cream relative z-1 gap-5 max-lg:flex max-lg:w-full max-lg:justify-between max-md:flex-col", isSubmitted ? "max-lg:pointer-events-none max-lg:opacity-0" : "max-lg:pointer-events-auto max-lg:opacity-100")}>
        <SplitReveal as="h1" className="heading-1 text-sand uppercase max-lg:flex-1">
          {C.title} <span className="block">{C.request}</span>
        </SplitReveal>
        <SplitReveal as="p" type="paragraph" triggerVars={{ start: "top bottom" }} className="paragraph text-sand mt-10 max-w-140 max-lg:mt-0 max-lg:max-w-60 max-md:max-w-full">
          {C.description}
        </SplitReveal>
      </div>
    </div>
  );
}

/* ------------------------------ form primitives ------------------------------ */
const inputCls = "border-green text-sand focus-visible:border-cream";
const labelCls = "text-golden";
const errCls = "text-error xsmall absolute -bottom-1 left-0 mt-1 translate-y-full text-[0.75rem]";

function Field({ id, label, type = "text", error, className, ...reg }: { id: string; label: string; type?: string; error?: string; className?: string } & Record<string, unknown>) {
  return (
    <div className={cn("relative", className)}>
      <div className="flex flex-col-reverse">
        <input id={id} type={type} className={cn("paragraph h-7 w-full min-w-0 rounded-none border-0 border-b bg-transparent px-0 pt-1 pb-1 shadow-none transition-all outline-none", inputCls, error && "border-error!")} {...reg} />
        <label htmlFor={id} className={cn("small mb-2 flex items-center gap-2 leading-none uppercase select-none", labelCls)}>{label}</label>
      </div>
      {error && <p className={errCls}>{error}</p>}
    </div>
  );
}

function TextAreaField({ id, label, error, className, ...reg }: { id: string; label: string; error?: string; className?: string } & Record<string, unknown>) {
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={id} className={cn("small mb-2 flex items-center gap-2 leading-none uppercase select-none", labelCls)}>{label}</label>
      <textarea id={id} rows={5} className={cn("paragraph text-sand w-full min-w-0 resize-none rounded-[1.5rem] border bg-transparent px-4 py-3 shadow-none transition-all outline-none", inputCls, error && "border-error!")} {...reg} />
      {error && <p className={cn(errCls, "-bottom-1")}>{error}</p>}
    </div>
  );
}

/* ------------------------------ budget slider ------------------------------ */
const BUDGET_MIN = 10;
const BUDGET_MAX = 150;
const BUDGET_STEP = 1;
const BUDGET_DEFAULT = 80;
const fmtK = (v: number) => `$${v}K${v >= BUDGET_MAX ? "+" : ""}`;

function BudgetSlider({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  const percent = ((value - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100;
  const bubbleLeft = Math.min(94, Math.max(6, percent));
  return (
    <div className="relative">
      <label className={cn("small mb-8 flex items-center gap-2 leading-none uppercase select-none", labelCls)}>{label}</label>
      <div className="relative mt-10 mb-3">
        <div
          aria-hidden
          className="text-cream small absolute bottom-full mb-3 -translate-x-1/2 whitespace-nowrap transition-[left] duration-150 ease-out"
          style={{ left: `${bubbleLeft}%` }}
        >
          {fmtK(value)}
        </div>
        <input
          type="range"
          min={BUDGET_MIN}
          max={BUDGET_MAX}
          step={BUDGET_STEP}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="budget-slider"
          style={{ "--range-progress": `${percent}%` } as CSSProperties}
          aria-label={label}
        />
      </div>
      <div className="text-cream-dark small flex justify-between">
        <span>{fmtK(BUDGET_MIN)}</span>
        <span>{fmtK(BUDGET_MAX)}</span>
      </div>
    </div>
  );
}

function SubmitBlock({ submitting, rootError }: { submitting: boolean; rootError?: string }) {
  return (
    <>
      {rootError && <p className="text-error text-[0.75rem]">{rootError}</p>}
      <Button type="submit" variant="darkFill" className="max-md:w-full" disabled={submitting}>
        {submitting ? F.submitting : F.submitRequest} <Icon name="arrow_right" className="h-2.25 w-6" />
      </Button>
      <div className="mt-6 border-t border-current/20 pt-6">
        <div className="small text-green mb-4">{F.contactParagraph}</div>
        <ContactDetails className="grid gap-4" labelClassName="text-golden" valueClassName="text-golden" />
      </div>
    </>
  );
}

const phone = z.string().min(6, F.phone.error);

async function post(kind: string, body: Record<string, unknown>, utm: Record<string, string | undefined>) {
  const res = await fetch(`/api/contact/${kind}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, ...utm }) });
  return res.ok;
}

function useUtm() {
  const sp = useSearchParams();
  const k = ["utmSource", "utmMedium", "utmCampaign", "utmTerm", "utmContent"] as const;
  return Object.fromEntries(k.map((x) => [x, sp.get(x) ?? undefined])) as Record<string, string | undefined>;
}

/* ------------------------------ the request form ------------------------------ */
const requestSchema = z
  .object({
    firstName: z.string().min(1, F.firstName.error),
    lastName: z.string().min(1, F.lastName.error),
    email: z.email(F.email.errorInvalid).min(1, F.email.error),
    phone,
    budget: z.number().min(BUDGET_MIN).max(BUDGET_MAX),
    projectDescription: z.string().optional(),
  })
  .superRefine((v, ctx) => {
    if (v.budget < BUDGET_DEFAULT && !v.projectDescription?.trim()) {
      ctx.addIssue({ code: "custom", path: ["projectDescription"], message: F.projectDescription.error });
    }
  });
type RequestValues = z.infer<typeof requestSchema>;

function RequestForm({ onSuccess }: { onSuccess: () => void }) {
  const utm = useUtm();
  const {
    register,
    handleSubmit,
    control,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RequestValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: { firstName: "", lastName: "", email: "", phone: "", budget: BUDGET_DEFAULT, projectDescription: "" },
  });
  const showDescription = watch("budget") < BUDGET_DEFAULT;
  const submit = async (v: RequestValues) => {
    try {
      if (!(await post("request", v, utm))) return void setError("root", { message: F.submitError });
      onSuccess();
    } catch {
      setError("root", { message: F.submitError });
    }
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="flex h-full flex-col justify-start gap-14 max-md:justify-start max-md:gap-10" noValidate>
      <div className="grid grid-cols-2 gap-5 gap-y-15 max-lg:gap-y-10">
        <Field id="request-first-name" label={F.firstName.label} className="max-md:col-span-2" error={errors.firstName?.message} {...register("firstName")} />
        <Field id="request-last-name" label={F.lastName.label} className="max-md:col-span-2" error={errors.lastName?.message} {...register("lastName")} />
        <Field id="request-email" label={F.email.label} type="email" className="max-md:col-span-2" error={errors.email?.message} {...register("email")} />
        <Field id="request-phone" label={F.phone.label} type="tel" className="max-md:col-span-2" error={errors.phone?.message} {...register("phone")} />
        <div className="col-span-2 max-md:pb-4">
          <Controller control={control} name="budget" render={({ field }) => <BudgetSlider value={field.value} onChange={field.onChange} label={F.budget.label} />} />
        </div>
        <div
          className={cn(
            "col-span-2 grid overflow-hidden transition-all duration-500 ease-out",
            showDescription ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
          aria-hidden={!showDescription}
        >
          <div className="min-h-0 overflow-hidden">
            <TextAreaField
              id="request-project-description"
              label={F.projectDescription.label}
              className={cn("col-span-2 transition-transform duration-500 ease-out", showDescription ? "translate-y-0" : "-translate-y-4")}
              error={errors.projectDescription?.message}
              disabled={!showDescription}
              {...register("projectDescription")}
            />
          </div>
        </div>
      </div>
      <div className="space-y-15">
        <SubmitBlock submitting={isSubmitting} rootError={errors.root?.message} />
      </div>
      <span aria-hidden className="block h-0" />
    </form>
  );
}

/* ------------------------------ thank-you ------------------------------ */
function ThankYou() {
  const t = C.thankYou;
  return (
    <div className="flex h-full max-w-110 flex-col items-start justify-center gap-15 max-lg:max-w-none max-lg:items-center max-lg:py-20">
      <SplitReveal as="p" className="heading-2 text-cream-dark max-lg:text-center">
        {t.message}
      </SplitReveal>
      <NavLink href="/" className="text-accent border-b-accent link inline-block border-b uppercase transition-all duration-600 hover:opacity-60">{t.closePage}</NavLink>
    </div>
  );
}

function ContactSection({ setIsSubmitted }: { setIsSubmitted: (b: boolean) => void }) {
  const lenisRef = useLenis();
  const [done, setDone] = useState(false);

  useEffect(() => {
    setIsSubmitted(done);
    if (done) lenisRef.current?.scrollTo(0);
  }, [done, setIsSubmitted, lenisRef]);

  if (done) return <ThankYou />;

  return (
    <div className="flex h-full w-full flex-col items-center">
      <div className="grid w-full max-w-160 flex-1 pt-15 pb-25 max-xl:max-w-full max-xl:pt-8 max-lg:pt-10 max-lg:pb-15">
        <div className="col-start-1 row-start-1 h-full w-full">
          <RequestForm onSuccess={() => setDone(true)} />
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="bg-pine-green flex min-h-screen transition lg:h-screen lg:overflow-hidden max-lg:flex-col">
      <div className="w-1/2 lg:h-screen max-xl:w-[55%] max-lg:w-full">
        <Cover isSubmitted={submitted} />
      </div>
      <div data-lenis-prevent className="w-1/2 pt-40 transition lg:h-screen lg:overflow-y-auto lg:overscroll-contain max-xl:w-[45%] max-lg:w-full max-lg:pt-0">
        <div className="mx-auto w-full max-w-180 max-xl:max-w-full max-xl:px-17 max-lg:px-10 max-md:px-6">
          <Suspense fallback={null}>
            <ContactSection setIsSubmitted={setSubmitted} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
