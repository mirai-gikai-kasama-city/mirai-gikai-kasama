import { escapeRegExp, MUNICIPALITY } from "@mirai-gikai/shared/municipality";
import type { MemberProfile } from "@/features/members/shared/data/member-profiles";
import {
  type CommitteeMemberEntry,
  groupMembersByCommittee,
} from "@/features/members/shared/utils/group-members";
import type { CommitteeReferral } from "../data/kasama-committee-referrals";
import {
  COMMITTEE_NAME_HISTORY,
  findKasamaCommitteeByName,
} from "../data/kasama-committees";

/**
 * 名簿の所属委員会から、その委員会の委員を引く。
 * 委員長・副委員長・議席番号の順（議員一覧の「所属委員会ごと」と同じ並び）
 */
export function listCommitteeMembers(
  profiles: Readonly<Record<string, MemberProfile>>,
  committeeName: string
): CommitteeMemberEntry[] {
  return (
    groupMembersByCommittee(profiles).find(
      (group) => group.label === committeeName
    )?.members ?? []
  );
}

/** 委員の中から委員長を探す。名簿に書かれていなければ null */
export function findChair(
  members: readonly CommitteeMemberEntry[]
): CommitteeMemberEntry | null {
  return members.find((member) => member.position === "委員長") ?? null;
}

/** 会議録の書き方のゆれ（「総務産業常任委員会」など）をそろえる */
function normalizeCommitteeName(name: string): string {
  return name.trim().replace(/常任委員会$/, "委員会");
}

/**
 * 会議録に書かれた付託先の委員会名から、今の委員会を引く。
 * - 今の名前と同じなら formerName は null
 * - 確かめられた昔の名前（COMMITTEE_NAME_HISTORY）なら、formerName に会議録の名前を入れる
 * - どちらでもなければ null（今の委員会に結びつけない）
 */
export function resolveReferralCommittee(
  recordedName: string
): { slug: string; formerName: string | null } | null {
  const name = normalizeCommitteeName(recordedName);
  const current = findKasamaCommitteeByName(name);
  if (current) return { slug: current.slug, formerName: null };
  const history = COMMITTEE_NAME_HISTORY.find(
    (entry) => entry.recordedName === name
  );
  return history ? { slug: history.slug, formerName: name } : null;
}

const SESSION_KEY_PATTERN = new RegExp(
  `^${escapeRegExp(MUNICIPALITY.sessionKeyPrefix)}-(h|r)(\\d+)-(\\d+)-(teirei|rinji)$`
);

/** 「kasama-r8-3-teirei」→「令和8年第3回定例会」。形が違えばキーのまま返す */
export function formatSessionKey(sessionKey: string): string {
  const m = sessionKey.match(SESSION_KEY_PATTERN);
  if (!m) return sessionKey;
  const era = m[1] === "h" ? "平成" : "令和";
  const year = m[2] === "1" ? "元" : m[2];
  const kind = m[4] === "teirei" ? "定例会" : "臨時会";
  return `${era}${year}年第${m[3]}回${kind}`;
}

/**
 * 会期を新しい順に並べるための数（西暦×100＋回）。形が違うキーは -1（最後に回す）。
 * 定例会と臨時会は同じ年の中で通し番号ではないので、同じ回なら定例会を先にする。
 * 2019年は平成31年（4月まで）の会期を令和元年の会期より前にする
 */
function sessionOrder(sessionKey: string): number {
  const m = sessionKey.match(SESSION_KEY_PATTERN);
  if (!m) return -1;
  const isReiwa = m[1] === "r";
  const westernYear = Number(m[2]) + (isReiwa ? 2018 : 1988);
  return (
    westernYear * 1000 +
    (isReiwa ? 500 : 0) +
    Number(m[3]) * 10 +
    (m[4] === "teirei" ? 1 : 0)
  );
}

/** 委員会のページに出す、付託された議案1件 */
export interface CommitteeReferralItem {
  billId: string;
  billLabel: string;
  /** 会議録の名前が今の名前と違うとき、その名前（「当時の名前」として出す） */
  formerName: string | null;
  source: string;
}

/** 会期ごとのまとまり */
export interface CommitteeReferralSession {
  sessionKey: string;
  sessionLabel: string;
  items: CommitteeReferralItem[];
  /** その会期の出典（重複を除いたもの） */
  sources: string[];
}

/**
 * 付託の一覧から、その委員会（今の委員会の slug）に付託された議案を会期ごとにまとめる。
 * 会期は新しい順、会期の中は元の並び（会議録の付託表の順）のまま。
 * 今の委員会に結びつけられない付託先のものは含めない
 */
export function groupReferralsForCommittee(
  referrals: readonly CommitteeReferral[],
  slug: string
): CommitteeReferralSession[] {
  const bySession = new Map<string, CommitteeReferralSession>();
  for (const referral of referrals) {
    const resolved = resolveReferralCommittee(referral.committee);
    if (!resolved || resolved.slug !== slug) continue;
    let session = bySession.get(referral.sessionKey);
    if (!session) {
      session = {
        sessionKey: referral.sessionKey,
        sessionLabel: formatSessionKey(referral.sessionKey),
        items: [],
        sources: [],
      };
      bySession.set(referral.sessionKey, session);
    }
    session.items.push({
      billId: referral.billId,
      billLabel: referral.billLabel,
      formerName: resolved.formerName,
      source: referral.source,
    });
    if (!session.sources.includes(referral.source)) {
      session.sources.push(referral.source);
    }
  }
  return [...bySession.values()].sort(
    (a, b) =>
      sessionOrder(b.sessionKey) - sessionOrder(a.sessionKey) ||
      a.sessionKey.localeCompare(b.sessionKey)
  );
}
