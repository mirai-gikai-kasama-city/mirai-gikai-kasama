import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { MEMBER_PROFILES } from "@/features/members/shared/data/member-profiles";
import { parseCommittee } from "@/features/members/shared/utils/group-members";
import {
  COMMITTEE_NAME_HISTORY,
  getKasamaCommittee,
  KASAMA_COMMITTEES,
  STANDING_COMMITTEE_REORG_BILL_ID,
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

describe("STANDING_COMMITTEE_REORG_BILL_ID", () => {
  it("seed の採番（笠間市の名前空間の uuid v5）と同じ", () => {
    const namespace = Buffer.from(
      "6f1d2c7e-3b84-4a59-9e21-7c0a5d8b4f13".replace(/-/g, ""),
      "hex"
    );
    const hash = createHash("sha1")
      .update(namespace)
      .update(
        Buffer.from("bill:kasama-h26-3-teirei:委員会提出議案第4号", "utf-8")
      )
      .digest();
    const bytes = Buffer.from(hash.subarray(0, 16));
    bytes[6] = (bytes[6] & 0x0f) | 0x50;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = bytes.toString("hex");
    const id = [
      hex.slice(0, 8),
      hex.slice(8, 12),
      hex.slice(12, 16),
      hex.slice(16, 20),
      hex.slice(20),
    ].join("-");
    expect(STANDING_COMMITTEE_REORG_BILL_ID).toBe(id);
  });
});

describe("COMMITTEE_NAME_HISTORY", () => {
  it("結びつけ先の委員会がある", () => {
    for (const entry of COMMITTEE_NAME_HISTORY) {
      expect(getKasamaCommittee(entry.slug)).not.toBeNull();
    }
  });
});
