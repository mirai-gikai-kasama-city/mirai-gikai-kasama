import "server-only";

import type { GeneralQuestionRecord } from "@mirai-gikai/shared/council/types";
import { cache } from "react";
import { getCommitteeMeetingListItems } from "@/features/committees/server/loaders/get-committee-meeting-list-items";
import { getAllDietSessions } from "@/features/diet-sessions/server/loaders/get-all-diet-sessions";
import { getMemberNameSet } from "@/features/members/server/loaders/get-member-vote-data";
import { AI_QUESTION_SUMMARIES } from "../../shared/data/general-questions-ai-summaries";
import { GENERAL_QUESTIONS } from "../../shared/data/general-questions-data";
import { DAYORI_QUESTION_SUMMARIES } from "../../shared/data/general-questions-dayori";
import { withDayoriItems } from "../../shared/data/general-questions-dayori-items";
import { DAYORI_ENTRY_TOPICS } from "../../shared/data/general-questions-dayori-topics";
import { withItemFixes } from "../../shared/data/general-questions-item-fixes";
import { MINUTES_GENERAL_QUESTIONS } from "../../shared/data/general-questions-minutes";
import { PENDING_GENERAL_QUESTIONS } from "../../shared/data/general-questions-pending";
import {
  groupQuestionsBySession,
  type QuestionSessionGroup,
  selectQuestionsForSession,
} from "../../shared/utils/group-questions";
import type { MemberLinkContext } from "../../shared/utils/question-links";
import {
  buildQuestionSearchItems,
  type QuestionSearchItem,
} from "../../shared/utils/question-search";

/** 本会議の一般質問を日ごとに1件で記録している委員会記録の委員会名 */
export const QUESTION_DAY_RECORD_NAME = "本会議（一般質問）";

/**
 * 質問カードから他ページへリンクするための解決表。
 * 静的データ（会期キー・姓・質問日）を、DBのID（会期まとめ・議員ページ・
 * 本会議の記録）に結び付ける
 */
export interface QuestionLinkContext extends MemberLinkContext {
  /** 会期キー（slug） → 会期まとめページのID */
  sessionIdByKey: ReadonlyMap<string, string>;
  /** 質問日 → その日の本会議（一般質問）の記録ID */
  answerRecordIdByDate: ReadonlyMap<string, string>;
}

/**
 * 一般質問の全記録。会議録検索システムから自動生成した記録に、まだそこに載っていない会期の
 * 手で起こした記録（通告一覧の PDF から）と、通告が公開されていない時期（平成26年8月まで）に
 * 会議録から起こした記録を足す。同じ会期が自動生成のほうに入ったら、そちらを使う。
 * 議会だよりの「問」「答」を写したものがあれば、id で合わせる。
 * 題は通告を優先する。通告の誤りを直したもの、通告の無い時期に議会だよりの見出しにそろえたものがあれば差し替える
 */
const SCRAPED_SESSION_KEYS = new Set(
  GENERAL_QUESTIONS.map((r) => r.sessionKey)
);
const ALL_GENERAL_QUESTIONS: readonly GeneralQuestionRecord[] = [
  ...PENDING_GENERAL_QUESTIONS.filter(
    (record) => !SCRAPED_SESSION_KEYS.has(record.sessionKey)
  ),
  ...GENERAL_QUESTIONS,
  ...MINUTES_GENERAL_QUESTIONS,
].map((record) => {
  const dayoriSummary = DAYORI_QUESTION_SUMMARIES[record.id];
  const minutesSummary = AI_QUESTION_SUMMARIES[record.id];
  const dayoriEntryTopics = DAYORI_ENTRY_TOPICS[record.id];
  return {
    ...withDayoriItems(withItemFixes(record)),
    ...(dayoriSummary ? { dayoriSummary } : {}),
    ...(dayoriSummary && dayoriEntryTopics ? { dayoriEntryTopics } : {}),
    ...(minutesSummary ? { minutesSummary } : {}),
  };
});

/** 一般質問の全記録（公式サイトから作った静的データ） */
export function getAllGeneralQuestions(): readonly GeneralQuestionRecord[] {
  return ALL_GENERAL_QUESTIONS;
}

/** 静的データは変わらないので、会期ごとのまとまりはモジュール読み込み時に一度だけ作る */
const QUESTION_SESSION_GROUPS: readonly QuestionSessionGroup[] =
  groupQuestionsBySession(ALL_GENERAL_QUESTIONS);

/** 一般質問の検索用データ（静的データなので一度だけ作る。新しい順） */
const QUESTION_SEARCH_ITEMS: readonly QuestionSearchItem[] =
  buildQuestionSearchItems(ALL_GENERAL_QUESTIONS);

export function getQuestionSearchItems(): readonly QuestionSearchItem[] {
  return QUESTION_SEARCH_ITEMS;
}

/** 会期ごとの一般質問（新しい会期が先頭） */
export function getQuestionSessionGroups(): readonly QuestionSessionGroup[] {
  return QUESTION_SESSION_GROUPS;
}

/** 特定の会期（slug）の一般質問の人数。会期が無ければ0 */
export function countQuestionsForSession(sessionKey: string | null): number {
  return selectQuestionsForSession(ALL_GENERAL_QUESTIONS, sessionKey).length;
}

/**
 * リンク解決表を作る。元データはどれもキャッシュ済みだが、1ページ内で
 * 複数のセクションが呼ぶため React cache() でリクエスト内の重複を省く
 */
export const getQuestionLinkContext = cache(
  async (): Promise<QuestionLinkContext> => {
    const [sessions, memberNames, meetings] = await Promise.all([
      getAllDietSessions(),
      getMemberNameSet(),
      getCommitteeMeetingListItems(),
    ]);
    return {
      sessionIdByKey: new Map(
        sessions.flatMap((session) =>
          session.slug ? [[session.slug, session.id] as const] : []
        )
      ),
      memberNames,
      answerRecordIdByDate: new Map(
        meetings
          .filter(
            (meeting) => meeting.committee_name === QUESTION_DAY_RECORD_NAME
          )
          .map((meeting) => [meeting.meeting_date, meeting.id])
      ),
    };
  }
);
