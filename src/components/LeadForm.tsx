import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { enquiryTypes } from "@/data/services";
import { siteConfig } from "@/config/site";
import { canEmailDirectly, emailEnquiry, emailUrl, formatEnquiry, whatsappUrl, type Enquiry } from "@/lib/enquiry";

interface LeadFormProps {
  type: string;
  onTypeChange: (type: string) => void;
}

type Field = "name" | "phone";
type Errors = Partial<Record<Field, string>>;

const validate: Record<Field, (value: string) => string | undefined> = {
  name: (v) => (v.trim() ? undefined : "Enter your name so we know who to ask for."),
  phone: (v) => {
    const digits = v.replace(/\D/g, "").length;
    return digits >= 10 && digits <= 15 ? undefined : "Enter a phone number with at least 10 digits.";
  },
};

const inputClass =
  "w-full min-h-12 px-4 py-3 bg-ink border border-slate-500 rounded-md text-white text-base placeholder:text-slate-400 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber aria-[invalid=true]:border-red-400";
const labelClass = "block mb-2 text-sm font-semibold text-white";

/**
 * Email is sent from the page itself. WhatsApp can only be opened with the
 * message filled in, so that path never claims the enquiry was delivered.
 */
const LeadForm = ({ type, onTypeChange }: LeadFormProps) => {
  const [values, setValues] = useState({ name: "", phone: "", location: "", details: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [handedTo, setHandedTo] = useState<"whatsapp" | "email" | null>(null);
  const [emailStatus, setEmailStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const nextStepRef = useRef<HTMLHeadingElement>(null);

  // The form is replaced by the next step, so move focus there with it.
  useEffect(() => {
    if (handedTo || emailStatus === "sent") nextStepRef.current?.focus();
  }, [handedTo, emailStatus]);

  const enquiry: Enquiry = { ...values, type };
  const message = formatEnquiry(enquiry);

  const setValue = (field: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if ((field === "name" || field === "phone") && errors[field]) {
      setErrors((current) => ({ ...current, [field]: validate[field](value) }));
    }
  };

  const checkField = (field: Field) => {
    // Leaving an untouched field is not a mistake yet.
    if (values[field]) setErrors((current) => ({ ...current, [field]: validate[field](values[field]) }));
  };

  const send = async (channel: "whatsapp" | "email") => {
    if (emailStatus === "sending") return;
    const next: Errors = { name: validate.name(values.name), phone: validate.phone(values.phone) };
    setErrors(next);
    const firstInvalid = next.name ? "name" : next.phone ? "phone" : null;
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    if (channel === "email" && canEmailDirectly()) {
      setEmailStatus("sending");
      try {
        const trap = formRef.current?.querySelector<HTMLInputElement>('[name="botcheck"]');
        await emailEnquiry(enquiry, trap?.checked ?? false);
        setEmailStatus("sent");
      } catch {
        setEmailStatus("failed");
      }
      return;
    }
    setEmailStatus("idle");
    if (channel === "whatsapp") window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    else window.location.href = emailUrl(message);
    setHandedTo(channel);
  };

  if (emailStatus === "sent") {
    return (
      <div className="py-6">
        <CheckCircle2 className="w-10 h-10 text-amber mb-4" aria-hidden="true" />
        <h3 ref={nextStepRef} tabIndex={-1} className="text-3xl font-bold tracking-tight text-white mb-3 focus:outline-none">Enquiry sent</h3>
        <p className="text-slate-300 leading-relaxed mb-6">
          Thank you, {values.name.trim()}. We have your enquiry and will call you on {values.phone.trim()}.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues({ name: "", phone: "", location: "", details: "" });
            setEmailStatus("idle");
          }}
          className="min-h-11 text-slate-300 underline underline-offset-4 hover:text-white"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  if (handedTo) {
    const app = handedTo === "whatsapp" ? "WhatsApp" : "your email app";
    return (
      <div className="py-6">
        <CheckCircle2 className="w-10 h-10 text-amber mb-4" aria-hidden="true" />
        <h3 ref={nextStepRef} tabIndex={-1} className="text-3xl font-bold tracking-tight text-white mb-3 focus:outline-none">One step left: press send</h3>
        <p className="text-slate-300 leading-relaxed mb-6">
          Your enquiry is written out in {app}. It reaches us once you press send there. If nothing opened, use one of
          these:
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <Button asChild variant="hero" size="lg">
            <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
              Open WhatsApp
            </a>
          </Button>
          <Button asChild variant="heroOutline" size="lg" className="text-white hover:bg-white/10">
            <a href={emailUrl(message)}>Open email</a>
          </Button>
        </div>
        <button
          type="button"
          onClick={() => setHandedTo(null)}
          className="min-h-11 text-slate-300 underline underline-offset-4 hover:text-white"
        >
          Edit my enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        send("whatsapp");
      }}
      className="space-y-6"
    >
      <fieldset>
        <legend className={labelClass}>What do you need built?</legend>
        <div className="flex flex-wrap gap-2">
          {enquiryTypes.map((option) => (
            <label key={option.id} className="cursor-pointer">
              <input
                type="radio"
                name="type"
                value={option.id}
                checked={type === option.id}
                onChange={() => onTypeChange(option.id)}
                className="peer sr-only"
              />
              <span className="flex items-center min-h-11 px-4 rounded-md border border-slate-500 text-sm font-medium text-slate-200 transition-colors hover:border-amber peer-checked:bg-amber peer-checked:border-amber peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-amber peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-ink-raised">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="lead-name" className={labelClass}>
            Your name
          </label>
          <input
            id="lead-name"
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => setValue("name", e.target.value)}
            onBlur={() => checkField("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "lead-name-error" : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id="lead-name-error" className="mt-2 text-sm text-red-300">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="lead-phone" className={labelClass}>
            Phone number
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => setValue("phone", e.target.value)}
            onBlur={() => checkField("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "lead-phone-error" : undefined}
            className={inputClass}
          />
          {errors.phone && (
            <p id="lead-phone-error" className="mt-2 text-sm text-red-300">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="lead-location" className={labelClass}>
          Site location <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <input
          id="lead-location"
          name="location"
          value={values.location}
          onChange={(e) => setValue("location", e.target.value)}
          placeholder="Village, tehsil or district"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="lead-details" className={labelClass}>
          About the work <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <textarea
          id="lead-details"
          name="details"
          rows={3}
          value={values.details}
          onChange={(e) => setValue("details", e.target.value)}
          placeholder="Size, tender number or expected start date"
          className={`${inputClass} resize-y`}
        />
      </div>

      {/* Hidden from people; only spam bots tick it. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div role="alert">
        {emailStatus === "failed" && (
          <p className="rounded-md border border-red-400 p-4 text-white leading-relaxed">
            Your enquiry was not sent. Check your connection and try again, send it on WhatsApp, or call{" "}
            <a href={`tel:${siteConfig.phoneRaw}`} className="underline underline-offset-4">
              {siteConfig.phone}
            </a>
            .
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button type="submit" variant="hero" size="lg" className="sm:flex-1">
          <MessageSquare aria-hidden="true" />
          Send on WhatsApp
        </Button>
        <Button
          type="button"
          size="lg"
          onClick={() => send("email")}
          aria-disabled={emailStatus === "sending"}
          variant="heroOutline"
          className="border-slate-400 text-white hover:bg-white/10"
        >
          <Mail aria-hidden="true" />
          {emailStatus === "sending" ? "Sending…" : "Send by email"}
        </Button>
      </div>
    </form>
  );
};

export default LeadForm;
