import { describe, expect, it } from "vitest";
import {
  committeesOf,
  findTermMember,
  getPastTerm,
  PAST_TERMS,
  seatOn,
} from "./member-terms";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

describe("PAST_TERMS", () => {
  it("5つの期が古い順に並び、任期が重ならない", () => {
    expect(PAST_TERMS.map((t) => t.id)).toEqual([
      "2006-03",
      "2006-12",
      "2010-12",
      "2014-12",
      "2018-12",
    ]);
    for (let i = 1; i < PAST_TERMS.length; i++) {
      expect(PAST_TERMS[i].startsOn > PAST_TERMS[i - 1].endsOn).toBe(true);
    }
  });

  it("日付はすべて ISO 形式で、任期の中に収まる", () => {
    for (const term of PAST_TERMS) {
      for (const d of [term.startsOn, term.endsOn, term.firstSittingOn]) {
        expect(d).toMatch(ISO_DATE);
      }
      expect(term.firstSittingOn >= term.startsOn).toBe(true);
      expect(term.firstSittingOn <= term.endsOn).toBe(true);
      for (const m of term.members) {
        for (const c of m.seatChanges) {
          expect(c.date).toMatch(ISO_DATE);
          expect(c.date > term.firstSittingOn).toBe(true);
          expect(c.date <= term.endsOn).toBe(true);
        }
        if (m.left?.date) {
          expect(m.left.date).toMatch(ISO_DATE);
          expect(m.left.date <= term.endsOn).toBe(true);
        }
      }
    }
  });

  it("定数が無い期・選挙が無い期は、その理由を書いている", () => {
    for (const term of PAST_TERMS) {
      expect(term.seatsNote.length).toBeGreaterThan(0);
      expect(term.electionNote.length).toBeGreaterThan(0);
      if (term.electionOn) expect(term.electionOn).toMatch(ISO_DATE);
    }
    expect(getPastTerm("2006-03")?.seats).toBeNull();
    expect(getPastTerm("2006-03")?.electionOn).toBeNull();
  });

  it.each(
    PAST_TERMS.map((t) => [t.id, t] as const)
  )("%s: 期の初めの議席に重複が無い", (_id, term) => {
    const seats = term.members
      .map((m) => m.initialSeat)
      .filter((s): s is number => s !== null);
    expect(new Set(seats).size).toBe(seats.length);
  });

  it.each(
    PAST_TERMS.filter((t) => t.seats !== null).map((t) => [t.id, t] as const)
  )("%s: 期の初めの人数が定数以下、議席は定数の範囲", (_id, term) => {
    const initial = term.members.filter((m) => m.initialSeat !== null);
    expect(initial.length).toBeLessThanOrEqual(term.seats as number);
    for (const m of term.members) {
      const seats = [
        m.initialSeat,
        m.joined?.seat ?? null,
        ...m.seatChanges.map((c) => c.seat),
      ].filter((s): s is number => s !== null);
      for (const s of seats) {
        expect(s).toBeGreaterThanOrEqual(1);
        expect(s).toBeLessThanOrEqual(term.seats as number);
      }
    }
  });

  it("期の途中で就任した人は期の初めの議席が null で、就任時の議席を持つ", () => {
    for (const term of PAST_TERMS) {
      for (const m of term.members) {
        if (m.initialSeat === null) {
          expect(m.joined).not.toBeNull();
          expect(m.joined?.seatAssignedOn).toMatch(ISO_DATE);
        } else {
          expect(m.joined).toBeNull();
        }
      }
    }
  });

  it("同じ期に同じ key の議員は1人だけ", () => {
    for (const term of PAST_TERMS) {
      const keys = term.members.map((m) => m.key);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });

  it("key に空白が無く、fullName から空白を除いたものと一致する", () => {
    for (const term of PAST_TERMS) {
      for (const m of term.members) {
        expect(m.key).not.toMatch(/\s/);
        expect(m.key).toBe(m.fullName.replace(/\s+/g, ""));
        // 姓と名の間に半角空白がちょうど1つ
        expect(m.fullName).toMatch(/^\S+ \S+$/);
        if (m.reading !== null) {
          expect(m.reading).toMatch(/^\S+ \S+$/);
          expect(m.readingSource).not.toBeNull();
        }
      }
    }
  });

  it("賛否データと同じ字体にそろえている（石﨑勝三・髙野聖也）", () => {
    const keys = new Set(
      PAST_TERMS.flatMap((t) => t.members.map((m) => m.key))
    );
    expect(keys.has("石﨑勝三")).toBe(true);
    expect(keys.has("石崎勝三")).toBe(false);
    expect(keys.has("髙野聖也")).toBe(true);
    expect(keys.has("高野聖也")).toBe(false);
  });

  it("委員会の名簿に載っている名前は、すべてその期の議員", () => {
    for (const term of PAST_TERMS) {
      const keys = new Set(term.members.map((m) => m.key));
      for (const sel of term.committeeSelections) {
        expect(sel.date).toMatch(ISO_DATE);
        expect(sel.sources.length).toBeGreaterThan(0);
        for (const c of sel.committees) {
          const names = [c.chair, c.viceChair, ...c.members].filter(
            (n): n is string => n !== null
          );
          for (const n of names)
            expect(keys.has(n), `${term.id} ${n}`).toBe(true);
          // 同じ委員会に同じ人が2回出てこない
          expect(new Set(names).size).toBe(names.length);
        }
      }
    }
  });

  it("選任・改選では、1人が常任委員会に2つ以上入っていない", () => {
    const standing =
      /^(総務|文教厚生|産業経済|土木建設|総務産業|教育福祉|建設土木)委員会$/;
    for (const term of PAST_TERMS) {
      for (const sel of term.committeeSelections) {
        if (sel.kind === "補充") continue;
        const names = sel.committees
          .filter((c) => standing.test(c.name))
          .flatMap((c) =>
            [c.chair, c.viceChair, ...c.members].filter(
              (n): n is string => n !== null
            )
          );
        expect(new Set(names).size, `${term.id} ${sel.label}`).toBe(
          names.length
        );
      }
    }
  });

  it("出入りと役職には出典がある", () => {
    for (const term of PAST_TERMS) {
      expect(term.sources.length).toBeGreaterThan(0);
      for (const m of term.members) {
        if (m.joined) expect(m.joined.sources.length).toBeGreaterThan(0);
        if (m.left) expect(m.left.sources.length).toBeGreaterThan(0);
        for (const r of m.roles) expect(r.sources.length).toBeGreaterThan(0);
        for (const a of m.affiliations)
          expect(a.source.length).toBeGreaterThan(0);
      }
    }
  });
});

describe("committeesOf", () => {
  it("選任・改選ごとの所属と委員長・副委員長を返す", () => {
    const term = getPastTerm("2014-12");
    if (!term) throw new Error("2014-12 が無い");
    expect(
      committeesOf(term, "飯田正憲").map((a) => [
        a.asOf,
        a.committee,
        a.position,
      ])
    ).toEqual([
      ["平成26年12月25日の選任", "総務産業委員会", "委員長"],
      ["平成28年12月15日の改選", "建設土木委員会", "委員"],
      ["平成28年12月15日の改選", "議会運営委員会", "委員長"],
    ]);
  });

  it("名簿に無い人は空", () => {
    const term = getPastTerm("2018-12");
    if (!term) throw new Error("2018-12 が無い");
    expect(committeesOf(term, "存在しない議員")).toEqual([]);
  });
});

describe("seatOn", () => {
  it("議席の変更を日付で当てる", () => {
    const term = getPastTerm("2018-12");
    const ishimatsu = term && findTermMember(term, "石松俊雄");
    if (!ishimatsu) throw new Error("石松俊雄が無い");
    expect(seatOn(ishimatsu, "2020-12-15")).toBe(16);
    expect(seatOn(ishimatsu, "2020-12-16")).toBe(22);
  });

  it("期の途中で就任した人は指定された議席から始まる", () => {
    const term = getPastTerm("2018-12");
    const takano = term && findTermMember(term, "髙野聖也");
    if (!takano) throw new Error("髙野聖也が無い");
    expect(seatOn(takano, "2022-06-02")).toBe(1);
  });
});

describe("期の途中の議席の変更で、同じ日に同じ議席の人が2人いない", () => {
  it.each(PAST_TERMS.map((t) => [t.id, t] as const))("%s", (_id, term) => {
    const dates = new Set(
      term.members.flatMap((m) => m.seatChanges.map((c) => c.date))
    );
    for (const date of dates) {
      const present = term.members.filter((m) => {
        if (m.joined && date < m.joined.seatAssignedOn) return false;
        if (m.left?.date && m.left.date < date) return false;
        if (m.left && !m.left.date) {
          // 退任の日が不明な人は、退任を報告した会議より後の変更では数えない
          return false;
        }
        return true;
      });
      const seats = present
        .map((m) => seatOn(m, date))
        .filter((s): s is number => s !== null);
      expect(new Set(seats).size, `${term.id} ${date}`).toBe(seats.length);
    }
  });
});
