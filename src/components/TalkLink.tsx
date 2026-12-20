import { emailHref, whatsappHref } from "@/content/site";

/**
 * One call to action, two destinations: WhatsApp on phones and tablets, email on desktop.
 * Only one of the two links is ever displayed, so assistive tech sees a single link.
 * The destination is added as hidden text after the visible label, so the accessible name starts with what people see.
 */
export function TalkLink({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <>
      <a href={whatsappHref} target="_blank" rel="noopener" className={`flex lg:hidden ${className}`}>
        {children}
        <span className="sr-only"> (opens WhatsApp)</span>
      </a>
      <a href={emailHref} className={`hidden lg:flex ${className}`}>
        {children}
        <span className="sr-only"> (opens email)</span>
      </a>
    </>
  );
}
