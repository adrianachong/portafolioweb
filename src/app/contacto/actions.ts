"use server";

import { Resend } from "resend";
import {
  contactSchema,
  type ContactErrorCode,
  type ContactField,
  type ContactInput,
  type ContactState,
} from "@/lib/validation/contact";

const PROJECT_LABELS: Record<ContactInput["projectType"], string> = {
  photography: "Fotografía",
  cinematography: "Cinematografía",
  editing: "Edición",
  other: "Otro",
};

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function buildEmail({ name, email, projectType, message }: ContactInput) {
  const type = PROJECT_LABELS[projectType];
  const text = `Nuevo mensaje desde el portafolio\n\nNombre: ${name}\nCorreo: ${email}\nTipo de proyecto: ${type}\n\n${message}`;
  const html = `
    <div style="font-family:Arial,sans-serif;color:#111;max-width:560px">
      <h2 style="margin:0 0 16px">Nuevo mensaje desde el portafolio</h2>
      <p style="margin:0 0 4px"><strong>Nombre:</strong> ${escapeHtml(name)}</p>
      <p style="margin:0 0 4px"><strong>Correo:</strong> ${escapeHtml(email)}</p>
      <p style="margin:0 0 16px"><strong>Tipo de proyecto:</strong> ${type}</p>
      <p style="margin:0;white-space:pre-wrap;line-height:1.5">${escapeHtml(message)}</p>
    </div>`;
  return { subject: `Nuevo proyecto (${type}) — ${name}`, text, html };
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const fields = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    projectType: String(formData.get("projectType") ?? ""),
    message: String(formData.get("message") ?? ""),
  } satisfies Record<ContactField, string>;

  const parsed = contactSchema.safeParse(fields);

  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      errors[field] ??= issue.message as ContactErrorCode;
    }
    return { status: "error", errors, fields };
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, RESEND_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !RESEND_FROM) {
    console.error("[contacto] Faltan RESEND_API_KEY, CONTACT_TO_EMAIL o RESEND_FROM en .env");
    return { status: "error", fields, formError: "generic" };
  }

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: RESEND_FROM,
      to: CONTACT_TO_EMAIL,
      replyTo: parsed.data.email,
      ...buildEmail(parsed.data),
    });

    if (error) {
      console.error("[contacto] Resend rechazó el envío:", error.name, error.message);
      return { status: "error", fields, formError: "generic" };
    }

    return { status: "success" };
  } catch (err) {
    // Sólo fallos de red: el SDK devuelve { error } en lugar de lanzar.
    console.error("[contacto] Error de red al enviar:", err);
    return { status: "error", fields, formError: "generic" };
  }
}
