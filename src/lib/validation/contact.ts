import * as z from "zod";
import type { Dictionary } from "@/lib/i18n/types";

export const PROJECT_TYPES = ["photography", "cinematography", "editing", "other"] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

/** Los mensajes de error son claves de traducción (`contact.form.errors`) para respetar ES/EN. */
export type ContactErrorCode = keyof Dictionary["contact"]["form"]["errors"];
const err = (code: ContactErrorCode) => ({ error: code });

export const contactSchema = z.object({
  name: z.string().trim().min(2, err("nameMin")).max(120, err("nameMin")),
  email: z.email(err("emailInvalid")).trim(),
  projectType: z.enum(PROJECT_TYPES, err("typeRequired")),
  message: z.string().trim().min(10, err("messageMin")).max(5000, err("messageMin")),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

export type ContactState = {
  status: "idle" | "error" | "success";
  errors?: Partial<Record<ContactField, ContactErrorCode>>;
  /** Valores enviados, para rellenar el formulario si hay errores. */
  fields?: Partial<Record<ContactField, string>>;
  formError?: ContactErrorCode;
};

export const initialContactState: ContactState = { status: "idle" };
