"use client";

import { useState } from "react";
import { ExpandableParagraphs } from "@/components/expandable-paragraphs";
import { CmsField } from "@/components/cms/cms-field";
import { useCmsList, useCmsOptional } from "@/components/cms/cms-provider";

const READ_MORE_BUTTON =
  "inline-flex rounded-full border border-line bg-bg-deep px-5 py-2.5 text-base font-semibold text-ink transition hover:border-accent hover:text-accent";

export function CmsOrExpandable({
  path,
  paragraphs,
  readMoreLabel,
  emphasizeFirst,
  className,
  itemClassName,
}: {
  path: string;
  paragraphs: string[];
  readMoreLabel: string;
  emphasizeFirst?: boolean;
  className?: string;
  itemClassName?: string;
}) {
  const cms = useCmsOptional();
  const liveParagraphs = useCmsList(path, paragraphs);
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? liveParagraphs : liveParagraphs.slice(0, 2);

  if (cms?.enabled) {
    return (
      <div className={className ?? "mt-8 max-w-2xl space-y-6"}>
        {shown.map((paragraph, i) => (
          <CmsField
            key={`${path}.${i}`}
            path={`${path}.${i}`}
            value={paragraph}
            className={
              itemClassName ??
              `reading-copy ${emphasizeFirst && i === 0 ? "reading-copy-ink" : ""}`
            }
          />
        ))}
        {!expanded && liveParagraphs.length > 2 ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className={READ_MORE_BUTTON}
          >
            {readMoreLabel}
          </button>
        ) : null}
      </div>
    );
  }

  return (
    <ExpandableParagraphs
      paragraphs={liveParagraphs}
      readMoreLabel={readMoreLabel}
      emphasizeFirst={emphasizeFirst}
      pinPath={path}
      expanded={expanded}
      onExpand={() => setExpanded(true)}
    />
  );
}
