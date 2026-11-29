"use client";

import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useActionState, useState } from "react";
import { sendContact } from "@/app/contacto/actions";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import {
  PROJECT_TYPES,
  initialContactState,
  type ContactField,
} from "@/lib/validation/contact";

const inputBase =
  "w-full border-0 border-b bg-transparent px-0 py-3 text-base text-fg placeholder:text-white/25 outline-none transition-colors focus:border-gold focus:ring-0";

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="pt-2 text-xs text-red-400"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function Form({ onReset }: { onReset: () => void }) {
  const { t } = useI18n();
  const f = t.contact.form;
  const [state, formAction, pending] = useActionState(sendContact, initialContactState);

  const errorFor = (field: ContactField) => {
    const code = state.errors?.[field];
    return code ? f.errors[code] : undefined;
  };

  const fieldProps = (field: ContactField) => ({
    id: field,
    name: field,
    "aria-invalid": Boolean(state.errors?.[field]) || undefined,
    "aria-describedby": state.errors?.[field] ? `${field}-error` : undefined,
  });

  const label = "text-[11px] font-medium uppercase tracking-[0.3em] text-muted";

  return (
    <AnimatePresence mode="wait">
      {state.status === "success" ? (
        <motion.div
          key="success"
          role="status"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-[420px] flex-col items-start justify-center rounded-3xl border border-white/10 bg-surface p-8 sm:p-12"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink"
          >
            <Check className="h-6 w-6" />
          </motion.span>
          <h2 className="mt-8 font-display text-4xl tracking-tight sm:text-5xl">{f.successTitle}</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{f.successBody}</p>
          <button
            type="button"
            onClick={onReset}
            className="mt-10 text-[11px] uppercase tracking-[0.3em] text-gold underline-offset-8 hover:underline"
          >
            {f.sendAnother}
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          action={formAction}
          noValidate
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
          className="space-y-10"
        >
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={label}>
                {f.name}
              </label>
              <input
                {...fieldProps("name")}
                type="text"
                autoComplete="name"
                defaultValue={state.fields?.name}
                placeholder={f.namePlaceholder}
                className={cn(inputBase, errorFor("name") ? "border-red-400/60" : "border-white/15")}
              />
              <FieldError id="name-error" message={errorFor("name")} />
            </div>
            <div>
              <label htmlFor="email" className={label}>
                {f.email}
              </label>
              <input
                {...fieldProps("email")}
                type="email"
                autoComplete="email"
                defaultValue={state.fields?.email}
                placeholder={f.emailPlaceholder}
                className={cn(inputBase, errorFor("email") ? "border-red-400/60" : "border-white/15")}
              />
              <FieldError id="email-error" message={errorFor("email")} />
            </div>
          </div>

          <fieldset aria-describedby={state.errors?.projectType ? "projectType-error" : undefined}>
            <legend className={label}>{f.projectType}</legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {PROJECT_TYPES.map((type) => (
                <label key={type} className="cursor-pointer">
                  <input
                    type="radio"
                    name="projectType"
                    value={type}
                    defaultChecked={state.fields?.projectType === type}
                    className="peer sr-only"
                  />
                  <span className="block rounded-full border border-white/15 px-5 py-2.5 text-sm text-muted transition-colors duration-300 hover:border-white/40 hover:text-fg peer-checked:border-gold peer-checked:bg-gold peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
                    {f.types[type]}
                  </span>
                </label>
              ))}
            </div>
            <FieldError id="projectType-error" message={errorFor("projectType")} />
          </fieldset>

          <div>
            <label htmlFor="message" className={label}>
              {f.message}
            </label>
            <textarea
              {...fieldProps("message")}
              rows={5}
              defaultValue={state.fields?.message}
              placeholder={f.messagePlaceholder}
              className={cn(inputBase, "resize-none", errorFor("message") ? "border-red-400/60" : "border-white/15")}
            />
            <FieldError id="message-error" message={errorFor("message")} />
          </div>

          {state.formError && (
            <p role="alert" className="text-sm text-red-400">
              {f.errors[state.formError]}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="group inline-flex items-center gap-3 rounded-full bg-fg py-2 pl-7 pr-2 text-sm font-medium text-ink transition-colors duration-300 hover:bg-gold disabled:cursor-wait disabled:opacity-70"
          >
            {pending ? f.sending : f.submit}
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-fg transition-transform duration-300 group-hover:rotate-45">
              {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}
            </span>
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

export function ContactForm() {
  // Cambiar la key reinicia el estado de useActionState ("Enviar otro mensaje").
  const [formKey, setFormKey] = useState(0);
  return <Form key={formKey} onReset={() => setFormKey((k) => k + 1)} />;
}
