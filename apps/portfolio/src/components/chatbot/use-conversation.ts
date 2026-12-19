import { type ChatAnswer, type ChatTopic, greeting, topics } from "@lib/chatbot.ts";
import { useEffect, useState } from "react";

export type ChatMessage =
  | { answer: ChatAnswer; from: "bot"; id: string }
  | { from: "visitor"; id: string; topic: ChatTopic };

const typingTime = 600;

function toMessages(answers: ChatAnswer[], id: string): ChatMessage[] {
  return answers.map((answer, index) => ({ answer, from: "bot", id: `${id}-${index}` }));
}

const firstMessages = toMessages(greeting, "greeting");

/** The state of the chat: what was said, and what the visitor can still ask. */
export function useConversation() {
  const [messages, setMessages] = useState(firstMessages);
  const [visibleCount, setVisibleCount] = useState(firstMessages.length);
  const isTyping = visibleCount < messages.length;

  // Answers appear one by one, as if they were being typed.
  useEffect(() => {
    if (visibleCount >= messages.length) {
      return;
    }

    const timeout = setTimeout(() => setVisibleCount(visibleCount + 1), typingTime);
    return () => clearTimeout(timeout);
  }, [messages, visibleCount]);

  function ask(topic: ChatTopic) {
    const next: ChatMessage[] = [
      ...messages,
      { from: "visitor", id: topic.id, topic },
      ...toMessages(topic.answers, topic.id),
    ];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setMessages(next);
    setVisibleCount(reduceMotion ? next.length : messages.length + 1);
  }

  function restart() {
    setMessages(firstMessages);
    setVisibleCount(firstMessages.length);
  }

  return {
    ask,
    isTyping,
    messages: messages.slice(0, visibleCount),
    openTopics: topics.filter(({ id }) => !messages.some((message) => message.from === "visitor" && message.id === id)),
    restart,
  };
}
