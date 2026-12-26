"use client";

import type { Route } from "next";
import Link from "next/link";
import { ShowMoreList } from "@/components/ui/show-more-list";
import { routes } from "@/lib/routes";
import type { BillCardItem } from "../../../shared/types";
import { BillCardView } from "./bill-card";

/**
 * タグの議案一覧（多いタグでは段階表示）。
 * カードをサーバーで描画すると、まだ見せていないカードの表示データまで全件分送ることになり、
 * 議案の多いタグではページが10MBを超えるため、項目だけを受け取ってブラウザ側で描画する
 */
export function TagBillList({ bills }: { bills: BillCardItem[] }) {
  return (
    <ShowMoreList initialCount={10} step={30} className="flex flex-col gap-4">
      {bills.map((bill) => (
        <Link key={bill.id} href={routes.billDetail(bill.id) as Route}>
          <BillCardView bill={bill} />
        </Link>
      ))}
    </ShowMoreList>
  );
}
