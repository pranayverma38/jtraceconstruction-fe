"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, Controller, type FieldErrors } from "react-hook-form";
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
        <img ref={img} src="/contact/contact.webp" alt="Contact cover image" draggable={false} loading="eager" className="absolute inset-0 h-full w-full scale-120 object-cover" />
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
type Theme = "green" | "grey";
const T = {
  green: {
    input: "border-green text-sand focus-visible:border-cream",
    label: "text-golden",
    box: "border-green data-[state=checked]:bg-cream",
    consent: "text-cream-dark",
    note: "text-green",
  },
  grey: {
    input: "border-grey text-light-grey focus-visible:border-light-grey",
    label: "text-grey",
    box: "border-grey data-[state=checked]:bg-light-grey",
    consent: "text-light-grey",
    note: "text-light-grey",
  },
};
const errCls = "text-error xsmall absolute -bottom-1 left-0 mt-1 translate-y-full text-[0.75rem]";

function Field({ id, label, type = "text", theme, error, className, ...reg }: { id: string; label: string; type?: string; theme: Theme; error?: string; className?: string } & Record<string, unknown>) {
  return (
    <div className={cn("relative", className)}>
      <div className="flex flex-col-reverse">
        <input id={id} type={type} className={cn("paragraph h-7 w-full min-w-0 rounded-none border-0 border-b bg-transparent px-0 pt-1 pb-1 shadow-none transition-all outline-none", T[theme].input, error && "border-error!")} {...reg} />
        <label htmlFor={id} className={cn("small mb-2 flex items-center gap-2 leading-none uppercase select-none", T[theme].label)}>{label}</label>
      </div>
      {error && <p className={errCls}>{error}</p>}
    </div>
  );
}

function ConsentLabel({ name, id, className }: { name: string; id: string; className: string }) {
  const label = (F as unknown as Record<string, { label: string }>)[name].label;
  const m = label.match(/^(.*)<privacyLink>(.*)<\/privacyLink>(.*)$/);
  return (
    <label htmlFor={id} className={cn("small flex items-center gap-2 leading-none select-none", className)}>
      {m ? (
        <>
          {m[1]}
          <NavLink href="#" className="underline underline-offset-2 transition hover:opacity-70" onClick={(e) => e.stopPropagation()}>{m[2]}</NavLink>
          {m[3]}
        </>
      ) : (
        label
      )}
    </label>
  );
}

const CONSENTS = ["privacyConsent", "marketingConsent", "whatsappConsent"] as const;

function Consents({ prefix, theme, control, errors }: { prefix: string; theme: Theme; control: any; errors: FieldErrors }) { // eslint-disable-line @typescript-eslint/no-explicit-any
  return (
    <div className="space-y-8">
      {CONSENTS.map((name) => (
        <div key={name} className="relative">
          <Controller
            control={control}
            name={name}
            render={({ field }) => (
              <div className={cn("flex gap-2", name === "privacyConsent" && prefix === "callback" ? "items-center" : "items-start")}>
                <button
                  id={`${prefix}-${name}`}
                  type="button"
                  role="checkbox"
                  aria-checked={!!field.value}
                  data-state={field.value ? "checked" : "unchecked"}
                  onClick={() => field.onChange(!field.value)}
                  className={cn("flex size-4 shrink-0 cursor-pointer items-center justify-center border bg-transparent", T[theme].box)}
                >
                  {field.value && <img src="/icons/checkmark.svg" alt="" width={11} height={8} className="shrink-0 max-md:size-3" />}
                </button>
                <ConsentLabel name={name} id={`${prefix}-${name}`} className={cn("-mt-0.5 cursor-pointer leading-snug", T[theme].consent)} />
              </div>
            )}
          />
          {errors[name] && <p className={cn(errCls, "ml-6 w-full")}>{String(errors[name]?.message)}</p>}
        </div>
      ))}
    </div>
  );
}

function SubmitBlock({ theme, submitting, label, rootError }: { theme: Theme; submitting: boolean; label: string; rootError?: string }) {
  return (
    <>
      {rootError && <p className="text-error text-[0.75rem]">{rootError}</p>}
      <Button type="submit" variant="darkFill" className="max-md:w-full" disabled={submitting}>
        {submitting ? F.submitting : label} <Icon name="arrow_right" className="h-2.25 w-6" />
      </Button>
      <div className="mt-6 border-t border-current/20 pt-6">
        <div className={cn("small mb-4", T[theme].note)}>{F.contactParagraph}</div>
        <ContactDetails
          className="grid gap-4"
          labelClassName={theme === "green" ? "text-golden" : "text-grey"}
          valueClassName={theme === "green" ? "text-golden" : "text-light-grey"}
        />
      </div>
    </>
  );
}

