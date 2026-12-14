import { IntroducerNames } from "@/features/petitions/server/components/introducer-names";
import {
  formatIntroducerSource,
  getPetitionIntroducers,
  NO_INTRODUCER_RECORD_REASON,
  PETITION_INTRODUCERS_NOTE,
} from "@/features/petitions/shared/utils/petition-introducers";

/**
 * 請願の紹介議員（会議録資料の請願陳情文書表から）。請願でない議案では何も出さない
 */
export function PetitionIntroducersSection({ billId }: { billId: string }) {
  const record = getPetitionIntroducers(billId);
  if (!record) return null;

  return (
    <section className="my-8 rounded-md bg-white px-4 py-6">
      <h3 className="text-sm font-bold text-black">紹介議員</h3>
      {record.source ? (
        <>
          <p className="mt-3 text-sm leading-[1.8] text-mirai-text">
            <IntroducerNames names={record.introducers} />
          </p>
          <p className="mt-3 text-xs text-mirai-text-secondary">
            出典: {formatIntroducerSource(record.source)}
          </p>
        </>
      ) : (
        <p className="mt-3 text-sm leading-[1.8] text-mirai-text">
          {NO_INTRODUCER_RECORD_REASON}
        </p>
      )}
      <p className="mt-2 text-xs text-mirai-text-note">
        ※{PETITION_INTRODUCERS_NOTE}
      </p>
    </section>
  );
}
