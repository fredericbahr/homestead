import type { LanguageProp } from "@i18n/ui.ts";
import { getTranslatedPath, getTranslations, translate } from "@i18n/utils.ts";
import type { ChatLink as ChatLinkData } from "@lib/chatbot.ts";
import { cn } from "@lib/utils.ts";
import type { ChatMessage } from "./use-conversation.ts";

interface ChatLinkProps extends LanguageProp {
  link: ChatLinkData;
  onNavigate: () => void;
}

export function ChatLink({ lang, link, onNavigate }: ChatLinkProps) {
  return (
    <a
      className="w-fit rounded-sm text-primary underline outline-none hover:no-underline focus-visible:ring-3 focus-visible:ring-ring/50"
      href={getTranslatedPath(lang)(link.path)}
      onClick={onNavigate}
    >
      {translate(link.label, lang)}
    </a>
  );
}

interface CvCardProps extends LanguageProp {
  size: string;
}

function CvCard({ lang, size }: CvCardProps) {
  const t = getTranslations(lang);

  return (
    <a
      className="flex items-center gap-3 rounded-lg border border-border bg-background p-3 outline-none transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/50"
      download
      href={t("experience.cvFile")}
    >
      <i aria-hidden="true" className="ph ph-file-pdf text-2xl text-primary" />
      <span className="flex flex-1 flex-col">
        <span className="font-medium">{t("experience.cv")}</span>
        <span className="text-xs">PDF · {size}</span>
      </span>
      <i aria-hidden="true" className="ph ph-download-simple text-xl" />
    </a>
  );
}

interface ChatBubbleProps extends LanguageProp {
  cvSize: string;
  message: ChatMessage;
  onNavigate: () => void;
}

export function ChatBubble({ cvSize, lang, message, onNavigate }: ChatBubbleProps) {
  const t = getTranslations(lang);
  const isBot = message.from === "bot";

  return (
    <li
      className={cn(
        "fade-in-0 flex max-w-[90%] animate-in flex-col gap-2 rounded-2xl px-4 py-3 font-medium leading-relaxed motion-reduce:animate-none",
        isBot
          ? "self-start rounded-bl-none bg-muted dark:bg-gray-800"
          : "self-end rounded-br-none bg-primary text-primary-foreground"
      )}
    >
      {isBot ? (
        <>
          <p>{translate(message.answer.text, lang)}</p>
          {message.answer.link && <ChatLink lang={lang} link={message.answer.link} onNavigate={onNavigate} />}
          {message.answer.cv && <CvCard lang={lang} size={cvSize} />}
        </>
      ) : (
        <p>
          <span className="sr-only">{t("chatbot.you")} </span>
          {translate(message.topic.question, lang)}
        </p>
      )}
    </li>
  );
}

export function TypingBubble() {
  return (
    <div
      aria-hidden="true"
      className="flex w-fit gap-1 rounded-2xl rounded-bl-none bg-muted px-4 py-3 dark:bg-gray-800"
      data-typing
    >
      {["", "[animation-delay:150ms]", "[animation-delay:300ms]"].map((delay) => (
        <span className={cn("size-1.5 animate-bounce rounded-full bg-muted-foreground", delay)} key={delay} />
      ))}
    </div>
  );
}
