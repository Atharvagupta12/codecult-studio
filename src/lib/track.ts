/**
 * Analytics names for buttons.
 * WhatsApp and Instagram links are tracked automatically (src/components/Analytics.tsx);
 * give any other important button a name with {...cta("see-packages")}.
 * Add `where` to tell apart the same button in different places, e.g. cta("whatsapp", "hero").
 */
export const cta = (name: string, where?: string) => ({ "data-cta": where ? `${name} · ${where}` : name });
