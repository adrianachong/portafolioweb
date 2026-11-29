"use server";

import {
  contactSchema,
  type ContactErrorCode,
  type ContactField,
  type ContactState,
} from "@/lib/validation/contact";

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

  try {
    // TODO(Resend): conectar el envío real del correo.
    // import { Resend } from "resend";
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "Portafolio <web@adrianachong.com>",
    //   to: process.env.CONTACT_TO_EMAIL!,
    //   replyTo: parsed.data.email,
    //   subject: `Nuevo proyecto (${parsed.data.projectType}) — ${parsed.data.name}`,
    //   text: parsed.data.message,
    // });
    await new Promise((resolve) => setTimeout(resolve, 900)); // simulación de latencia
    return { status: "success" };
  } catch {
    return { status: "error", fields, formError: "generic" };
  }
}