const consentShape = {
  privacyConsent: z.literal(true, { error: F.privacyConsent.error }),
  marketingConsent: z.boolean().optional(),
  whatsappConsent: z.boolean().optional(),
};
const consentDefaults = { privacyConsent: false, marketingConsent: false, whatsappConsent: false };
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

/* ------------------------------ the three forms ------------------------------ */
const requestSchema = z.object({ firstName: z.string().min(1, F.firstName.error), lastName: z.string().min(1, F.lastName.error), email: z.email(F.email.errorInvalid).min(1, F.email.error), phone, ...consentShape });
type RequestValues = z.infer<typeof requestSchema>;

function RequestForm({ onSuccess }: { onSuccess: () => void }) {
  const utm = useUtm();
  const { register, handleSubmit, control, setError, formState: { errors, isSubmitting } } = useForm<RequestValues>({ resolver: zodResolver(requestSchema), defaultValues: { firstName: "", lastName: "", email: "", phone: "", ...consentDefaults } as RequestValues });
  const submit = async (v: RequestValues) => {
    try {
      if (!(await post("request", v, utm))) return void setError("root", { message: F.submitError });
      onSuccess();
    } catch {
      setError("root", { message: F.submitError });
    }
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="flex h-full flex-col justify-start gap-20 max-md:justify-start max-md:gap-12" noValidate>
      <div className="grid grid-cols-2 gap-5 gap-y-15 max-lg:gap-y-10">
        <Field id="request-first-name" label={F.firstName.label} theme="green" className="max-md:col-span-2" error={errors.firstName?.message} {...register("firstName")} />
        <Field id="request-last-name" label={F.lastName.label} theme="green" className="max-md:col-span-2" error={errors.lastName?.message} {...register("lastName")} />
        <Field id="request-email" label={F.email.label} type="email" theme="green" className="col-span-2" error={errors.email?.message} {...register("email")} />
        <Field id="request-phone" label={F.phone.label} type="tel" theme="green" className="col-span-2" error={errors.phone?.message} {...register("phone")} />
      </div>
      <div className="space-y-15">
        <Consents prefix="request" theme="green" control={control} errors={errors} />
        <SubmitBlock theme="green" submitting={isSubmitting} label={F.submitRequest} rootError={errors.root?.message} />
      </div>
      <span aria-hidden className="block h-0" />
    </form>
  );
}

const TIMES = [
  { value: "9-12", label: "9:00 - 12:00" },
  { value: "12-15", label: "12:00 - 15:00" },
  { value: "15-18", label: "15:00 - 18:00" },
  { value: "18-21", label: "18:00 - 21:00" },
];

function TimeSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);
  const current = TIMES.find((t) => t.value === value);
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="paragraph border-cream text-cream flex h-7 w-full items-center justify-between gap-2 rounded-none border-0 border-b bg-transparent px-0 py-1 whitespace-nowrap transition-all outline-none">
        <span>{current?.label}</span>
        <Icon name="carret_down" className={cn("text-cream size-5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div role="listbox" className="bg-darkgreen text-cream-dark border-b-cream-dark absolute top-full z-50 mt-1 w-full gap-2 overflow-hidden border-b p-1">
          {TIMES.map((t) => (
            <div key={t.value} role="option" aria-selected={t.value === value} onClick={() => { onChange(t.value); setOpen(false); }} className="paragraph hover:text-sand relative ml-3 flex w-full cursor-default items-center gap-2 px-0 py-1 transition select-none">
              {t.label}
              {t.value === value && <img src="/icons/checkmark.svg" alt="" width={11} height={8} className="absolute right-2 invert" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const callbackSchema = z.object({ firstName: z.string().min(1, F.firstName.error), lastName: z.string().min(1, F.lastName.error), phone, callTime: z.string().min(1, F.time.error), ...consentShape });
type CallbackValues = z.infer<typeof callbackSchema>;

function CallbackForm({ onSuccess }: { onSuccess: () => void }) {
  const utm = useUtm();
  const { register, handleSubmit, control, setError, formState: { errors, isSubmitting } } = useForm<CallbackValues>({ resolver: zodResolver(callbackSchema), defaultValues: { firstName: "", lastName: "", phone: "", callTime: "9-12", ...consentDefaults } as CallbackValues });
  const submit = async (v: CallbackValues) => {
    try {
      if (!(await post("callback", v, utm))) return void setError("root", { message: F.submitError });
      onSuccess();
    } catch {
      setError("root", { message: F.submitError });
    }
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="flex h-full flex-col justify-start gap-20 max-md:justify-start max-md:gap-12" noValidate>
      <div className="grid grid-cols-2 gap-5 gap-y-15 max-lg:gap-y-10">
        <Field id="callback-first-name" label={F.firstName.label} theme="green" className="max-md:col-span-2" error={errors.firstName?.message} {...register("firstName")} />
        <Field id="callback-last-name" label={F.lastName.label} theme="green" className="max-md:col-span-2" error={errors.lastName?.message} {...register("lastName")} />
        <Field id="callback-phone" label={F.phone.label} type="tel" theme="green" className="col-span-2" error={errors.phone?.message} {...register("phone")} />
        <div className="relative col-span-2 pb-30 max-lg:pb-0">
          <label className="text-golden small mb-2 flex items-center gap-2 leading-none uppercase select-none">{F.time.label}</label>
          <Controller control={control} name="callTime" render={({ field }) => <TimeSelect value={field.value} onChange={field.onChange} />} />
          {errors.callTime && <p className={errCls}>{errors.callTime.message}</p>}
        </div>
      </div>
      <div className="space-y-15">
        <Consents prefix="callback" theme="green" control={control} errors={errors} />
        <SubmitBlock theme="green" submitting={isSubmitting} label={F.submitCallback} rootError={errors.root?.message} />
      </div>
      <span aria-hidden className="block h-0" />
    </form>
  );
}

const businessSchema = z.object({ fullName: z.string().min(1, F.fullName.error), companyName: z.string().min(1, F.companyName.error), email: z.email(F.email.errorInvalid).min(1, F.email.error), phone, ...consentShape });
type BusinessValues = z.infer<typeof businessSchema>;

function BusinessForm({ onSuccess }: { onSuccess: () => void }) {
  const utm = useUtm();
  const { register, handleSubmit, control, setError, formState: { errors, isSubmitting } } = useForm<BusinessValues>({ resolver: zodResolver(businessSchema), defaultValues: { fullName: "", companyName: "", email: "", phone: "", ...consentDefaults } as BusinessValues });
  const submit = async (v: BusinessValues) => {
    try {
      if (!(await post("business", v, utm))) return void setError("root", { message: F.submitError });
      onSuccess();
    } catch {
      setError("root", { message: F.submitError });
    }
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="flex h-full flex-col justify-start gap-20 max-md:justify-start max-md:gap-12" noValidate>
      <div className="grid grid-cols-2 gap-5 gap-y-15 max-lg:gap-y-10">
        <Field id="business-full-name" label={F.fullName.label} theme="grey" className="max-md:col-span-2" error={errors.fullName?.message} {...register("fullName")} />
        <Field id="business-company-name" label={F.companyName.label} theme="grey" className="max-md:col-span-2" error={errors.companyName?.message} {...register("companyName")} />
        <Field id="business-email" label={F.email.label} type="email" theme="grey" className="col-span-2" error={errors.email?.message} {...register("email")} />
        <Field id="business-phone" label={F.phone.label} type="tel" theme="grey" className="col-span-2" error={errors.phone?.message} {...register("phone")} />
      </div>
      <div className="space-y-15">
        <Consents prefix="business" theme="grey" control={control} errors={errors} />
        <SubmitBlock theme="grey" submitting={isSubmitting} label={F.submitRequest} rootError={errors.root?.message} />
      </div>
      <span aria-hidden className="block h-0" />
    </form>
  );
}

/* ------------------------------ thank-you + tabs ------------------------------ */
function ThankYou({ businessActive }: { businessActive: boolean }) {
  const t = C.thankYou;
  return (
    <div className="flex h-full max-w-110 flex-col items-start justify-center gap-15 max-lg:max-w-none max-lg:items-center max-lg:py-20">
      <SplitReveal as="p" className={cn("heading-2 max-lg:text-center", businessActive ? "text-grey" : "text-cream-dark")}>
        {t.title}<br />{t.reachingOut}
      </SplitReveal>
      <SplitReveal as="p" className={cn("heading-2 max-lg:text-center", businessActive ? "text-grey" : "text-cream-dark")}>{t.contactSoon}</SplitReveal>
      <NavLink href="/" className="text-accent border-b-accent link inline-block border-b uppercase transition-all duration-600 hover:opacity-60">{t.closePage}</NavLink>
    </div>
  );
}

const TABS = ["request", "callback", "business"] as const;
type Tab = (typeof TABS)[number];

function Tabs({ businessActive, setBusinessActive, setIsSubmitted }: { businessActive: boolean; setBusinessActive: (b: boolean) => void; setIsSubmitted: (b: boolean) => void }) {
  const sp = useSearchParams();
  const lenisRef = useLenis();
  const initial = sp.get("tab");
  const [tab, setTab] = useState<Tab>((TABS as readonly string[]).includes(initial ?? "") ? (initial as Tab) : "request");
  const [done, setDone] = useState(false);

  useEffect(() => setBusinessActive(tab === "business"), [tab, setBusinessActive]);
  useEffect(() => {
    setIsSubmitted(done);
    if (done) lenisRef.current?.scrollTo(0);
  }, [done, setIsSubmitted, lenisRef]);

  if (done) return <ThankYou businessActive={businessActive} />;

  const select = (t: Tab) => {
    setTab(t);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", t);
    window.history.replaceState(null, "", url);
  };
  const tabBtn = (t: Tab, label: string) => {
    const active = tab === t;
    const cls =
      t === "business"
        ? businessActive ? "text-light-grey! bg-mid-grey! border-light-grey!" : "text-green"
        : active ? "text-cream-dark! bg-green! border-cream-dark!" : businessActive ? "text-grey! border-grey!" : "text-green";
    return (
      <Button type="button" role="tab" aria-selected={active} variant="darkOutline" className={cn(cls, "h-12 min-w-0 px-6 py-4 max-md:px-4")} onClick={() => select(t)}>
        {label}
      </Button>
    );
  };
  const connector = (x: "-100%" | "100%") => (
    <span className={cn("relative h-0.25 w-4 overflow-hidden max-md:w-3", businessActive ? "bg-light-grey" : "bg-cream-dark")}>
      <span className="bg-cream absolute top-0 left-0 h-full w-full transition-transform duration-900 ease-in-out" style={{ transform: `translateX(${x})` }} />
    </span>
  );

  return (
    <div className="flex h-full w-full flex-col items-start max-md:items-center">
      <div role="tablist" className="flex items-center bg-transparent p-0">
        {tabBtn("request", C.tabs.request)}
        {connector(tab === "callback" || tab === "business" ? "100%" : "-100%")}
        {tabBtn("callback", C.tabs.callback)}
        {connector(tab === "callback" || tab === "request" ? "-100%" : "100%")}
        {tabBtn("business", C.tabs.business)}
      </div>
      <div className="mt-4 grid flex-1 pt-15 pb-25 max-xl:max-w-full max-xl:pt-8 max-lg:mt-0 max-lg:pt-10 max-lg:pb-15">
        <div className="col-start-1 row-start-1 h-full">
          {tab === "request" && <RequestForm onSuccess={() => setDone(true)} />}
          {tab === "callback" && <CallbackForm onSuccess={() => setDone(true)} />}
          {tab === "business" && <BusinessForm onSuccess={() => setDone(true)} />}
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [business, setBusiness] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className={cn("flex min-h-screen transition lg:h-screen lg:overflow-hidden max-lg:flex-col", business ? "bg-dark-grey" : "bg-pine-green")}>
      <div className="w-1/2 lg:h-screen max-xl:w-[55%] max-lg:w-full">
        <Cover isSubmitted={submitted} />
      </div>
      <div data-lenis-prevent className="w-1/2 pt-40 transition lg:h-screen lg:overflow-y-auto lg:overscroll-contain max-xl:w-[45%] max-lg:w-full max-lg:pt-0">
        <div className="flex max-w-219 items-stretch gap-5 max-lg:max-w-full max-md:px-6">
          <div className="w-1/6 max-xl:hidden" />
          <div className={cn("w-2/3 max-xl:w-full max-xl:px-17 max-lg:w-5/6 max-lg:px-10 max-md:w-full max-md:px-0", submitted && "max-lg:w-full")}>
            <Suspense fallback={null}>
              <Tabs businessActive={business} setBusinessActive={setBusiness} setIsSubmitted={setSubmitted} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
