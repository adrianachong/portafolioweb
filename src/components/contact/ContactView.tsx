"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { ContactForm } from "./ContactForm";

export function ContactView() {
  const { t } = useI18n();

  return (
    <>
      <PageHeader eyebrow={t.contact.eyebrow} title={t.contact.title} intro={t.contact.intro} />
      <section className="mx-auto grid max-w-7xl gap-16 px-5 pb-32 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <ContactForm />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.3em] text-gold">{t.contact.social}</p>
          <SocialLinks variant="list" />
        </Reveal>
      </section>
    </>
  );
}
