import { describe, expect, it } from "vitest";
import { MEMBER_PROFILES } from "@/features/members/shared/data/member-profiles";
import { parseCommittee } from "@/features/members/shared/utils/group-members";
import {
  COMMITTEE_NAME_HISTORY,
  getKasamaCommittee,
  KASAMA_COMMITTEES,
} from "./kasama-committees";

describe("KASAMA_COMMITTEES", () => {
  it("slug は重複せず、URLに使える文字だけ", () => {
    const slugs = KASAMA_COMMITTEES.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
  });

  it("名簿（MEMBER_PROFILES）に出てくる委員会は、すべてページがある", () => {
    const names = new Set(
      Object.values(MEMBER_PROFILES).flatMap((p) =>
        p.committees.map((text) => parseCommittee(text).name)
      )
    );
    const committeeNames = KASAMA_COMMITTEES.map((c) => c.name);
    for (const name of names) expect(committeeNames).toContain(name);
  });

  it("どの委員会にも出典がある", () => {
    for (const committee of KASAMA_COMMITTEES) {
      expect(committee.sources.length).toBeGreaterThan(0);
    }
  });
});

describe("COMMITTEE_NAME_HISTORY", () => {
  it("結びつけ先の委員会がある", () => {
    for (const entry of COMMITTEE_NAME_HISTORY) {
      expect(getKasamaCommittee(entry.slug)).not.toBeNull();
    }
  });
});
