import { Button } from "@components/ui/button.tsx";
import type { LanguageProp } from "@i18n/ui.ts";
import { getTranslations, translate } from "@i18n/utils.ts";
import { type ChatTopic, contactLink, hasChatbot } from "@lib/chatbot.ts";
import { cn } from "@lib/utils.ts";
import { Dialog } from "radix-ui";
import { useEffect, useRef, useState } from "react";
import { ChatBubble, ChatLink, TypingBubble } from "./chat-bubble.tsx";
import { RobotIcon } from "./robot-icon.tsx";
import { useConversation } from "./use-conversation.ts";

/** Below Tailwind's `md`, the chat covers the whole screen. */
function isFullScreen() {
  return window.matchMedia("(width < 48rem)").matches;
}

export interface ChatbotProps extends LanguageProp {
  /** The size of the CV file, such as "112 kB". */
  cvSize: string;
  /** The page the chatbot was rendered on. It stays mounted when swup changes the page. */
  initialPathname: string;
}

export function Chatbot({ cvSize, initialPathname, lang }: ChatbotProps) {
  const t = getTranslations(lang);
  const { ask, isTyping, messages, openTopics, restart } = useConversation();
  const [isOpen, setIsOpen] = useState(false);
  const [isModal, setIsModal] = useState(false);
  const [isAvailable, setIsAvailable] = useState(hasChatbot(initialPathname));
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePageView() {
      const available = hasChatbot(window.location.pathname);
      setIsAvailable(available);

      if (!available) {
        setIsOpen(false);
      }
    }

    document.addEventListener("swup:page:view", handlePageView);
    return () => document.removeEventListener("swup:page:view", handlePageView);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll down whenever the conversation changes.
  useEffect(() => {
    const scrollArea = scrollAreaRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    scrollArea?.scrollTo({ behavior: reduceMotion ? "instant" : "smooth", top: scrollArea.scrollHeight });
  }, [messages.length, isTyping]);

  function handleOpenChange(open: boolean) {
    setIsModal(isFullScreen());
    setIsOpen(open);
  }

  // The clicked button disappears, so keep the keyboard focus inside the chat.
  function handleAsk(topic: ChatTopic) {
    scrollAreaRef.current?.focus();
    ask(topic);
  }

  function handleRestart() {
    scrollAreaRef.current?.focus();
    restart();
  }

  function handleNavigate() {
    if (isFullScreen()) {
      setIsOpen(false);
    }
  }

  if (!isAvailable) {
    return null;
  }

  return (
    <Dialog.Root modal={isModal} onOpenChange={handleOpenChange} open={isOpen}>
      <Dialog.Trigger asChild>
        <Button
          className={cn(
            "group fixed right-4 bottom-4 z-40 size-14 rounded-full shadow-lg hover:cursor-pointer hover:bg-primary/90 md:right-[4%] md:bottom-8",
            // Makes room for the language suggestion at the bottom of the screen.
            "max-md:[body:has([data-suggest-lang]:not([hidden]))_&]:bottom-32",
            isOpen && "invisible"
          )}
        >
          <i aria-hidden="true" className="ph ph-chat-circle-dots text-3xl" />
          <span className="sr-only">{t("chatbot.open")}</span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-16 rounded bg-gray-800 px-2 py-1 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            {t("chatbot.open")}
          </span>
        </Button>
      </Dialog.Trigger>

      <Dialog.Content
        className="data-open:fade-in-0 data-open:slide-in-from-bottom-4 fixed inset-0 z-50 flex flex-col bg-background text-base tracking-wide outline-none data-open:animate-in motion-reduce:animate-none md:inset-auto md:right-[4%] md:bottom-8 md:max-h-[min(40rem,calc(100dvh-4rem))] md:w-md md:rounded-xl md:border md:border-border md:shadow-xl"
        // On large screens, visitors can use the page while the chat stays open.
        onInteractOutside={(event) => event.preventDefault()}
        onOpenAutoFocus={() => scrollAreaRef.current?.scrollTo({ top: scrollAreaRef.current.scrollHeight })}
      >
        <div className="flex items-center gap-3 border-border border-b p-4">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <RobotIcon className="size-9" />
          </span>
          <div className="flex-1">
            <Dialog.Title className="font-bold text-base">{t("chatbot.title")}</Dialog.Title>
            <Dialog.Description>{t("chatbot.subtitle")}</Dialog.Description>
          </div>
          <Dialog.Close asChild>
            <Button className="hover:cursor-pointer" size="icon-lg" variant="ghost">
              <i aria-hidden="true" className="ph ph-x text-lg" />
              <span className="sr-only">{t("chatbot.close")}</span>
            </Button>
          </Dialog.Close>
        </div>

        <div
          className="flex flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-4 outline-none"
          ref={scrollAreaRef}
          tabIndex={-1}
        >
          <div aria-live="polite">
            <ul className="flex flex-col gap-3">
              {messages.map((message) => (
                <ChatBubble
                  cvSize={cvSize}
                  key={message.id}
                  lang={lang}
                  message={message}
                  onNavigate={handleNavigate}
                />
              ))}
            </ul>
          </div>

          {isTyping ? (
            <TypingBubble />
          ) : (
            <div className="flex flex-col items-end gap-2">
              {openTopics.map((topic) => (
                <Button
                  className="h-auto whitespace-normal border-primary px-3 py-2 text-left text-base hover:cursor-pointer dark:border-primary"
                  key={topic.id}
                  onClick={() => handleAsk(topic)}
                  variant="outline"
                >
                  {translate(topic.question, lang)}
                </Button>
              ))}
              {openTopics.length === 0 && (
                <div className="flex w-full flex-wrap items-center justify-between gap-4">
                  <ChatLink lang={lang} link={contactLink} onNavigate={handleNavigate} />
                  <Button className="hover:cursor-pointer" onClick={handleRestart} variant="outline">
                    <i aria-hidden="true" className="ph ph-arrow-counter-clockwise" />
                    {t("chatbot.restart")}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}
