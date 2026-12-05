import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import type { CommitteeSource } from "../../shared/data/kasama-committees";

/** 委員会のページの「このページのもと」（/council と同じ書き方） */
export function KasamaCommitteeSources({
  sources,
  lead,
}: {
  sources: readonly CommitteeSource[];
  lead: string;
}) {
  return (
    <section className="flex flex-col gap-3">
      <SectionHeading>このページのもと</SectionHeading>
      <p className="text-sm leading-relaxed text-mirai-text-secondary">
        {lead}
      </p>
      <ul className="flex flex-col gap-1.5">
        {sources.map((source) => (
          <li key={source.label} className="text-sm">
            {source.url ? (
              <TextLink external href={source.url} className="text-sm">
                {source.label}
              </TextLink>
            ) : (
              <span className="text-mirai-text-secondary">{source.label}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
