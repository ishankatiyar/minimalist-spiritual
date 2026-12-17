"use client";

import { useRef, useState } from "react";
import { textButton } from "@/components/ui/button";
import type { Content } from "@/lib/i18n";

interface DiscardDraftProps {
  content: Content["letter"];
  disabled: boolean;
  onDiscard: () => void;
}

/** Asks once, in place, before letting a draft go. */
export function DiscardDraft({ content, disabled, onDiscard }: DiscardDraftProps) {
  const [asking, setAsking] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function cancel() {
    setAsking(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  if (disabled) return null;

  if (!asking) {
    return (
      <button ref={triggerRef} type="button" className={textButton} onClick={() => setAsking(true)}>
        {content.discard}
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-labelledby="discard-question"
      className="mt-2"
      onKeyDown={(event) => event.key === "Escape" && cancel()}
    >
      <p id="discard-question" className="text-ink">
        {content.discardQuestion}
      </p>
      <div className="flex gap-6">
        <button type="button" autoFocus className={textButton} onClick={cancel}>
          {content.discardCancel}
        </button>
        <button
          type="button"
          className={textButton}
          onClick={() => {
            setAsking(false);
            onDiscard();
          }}
        >
          {content.discardConfirm}
        </button>
      </div>
    </div>
  );
}
