"use client";

import { useState } from "react";

export function ExpandableParagraphs({
  paragraphs,
  readMoreLabel,
  emphasizeFirst = false,
  pinPath,
  expanded,
  onExpand,
}: {
  paragraphs: string[];
  readMoreLabel: string;
  emphasizeFirst?: boolean;
  /** Pins each paragraph so Admin can find the same line. */
  pinPath?: string;
  expanded?: boolean;
  onExpand?: () => void;
}) {
  const [localExpanded, setLocalExpanded] = useState(false);
  const isExpanded = expanded ?? localExpanded;
  const visible = isExpanded ? paragraphs : paragraphs.slice(0, 2);
  const canExpand = !isExpanded && paragraphs.length > 2;

  return (
    <div className="mt-8 max-w-2xl space-y-6">
      {visible.map((paragraph, i) => (
        <p
          key={i}
          data-cms-pin={pinPath ? `${pinPath}#${i}` : undefined}
          className={`reading-copy ${
            emphasizeFirst && i === 0 ? "reading-copy-ink" : ""
          }`}
        >
          {paragraph}
        </p>
      ))}
      {canExpand && (
        <button
          type="button"
          onClick={() => (onExpand ? onExpand() : setLocalExpanded(true))}
          className="inline-flex rounded-full border border-line bg-bg-deep px-5 py-2.5 text-base font-semibold text-ink transition hover:border-accent hover:text-accent"
        >
          {readMoreLabel}
        </button>
      )}
    </div>
  );
}
