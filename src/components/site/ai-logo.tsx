import Image from "next/image";

export type AiBrand = "chatgpt" | "claude" | "gemini" | "grok";

/**
 * An assistant's own logo, always shown beside its name. The same files as the app's: from
 * @lobehub/icons-static-svg (MIT). The logos are trademarks of their owners.
 */
export function AiLogo({ brand }: { brand: AiBrand }) {
  return <Image className="ai-logo" src={`/logos/${brand}.svg`} width={28} height={28} alt="" />;
}
