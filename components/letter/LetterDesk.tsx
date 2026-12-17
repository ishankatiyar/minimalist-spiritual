"use client";

import { LockKeyhole } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { PeacockFeather } from "@/components/illustrations/PeacockFeather";
import { primaryButton } from "@/components/ui/button";
import { draftStore, isBlank, type Letter } from "@/lib/draft-store";
import type { Content } from "@/lib/i18n";
import { countWords, formatDate } from "@/lib/letter-text";
import type { Locale } from "@/lib/routes";
import { DiscardDraft } from "./DiscardDraft";

interface LetterDeskProps {
  locale: Locale;
  content: Content["letter"];
  onOffer: (letter: Letter) => void;
}

const noSubscription = () => () => {};
const placeholder = "placeholder:text-ink-soft placeholder:opacity-100";

export function LetterDesk({ locale, content, onOffer }: LetterDeskProps) {
  const { letter, status } = useSyncExternalStore(
    draftStore.subscribe,
    draftStore.getSnapshot,
    draftStore.getServerSnapshot,
  );
  // The date belongs to the reader's clock, so it is left out of the static page.
  const today = useSyncExternalStore(noSubscription, () => formatDate(new Date(), locale), () => "");
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const [showEmptyNote, setShowEmptyNote] = useState(false);

  const words = countWords(letter.body);
  const saveMessage = {
    idle: "",
    saving: content.saving,
    saved: content.saved,
    failed: content.saveFailed,
  }[status];

  function handleOffer() {
    if (letter.body.trim()) return onOffer(letter);
    setShowEmptyNote(true);
    bodyRef.current?.focus();
  }

  return (
    <div className="relative mx-auto w-full max-w-3xl px-3 pb-16 sm:px-8 sm:pt-4 sm:pb-24">
      <h1 className="sr-only">{content.heading}</h1>

      <PeacockFeather className="pointer-events-none absolute top-24 -right-24 hidden h-96 w-auto rotate-[14deg] opacity-80 xl:block" />

      <p className="mx-auto mb-6 flex max-w-[46ch] items-start sm:max-w-none justify-center gap-2.5 px-2 text-sm leading-relaxed text-ink-soft">
        <LockKeyhole size={15} strokeWidth={1.5} className="mt-1 shrink-0" aria-hidden="true" />
        {content.privacy}
      </p>

      <div className="relative paper px-6 pt-8 pb-12 shadow-[0_1px_2px_rgb(65_75_69/0.1),0_18px_50px_-30px_rgb(65_75_69/0.28)] sm:px-16 sm:pt-12 sm:pb-16">
        <p className="min-h-7 text-right font-hand text-base text-ink-soft">{today}</p>

        <input
          type="text"
          value={letter.title}
          onChange={(event) => draftStore.update({ title: event.target.value })}
          aria-label={content.titleLabel}
          placeholder={content.titlePlaceholder}
          maxLength={120}
          autoComplete="off"
          className={`mt-4 w-full bg-transparent py-2 font-display text-[1.75rem] leading-normal outline-none [&:lang(hi)]:text-2xl ${placeholder}`}
        />

        <p className="mt-5 font-hand text-2xl leading-[2.375rem]">{content.salutation}</p>

        <div className="letter-sheet font-hand text-[1.25rem]" data-text={letter.body}>
          <textarea
            ref={bodyRef}
            value={letter.body}
            onChange={(event) => {
              draftStore.update({ body: event.target.value });
              setShowEmptyNote(false);
            }}
            aria-label={content.bodyLabel}
            aria-describedby={showEmptyNote ? "empty-note" : undefined}
            placeholder={content.bodyPlaceholder}
            autoComplete="off"
            className={`bg-transparent outline-none ${placeholder}`}
          />
        </div>

        <div className="mt-10 ml-auto w-full max-w-64 font-hand text-xl">
          <p>{content.closing}</p>
          <input
            type="text"
            value={letter.name}
            onChange={(event) => draftStore.update({ name: event.target.value })}
            aria-label={content.nameLabel}
            placeholder={content.namePlaceholder}
            maxLength={80}
            autoComplete="off"
            className={`w-full border-b border-transparent bg-transparent py-1.5 outline-none transition-colors duration-500 focus:border-sage ${placeholder}`}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-6 px-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="text-sm text-ink-soft">
          <p className="min-h-6">
            <span>
              {words} {words === 1 ? content.word : content.words}
            </span>
            {saveMessage && <span className="ml-3 border-l border-sage pl-3">{saveMessage}</span>}
          </p>
          <DiscardDraft
            content={content}
            disabled={isBlank(letter)}
            onDiscard={() => {
              draftStore.clear();
              bodyRef.current?.focus();
            }}
          />
        </div>
        <div className="sm:text-right">
          <button type="button" onClick={handleOffer} className={`w-full sm:w-auto ${primaryButton}`}>
            {content.offer}
          </button>
          <p id="empty-note" role="status" className="mt-3 text-sm text-ink-soft">
            {showEmptyNote && content.empty}
          </p>
        </div>
      </div>
    </div>
  );
}
