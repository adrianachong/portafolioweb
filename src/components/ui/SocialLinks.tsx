import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";
import { SocialIcon } from "./SocialIcon";

type Props = {
  variant?: "icons" | "list";
  className?: string;
};

export function SocialLinks({ variant = "icons", className }: Props) {
  if (variant === "list") {
    return (
      <ul className={cn("divide-y divide-white/10 border-y border-white/10", className)}>
        {socials.map((s) => (
          <li key={s.network}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 py-4 text-fg transition-colors hover:text-gold"
            >
              <SocialIcon network={s.network} className="h-5 w-5 shrink-0" />
              <span className="text-sm font-medium">{s.label}</span>
              <span className="ml-auto truncate text-sm text-muted transition-colors group-hover:text-gold/80">
                {s.handle}
              </span>
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {socials.map((s) => (
        <li key={s.network}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            <SocialIcon network={s.network} className="h-[18px] w-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
