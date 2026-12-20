/**
 * 笠間市議会：本会議で委員会に付託された議案の一覧（どの議案をどの委員会が審査したか）
 *
 * 出典は本会議の会議録の「委員会付託」（議案付託表）。会議録に書かれた委員会名のまま持つ
 * （期によって委員会の名前や分け方が違うため、今の名前に読み替えない）。
 * 出典に無いことは書かない。
 *
 * 実際の出典は会議録の巻末資料（議案付託区分表・各委員会の審査報告書・閉会中の継続審査申出書・
 * 請願陳情文書表）。資料が無い会期（平成25年第2回臨時会、平成29年第1・3・4回定例会）などは
 * 本会議の委員長報告から拾った。1つの議案が款ごとに複数の委員会へ付託されたときは委員会ごとに1行。
 * 請願・陳情も、委員会に付託されたものは含める。
 */

export interface CommitteeReferral {
  /** bills.id（議案ページ /bills/{id} のID） */
  billId: string;
  /** 会期のキー（例 "kasama-r8-3-teirei"） */
  sessionKey: string;
  /** 議案の表示名（bills.name と同じ） */
  billLabel: string;
  /** 付託先の委員会（会議録の表記のまま。例 "総務企画委員会"） */
  committee: string;
  /** 出典（会議録のファイル名や日付。例 "令和8年第3回定例会 第2日（9月3日）"） */
  source: string;
}

export const COMMITTEE_REFERRALS: readonly CommitteeReferral[] = [
  {
    billId: "5c9bf53c-abc1-57d1-af07-3b729c1ddfcc",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第1号　笠間市名誉市民条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4102515d-78ad-50cd-820c-63f0178668cb",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第2号　笠間市市民栄誉賞条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1ab97810-f2d5-5a6a-b7e3-13abfb64b210",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第3号　笠間市表彰条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7edd9b37-f5f1-538c-aa55-f74b18104daf",
    sessionKey: "kasama-h18-1-teirei",
    billLabel:
      "議案第4号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "aa0ee64a-8a34-5627-9daa-2c297bd42be8",
    sessionKey: "kasama-h18-1-teirei",
    billLabel:
      "議案第5号　笠間市の特別職の職員で常勤のものの給与及び旅費に関する条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6229d4be-3387-5be4-b23e-bfc584d9acc2",
    sessionKey: "kasama-h18-1-teirei",
    billLabel:
      "議案第6号　笠間市長職務執行者の給与及び旅費に関する条例を廃止する条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1964ba69-1358-5c33-bfe9-a6d21187a3a7",
    sessionKey: "kasama-h18-1-teirei",
    billLabel:
      "議案第7号　笠間市非常勤消防団員に係る退職報償金の支給に関する条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "772086d0-2559-50b4-84c9-d77560db24be",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第8号　笠間市税条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e1d33072-a648-5ba7-a377-e0c16e241b43",
    sessionKey: "kasama-h18-1-teirei",
    billLabel:
      "議案第9号　笠間市産業活動の活性化及び雇用機会の創出のための固定資産税の特別措置に関する条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "16a46199-6489-5351-901d-4f8189f4c467",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第10号　笠間市大池田財産区議会条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9c7dc079-224e-534f-bdda-9b55e0696eb4",
    sessionKey: "kasama-h18-1-teirei",
    billLabel:
      "議案第11号　笠間市大池田財産区財政調整基金の設置、管理及び処分に関する条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0d267633-d67c-5bc4-8bd1-b2d0ec310693",
    sessionKey: "kasama-h18-1-teirei",
    billLabel:
      "議案第12号　笠間市大池田財産区特別職の職員で非常勤のものの報酬及び費用弁償に関する条例",
    committee: "総務委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "017605f4-d2c3-583a-a7a1-49dba4f58b52",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第13号　笠間市障害者介護給付費等の支給に関する審査会条例",
    committee: "文教厚生委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ec36847f-c79c-5dc1-9568-38ed591cd146",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第14号　平成１８年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "24de6faf-7758-5f25-b1ed-a318a517f83d",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第15号　平成１８年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c9d9d972-24f5-5c69-8270-6a02a03556c5",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第16号　平成１８年度笠間市老人保健特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "def36ad5-3dd2-5631-9bf7-64097ed7936b",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第17号　平成１８年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6f67f263-7b7b-52e2-adb6-7c52aa75e561",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第18号　平成１８年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b333eb87-1b10-5070-9462-20d6abfbec6a",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第19号　平成１８年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ad468095-6624-5232-9630-7a9f9be747de",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第20号　平成１８年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f899ca71-0681-5524-8c7d-0e6248352a6b",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第21号　平成１８年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4b8734bb-a4c3-582e-9fe6-f29be9662629",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第22号　平成１８年度笠間市笠間水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e02b73ec-ff46-5b0f-9ff3-2a0003d59f60",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第23号　平成１８年度笠間市友部水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cdc8b97b-2ba0-5d25-93da-366a49831592",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第24号　平成１８年度笠間市岩間水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f537fbd0-3334-5a2c-8d87-2e7effe8a20f",
    sessionKey: "kasama-h18-1-teirei",
    billLabel: "議案第25号　平成１８年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成18年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "51c4adcc-61ab-5385-a42d-012a839c7458",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第70号　笠間市職員の公益法人等への職員の派遣等に関する条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "112aabb8-a073-5657-ab69-727df1eb0271",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第71号　笠間市職員の勤務時間、休暇等に関する条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d7a18220-1f9a-5395-80e9-731e44be4e7f",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "議案第72号　笠間市情報公開条例",
    committee: "総務委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9cfdd064-1b12-5ebf-b7ab-363c7d802ec9",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "議案第73号　笠間市情報公開等審査会条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f0e29789-7880-58fd-9477-c251e1371532",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "議案第74号　笠間市行政手続条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cfef5387-e34e-5108-b9a9-d77a40daeab0",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第75号　笠間市農業委員会の選挙による委員の定数等に関する条例",
    committee: "総務委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "99d253bb-7580-59b7-809d-5504f3a21c56",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "議案第78号　平成１８年度笠間市一般会計補正予算（第３号）",
    committee: "総務委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "65199137-4eac-5421-a5ed-8b8cb71cf2aa",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第76号　笠間市医療福祉費支給に関する条例の一部を改正する条例",
    committee: "文教厚生委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "285e36f2-40fd-57e9-a3ee-083f720a02d5",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "議案第77号　友部地方広域環境組合規約の変更について",
    committee: "文教厚生委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "99d253bb-7580-59b7-809d-5504f3a21c56",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "議案第78号　平成１８年度笠間市一般会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d63f5a36-3bd1-5026-8039-6d5c1ddeb896",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第79号　平成１８年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d35da076-b489-5fb2-a2d2-ced048f1e6d6",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第80号　平成１８年度笠間市老人保健特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "99d253bb-7580-59b7-809d-5504f3a21c56",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "議案第78号　平成１８年度笠間市一般会計補正予算（第３号）",
    committee: "産業経済委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "99d253bb-7580-59b7-809d-5504f3a21c56",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "議案第78号　平成１８年度笠間市一般会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "df47ef17-e307-5e21-97bb-9c8f8ca1e0ce",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第81号　平成１８年度笠間市公共下水道事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "43207dce-2196-5c16-a954-51e8114d7c13",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第82号　平成１８年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c2b78544-9f1d-5236-8383-8236b49c6452",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第83号　平成１８年度笠間市笠間水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5dfea3dd-6f79-5719-9175-9306989e2856",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第84号　平成１８年度笠間市友部水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a2da8fc4-8961-5114-8d87-a731f01406dd",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第85号　平成１８年度笠間市岩間水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7bc8d9f5-d015-58a0-a4b9-0fb24b16783a",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "議案第86号　平成１８年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0825c546-f45b-5153-ab83-e8e7a70fca31",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "認定第1号　平成１７年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fbf91e35-3454-5f33-b547-183ab3883e3f",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "認定第2号　平成１７年度友部町一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7705a3b3-e9d4-5ae0-8351-02295d7f94b5",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "認定第3号　平成１７年度岩間町一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dc64e704-3b14-5a19-93b5-5812f0bb0572",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "認定第4号　平成１７年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "870aa86d-ec43-5e14-8a8c-5c6af1c2fc0e",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "認定第5号　平成１７年度友部町水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "45befa89-9a26-591b-b77c-cf8dfce2e24d",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "認定第6号　平成１７年度岩間町水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bdff7150-f31e-59c5-a849-bd73dbcba16b",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "認定第7号　平成１７年度岩間町工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9fe955d0-f93a-5056-9d7f-7498dec8d190",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "認定第8号　平成１７年度友部町国保病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c0373df0-96e7-5a71-81c6-32abafdf5753",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "認定第9号　平成１７年度友部・笠間広域下水道組合一般会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "eb1de265-144b-5157-8f7a-f874de08e748",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "認定第10号　平成１７年度笠間市（合併新市）一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "09dda803-2ae3-55d0-aadd-e875072dcc2d",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "認定第11号　平成１７年度笠間市笠間水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a7d1322b-9d32-52ff-9ade-d78b3fa6d298",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "認定第12号　平成１７年度笠間市友部水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e3483310-eb41-5029-b613-dcd1c0348091",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "認定第13号　平成１７年度笠間市岩間水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c3b48d57-d918-50ad-b83a-570145f78ff2",
    sessionKey: "kasama-h18-2-teirei",
    billLabel:
      "認定第14号　平成１７年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ffdce06c-8964-5d8e-a350-444bad0f9142",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "認定第15号　平成１７年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成18年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2221677f-007c-585e-b9ea-1b7103faf92f",
    sessionKey: "kasama-h18-3-teirei",
    billLabel: "議案第87号　笠間市議会議員定数条例",
    committee: "議員定数等調査特別委員会",
    source: "平成18年第2回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "e3090139-50ff-5734-bac7-3402de6b8164",
    sessionKey: "kasama-h18-2-teirei",
    billLabel: "陳情第5号　非核平和都市宣言に関する陳情書",
    committee: "総務委員会",
    source: "平成18年第2回定例会 会議録資料（請願陳情文書表）",
  },
  {
    billId: "dccc85bb-ed1d-52e1-b86b-7e3134202712",
    sessionKey: "kasama-h19-1-teirei",
    billLabel:
      "議案第8号　笠間市行政組織条例及び笠間市行政改革推進委員会設置条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9ee94e99-46aa-56fa-a3e2-a0d26a628a42",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第9号　笠間市職員の給与に関する条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "90f24134-9dab-544a-96de-08f7fa0ce841",
    sessionKey: "kasama-h19-1-teirei",
    billLabel:
      "議案第10号　笠間市議会政務調査費の交付に関する条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0d807eb7-0450-5d30-8d78-7fd8a0dc7ccd",
    sessionKey: "kasama-h19-1-teirei",
    billLabel:
      "議案第11号　笠間市の特別職の職員で常勤のものの給与及び旅費に関する条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0230175c-4d2b-5224-9479-4b4eb3133348",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第12号　笠間市副市長の定数を定める条例",
    committee: "総務委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5ab60e1b-b55c-5703-99f4-c7b3a143d41b",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第13号　笠間市職員定数条例等の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bc17ec59-5b0c-53ac-b83e-bf213dcce65d",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第14号　笠間市と城里町の消防事務委託の廃止について",
    committee: "総務委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4f65a064-3858-5058-89ce-6fdedb6df6a2",
    sessionKey: "kasama-h19-1-teirei",
    billLabel:
      "議案第15号　笠間市消防本部及び消防署の設置に関する条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "533d863a-cf60-50d9-93e3-689431453275",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第16号　笠間市手数料条例の一部を改正する条例",
    committee: "総務委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c69c3975-a936-539d-aa57-9a4b4ccf107f",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第31号　茨城県市町村総合事務組合規約の変更について",
    committee: "総務委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "38ad7ef9-1779-5adc-a3f5-22d96a0225d2",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第32号　茨城租税債権管理機構規約の変更について",
    committee: "総務委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "30a82b43-f526-5eb6-9bfb-84ed402697e5",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第19号　笠間市民体育館の設置及び管理に関する条例",
    committee: "文教厚生委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e4cea372-85b9-5d9c-a61a-64ea47894b43",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第20号　笠間市岩間総合運動公園の設置及び管理に関する条例",
    committee: "文教厚生委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "75314c1b-ded7-59e5-8266-8d5b261a49f5",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第21号　笠間市笠間武道館の設置及び管理に関する条例",
    committee: "文教厚生委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6529cd47-ab87-5cb8-a9cd-9ff100019c23",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第22号　笠間市岩間海洋センターの設置及び管理に関する条例",
    committee: "文教厚生委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "19907dfb-ba28-57f0-aa83-674d9bb2f7cf",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第33号　笠間地方広域事務組合規約の変更について",
    committee: "文教厚生委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "76af3fd4-8f9f-571c-a161-34d117ca9c2c",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第34号　笠間・水戸環境組合規約の変更について",
    committee: "文教厚生委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "12012e89-8774-5f57-92ed-7782e5eeac2a",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第35号　茨城地方広域環境事務組合規約の変更について",
    committee: "文教厚生委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "54ca0e98-85bc-5e37-b62c-3197b372c4e8",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第36号　筑北環境衛生組合規約の変更について",
    committee: "文教厚生委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "aa936987-86e1-53cb-9de0-0aacce704250",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第37号　水戸地方広域市町村圏事務組合規約の変更について",
    committee: "文教厚生委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a526244b-d730-5ba0-afcc-40546c75fc83",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第29号　字の区域の変更について",
    committee: "産業経済委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9b60758c-85ac-506f-af97-5b91abe9240b",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第17号　笠間市農業集落排水事業市債償還基金条例",
    committee: "土木建設委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c2109a9d-2318-5843-9eb4-466fe9665653",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第18号　笠間市都市公園条例の一部を改正する条例",
    committee: "土木建設委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2451b2d0-e9f8-50f8-a81d-8d567b91dd26",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第30号　市道路線の廃止及び認定について",
    committee: "土木建設委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4d76dfc6-b432-5636-a3f8-c085be438333",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第49号　平成１９年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6cd32330-2b7d-5997-bda4-bd1632ee477a",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第50号　平成１９年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "28769238-6213-5fd9-90c9-88309515e410",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第51号　平成１９年度笠間市老人保健特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "40679dd3-c672-5302-a540-2f459b889e35",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第52号　平成１９年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7c1aac6d-1ea7-588c-a4bd-0c7d58c7235b",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第53号　平成１９年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6a56675a-c796-5761-8056-aa6c19a63f47",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第54号　平成１９年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a95460c4-1d18-58a8-90ed-7e769e3c8e3b",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第55号　平成１９年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c7ee8974-1f49-52f2-a67b-1568b4fa2544",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第56号　平成１９年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ff76db7e-1046-5a08-b43b-b006710e8584",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第57号　平成１９年度笠間市笠間水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3f924ecb-66de-5f16-8470-f59acf0444b1",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第58号　平成１９年度笠間市友部水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d9dda041-199b-5ea3-ab7e-610f737cf43e",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第59号　平成１９年度笠間市岩間水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9dc3107a-dc4e-5871-a7d4-51405345deb8",
    sessionKey: "kasama-h19-1-teirei",
    billLabel: "議案第60号　平成１９年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成19年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c348d386-a9d0-5f35-8bfc-44ab9187be4f",
    sessionKey: "kasama-h19-2-teirei",
    billLabel: "陳情第19-1号　入札制度に関する陳情書",
    committee: "総務委員会",
    source: "平成19年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "79469448-b390-5470-80b8-b28eeb598029",
    sessionKey: "kasama-h19-2-teirei",
    billLabel:
      "議案第68号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成19年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bc7007b8-2b6a-509e-b39a-09b01c267e4d",
    sessionKey: "kasama-h19-2-teirei",
    billLabel: "議案第71号　笠間市消防団審議会条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成19年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b948bc25-d6e9-577c-a91f-a715509e2dab",
    sessionKey: "kasama-h19-2-teirei",
    billLabel: "議案第73号　平成１９年度笠間市一般会計補正予算（第１号）",
    committee: "総務委員会",
    source:
      "平成19年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b948bc25-d6e9-577c-a91f-a715509e2dab",
    sessionKey: "kasama-h19-2-teirei",
    billLabel: "議案第73号　平成１９年度笠間市一般会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成19年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6e6e5c36-541a-5f41-84f1-80d38a3e6e46",
    sessionKey: "kasama-h19-2-teirei",
    billLabel:
      "議案第74号　平成１９年度笠間市老人保健特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成19年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b948bc25-d6e9-577c-a91f-a715509e2dab",
    sessionKey: "kasama-h19-2-teirei",
    billLabel: "議案第73号　平成１９年度笠間市一般会計補正予算（第１号）",
    committee: "産業経済委員会",
    source:
      "平成19年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5fc22eb5-a346-5606-88dd-e1d5931b0a68",
    sessionKey: "kasama-h19-2-teirei",
    billLabel:
      "請願第19-1号　公共工事における賃金等確保（公契約法）の制定を求める請願書",
    committee: "産業経済委員会",
    source: "平成19年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "45ee84dc-aa44-5a15-b8c4-c7a973784ae6",
    sessionKey: "kasama-h19-2-teirei",
    billLabel:
      "陳情第19-4号　公共工事における賃金等確保（公契約法）の制定を求める陳情書",
    committee: "産業経済委員会",
    source: "平成19年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "8222182a-abaf-5283-96da-e30be2dec291",
    sessionKey: "kasama-h19-2-teirei",
    billLabel: "議案第69号　笠間市公共下水道条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成19年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5cbdb213-0b06-5ed8-9cba-46a13df688d6",
    sessionKey: "kasama-h19-2-teirei",
    billLabel:
      "議案第70号　笠間市農業集落排水処理施設の設置及び管理に関する条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成19年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cbaa5b9a-f1eb-580e-97dd-6b437eb17a58",
    sessionKey: "kasama-h19-2-teirei",
    billLabel:
      "議案第72号　笠間市浄化センター等増設工事委託に関する基本協定の締結について",
    committee: "土木建設委員会",
    source:
      "平成19年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b948bc25-d6e9-577c-a91f-a715509e2dab",
    sessionKey: "kasama-h19-2-teirei",
    billLabel: "議案第73号　平成１９年度笠間市一般会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成19年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "98fe5b94-decf-5d0c-b4ad-cd6457cfbb0f",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "議案第82号　笠間市個人情報保護条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "14b5c8de-6268-5566-99f6-029fda2240ce",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "議案第86号　平成１９年度笠間市一般会計補正予算（第２号）",
    committee: "総務委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e43e0c8f-8e4c-5978-91d9-9382e8588d5a",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "議案第99号　動産購入契約の締結について",
    committee: "総務委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "57a16168-82b6-5ed6-a5be-5b99f87efe81",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第84号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "14b5c8de-6268-5566-99f6-029fda2240ce",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "議案第86号　平成１９年度笠間市一般会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b0f031b4-73b6-5dab-91f6-8eeac93c7a24",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第87号　平成１９年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b7c3a1aa-f8ff-5f2b-89b6-83a143fea166",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第88号　平成１９年度笠間市老人保健特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9afc3683-ea21-534b-bfb3-6ddd5cd3c8fd",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第89号　平成１９年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ccbe423b-cbc2-5bfd-82ae-f92635b31217",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第90号　平成１９年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ac39dc41-f3f6-5a52-8578-57313d50e3fe",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "請願第19-2号　教育予算の拡充を求める請願",
    committee: "文教厚生委員会",
    source: "平成19年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "67e88f20-2f54-506d-af07-d32d5e198b5d",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第83号　あたご天狗の森スカイロッジの設置、管理及び運営に関する条例の一部を改正する条例について",
    committee: "産業経済委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "14b5c8de-6268-5566-99f6-029fda2240ce",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "議案第86号　平成１９年度笠間市一般会計補正予算（第２号）",
    committee: "産業経済委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "99708dec-4ca6-5c7e-bdad-ea9b2a2417ed",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "議案第85号　市道路線の廃止及び認定について",
    committee: "土木建設委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "14b5c8de-6268-5566-99f6-029fda2240ce",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "議案第86号　平成１９年度笠間市一般会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fa9848c6-6243-5829-84af-7a49a1d04a9d",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第91号　平成１９年度笠間市公共下水道事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2ea27cd4-aa7e-5b33-9072-7f6f69602afd",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第92号　平成１９年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c8cd4d35-e34a-53d8-9168-91949fe37ab4",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第93号　平成１９年度笠間市笠間水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f1dd8632-78af-57c0-9084-513506c3350a",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第94号　平成１９年度笠間市友部水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "36d9e4fc-afd2-5ac1-99f4-f5bfdd9e4481",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第95号　平成１９年度笠間市岩間水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "320bb2db-cf3e-5de2-864c-98e47d0c66e4",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "議案第96号　平成１９年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "67d8ee29-3158-515c-8ced-30f1a00f5fa7",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "議案第97号　工事委託契約の変更について",
    committee: "土木建設委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "74a5b634-c240-5e02-b13f-8dd50a01576a",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "議案第98号　工事請負契約の締結について",
    committee: "土木建設委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ecf4aab0-3688-5d4d-b925-67ea5826dee2",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "認定第1号　平成１８年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "013dc689-4f07-56d1-bd17-0d475255e13d",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "認定第2号　平成１８年度笠間市笠間水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b8409f05-4c5e-5afc-b897-82c5ec4f4c08",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "認定第3号　平成１８年度笠間市友部水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "424d6297-d3bd-5eca-99cf-6ae0e4a1415b",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "認定第4号　平成１８年度笠間市岩間水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8851065c-ae29-5130-81ff-aea0da4fad31",
    sessionKey: "kasama-h19-3-teirei",
    billLabel:
      "認定第5号　平成１８年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1fdbb6ca-66af-57b0-93ba-7b21dd63fc45",
    sessionKey: "kasama-h19-3-teirei",
    billLabel: "認定第6号　平成１８年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成19年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fb6b7800-e385-5aab-b7ae-a2d687b0fb3c",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第101号　笠間市職員の特殊勤務手当に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "338c53af-8dbe-5434-86e8-bdc30a0d57ea",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第102号　笠間市職員の育児休業等に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6ff04cef-c63b-52c1-b281-8a5f54e6b0a8",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第103号　笠間市職員の勤務時間、休暇等に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1208c5be-b3de-5347-acc4-d0ae93f2176f",
    sessionKey: "kasama-h19-4-teirei",
    billLabel: "議案第115号　平成１９年度笠間市一般会計補正予算（第４号）",
    committee: "総務委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "28ed2ce9-d015-5865-9f7e-2d1380d32a61",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第104号　笠間市いこいの家の設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ca73e698-56e1-5360-b916-964e57f86668",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第105号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e6ee0d6e-cf95-56c0-8de9-1f1338cd07d5",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第106号　指定管理者の指定について（笠間市心身障害者福祉センター）",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e9e49fd7-3604-57f7-9560-289e3d212049",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第107号　指定管理者の指定について（笠間市地域福祉センター「笠間市友部社会福祉会館」）",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "42760034-fdbd-5621-961c-0510af74e4ca",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第108号　指定管理者の指定について（笠間市いこいの家「はなさか」）",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "61e43d8a-da15-501c-931c-2642d50c4390",
    sessionKey: "kasama-h19-4-teirei",
    billLabel: "議案第109号　指定管理者の指定について（笠間市福祉センター）",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "617acdfd-82ab-5d69-b090-a7d70e9bc8e2",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第110号　指定管理者の指定について（笠間市福祉センターいわま）",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "83ebcc71-2623-501c-bda2-cfdf054e5225",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第112号　指定管理者の指定について（笠間市総合公園外５施設）",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1208c5be-b3de-5347-acc4-d0ae93f2176f",
    sessionKey: "kasama-h19-4-teirei",
    billLabel: "議案第115号　平成１９年度笠間市一般会計補正予算（第４号）",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "33e1b07e-b5cc-57b6-a22c-e27513ff6c2e",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第116号　平成１９年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c04ae538-fe10-5b00-8544-4ce8965ae149",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第117号　平成１９年度笠間市老人保健特別会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c0d8668e-a3bc-5124-99cb-f90f84c41874",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第118号　平成１９年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0b48ff7b-e18c-51c4-9f80-452f54c1a41d",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "請願第19-5号　高齢者に負担増と差別医療を強いる２００８年４月実施の後期高齢者医療制度の中止・撤回を求める請願書",
    committee: "文教厚生委員会",
    source: "平成19年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "d43e6d46-2e74-5fcd-a589-8cfb21451baa",
    sessionKey: "kasama-h19-4-teirei",
    billLabel: "議案第111号　指定管理者の指定について（北山公園）",
    committee: "産業経済委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8f20b0f8-b3d0-502f-ba5b-99bc62e6433b",
    sessionKey: "kasama-h19-4-teirei",
    billLabel: "議案第113号　土地改良事業の施行について",
    committee: "産業経済委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1208c5be-b3de-5347-acc4-d0ae93f2176f",
    sessionKey: "kasama-h19-4-teirei",
    billLabel: "議案第115号　平成１９年度笠間市一般会計補正予算（第４号）",
    committee: "産業経済委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ac9a218c-66e6-5daa-8c7e-6f5cb92926b1",
    sessionKey: "kasama-h19-4-teirei",
    billLabel: "請願第19-3号　日豪ＥＰＡ／ＦＴＡ交渉に対する請願書",
    committee: "産業経済委員会",
    source: "平成19年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "8d8b3ee9-7397-51f9-957d-9dd4869f156f",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "請願第19-4号　「平成２０年度以降もＢＳＥ全頭検査を継続することを求める」請願書",
    committee: "産業経済委員会",
    source: "平成19年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "3552b242-d077-551d-a9a5-130816fcd991",
    sessionKey: "kasama-h19-4-teirei",
    billLabel: "議案第114号　市道路線の認定について",
    committee: "土木建設委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1208c5be-b3de-5347-acc4-d0ae93f2176f",
    sessionKey: "kasama-h19-4-teirei",
    billLabel: "議案第115号　平成１９年度笠間市一般会計補正予算（第４号）",
    committee: "土木建設委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "914804d0-1884-5b66-89ba-f51101a2e980",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第119号　平成１９年度笠間市公共下水道事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "64af561d-f8ff-53c9-aeb8-b7d6fb60d921",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第120号　平成１９年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3beb6b54-0b05-5942-8c6a-5b6f6f3a9087",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第121号　平成１９年度笠間市笠間水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5dfa274e-7072-5851-bbd5-4539ceef77b4",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第122号　平成１９年度笠間市友部水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2a30e1ba-b0e3-50a4-9437-5e257ffbc719",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第123号　平成１９年度笠間市岩間水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "85bec9d7-3063-587f-91fa-b3a2a83566fb",
    sessionKey: "kasama-h19-4-teirei",
    billLabel:
      "議案第124号　平成１９年度笠間市工業用水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成19年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e65ab40d-35af-5fb2-a872-7b476f0706bd",
    sessionKey: "kasama-h20-1-teirei",
    billLabel:
      "議案第3号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e049b89e-5fda-52b7-a4d6-8bf0f18967b8",
    sessionKey: "kasama-h20-1-teirei",
    billLabel:
      "議案第4号　笠間市消防団の設置等に関する条例等の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5912404b-705a-59a2-8b19-f04ec3f2cc5f",
    sessionKey: "kasama-h20-1-teirei",
    billLabel:
      "議案第5号　笠間市営有料自転車駐車場の設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3f666c16-95f7-5659-845e-e3744a4f89ed",
    sessionKey: "kasama-h20-1-teirei",
    billLabel:
      "議案第6号　笠間市在宅心身障害児福祉手当支給条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c216ecde-4c99-5cdf-9617-1ea8f03b1124",
    sessionKey: "kasama-h20-1-teirei",
    billLabel:
      "議案第7号　笠間市障害者福祉センターの設置及び管理に関する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c8b7ea70-1e16-5a64-af7e-4ca42ec3f999",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第8号　笠間市介護保険条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7d7cd185-7648-54b6-a5ae-26959262191d",
    sessionKey: "kasama-h20-1-teirei",
    billLabel:
      "議案第9号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bffe4bbd-510b-530f-91bc-d18a4a13af86",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第10号　笠間市国民健康保険条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6f01c5ec-8bc5-508b-9d11-df66475cc36d",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第11号　笠間市後期高齢者医療に関する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7617a5fe-26f4-5b21-8b12-54f75f0b7cfa",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第12号　笠間市手数料条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c25efc41-5696-5fb4-98ce-aa6c208550e0",
    sessionKey: "kasama-h20-1-teirei",
    billLabel:
      "議案第16号　笠間市立学校の設置に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e89906e6-ddd4-5288-86e4-836cad4290d9",
    sessionKey: "kasama-h20-1-teirei",
    billLabel:
      "陳情第20-1号　安全な医療と看護・介護の実現、地域医療拡充をはかるため、医師・看護師等の大幅な増員を求める陳情書",
    committee: "文教厚生委員会",
    source: "平成20年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "3cdae9f2-9d74-581f-aca7-59dec39b4a9e",
    sessionKey: "kasama-h20-1-teirei",
    billLabel:
      "陳情第20-3号　高齢者に負担増と差別医療を強いる２００８年４月実施の後期高齢者医療制度の見直しを求める陳情書",
    committee: "文教厚生委員会",
    source: "平成20年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "99c83a10-1f20-5381-840a-9f9c5fed5567",
    sessionKey: "kasama-h20-1-teirei",
    billLabel:
      "議案第13号　笠間市営友部駅北口広場駐車場の設置及び管理に関する条例について",
    committee: "土木建設委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ae941d9c-4e6d-5edf-affd-aae5ed290c52",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第14号　笠間市営住宅管理条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9e7e4759-164c-52cc-b66b-d04f80709b31",
    sessionKey: "kasama-h20-1-teirei",
    billLabel:
      "議案第15号　笠間都市計画事業岩間駅東土地区画整理事業施行規程を定める条例について",
    committee: "土木建設委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "09280f49-72fa-5041-a8a0-25ab2ace4c91",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第17号　市道路線の廃止及び認定について",
    committee: "土木建設委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3e246557-0dfd-5007-a5d5-0c24611f6dbb",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第32号　平成２０年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "715d25f1-78ba-50f4-a278-f10424040c10",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第33号　平成２０年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9e1e17c1-42ad-5b38-ae56-4a2ce71d291a",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第34号　平成２０年度笠間市老人保健特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6406333f-62b6-57b0-b163-96acbf429d16",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第35号　平成２０年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e30769b5-5817-5985-a635-0e1c50029331",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第36号　平成２０年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "61fd8c14-d74c-560c-aa17-35e10ea42689",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第37号　平成２０年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3e07e85e-1175-58aa-ab8a-8519bdbe85fc",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第38号　平成２０年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6bbb3010-5498-5fb5-85d2-3c4e53b586ee",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第39号　平成２０年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "241dd5b6-a1af-5670-bbdf-6fee18c1101f",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第40号　平成２０年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d409ff60-76e9-5e94-aa28-4eaa99fd718b",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第41号　平成２０年度笠間市笠間水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f329687c-a511-52bc-ba58-8473935ef2e7",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第42号　平成２０年度笠間市友部水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "69312245-e9e7-5e9a-8743-647e0dd5c3ba",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第43号　平成２０年度笠間市岩間水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "be0ebb13-9e56-5c52-bf9c-a4cdb9290b40",
    sessionKey: "kasama-h20-1-teirei",
    billLabel: "議案第44号　平成２０年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成20年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "80416a2e-20fd-5667-b64a-76da31505998",
    sessionKey: "kasama-h20-2-teirei",
    billLabel: "議案第50号　笠間市監査委員条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成20年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6c35a0a8-6296-54b6-980f-31989259d9ef",
    sessionKey: "kasama-h20-2-teirei",
    billLabel: "議案第51号　笠間市税条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成20年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "09355be7-1b39-560f-9202-e548998574bc",
    sessionKey: "kasama-h20-2-teirei",
    billLabel:
      "議案第53号　平成２０年度笠間市一般会計補正予算（第１号）について",
    committee: "総務委員会",
    source:
      "平成20年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "09355be7-1b39-560f-9202-e548998574bc",
    sessionKey: "kasama-h20-2-teirei",
    billLabel:
      "議案第53号　平成２０年度笠間市一般会計補正予算（第１号）について",
    committee: "文教厚生委員会",
    source:
      "平成20年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "30a25933-b938-56f9-99d7-ad93e19beeeb",
    sessionKey: "kasama-h20-2-teirei",
    billLabel: "請願第20-1号　後期高齢者医療制度の中止・撤廃を求める請願書",
    committee: "文教厚生委員会",
    source: "平成20年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "09355be7-1b39-560f-9202-e548998574bc",
    sessionKey: "kasama-h20-2-teirei",
    billLabel:
      "議案第53号　平成２０年度笠間市一般会計補正予算（第１号）について",
    committee: "産業経済委員会",
    source:
      "平成20年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dd6dcdee-baef-5df4-8efe-40185951e8cb",
    sessionKey: "kasama-h20-2-teirei",
    billLabel: "議案第52号　市道路線の認定について",
    committee: "土木建設委員会",
    source:
      "平成20年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "09355be7-1b39-560f-9202-e548998574bc",
    sessionKey: "kasama-h20-2-teirei",
    billLabel:
      "議案第53号　平成２０年度笠間市一般会計補正予算（第１号）について",
    committee: "土木建設委員会",
    source:
      "平成20年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6a36ce1b-0496-5950-bdfa-383bd1fe2b76",
    sessionKey: "kasama-h20-2-teirei",
    billLabel:
      "議案第54号　平成２０年度笠間市笠間水道事業会計補正予算（第１号）について",
    committee: "土木建設委員会",
    source:
      "平成20年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ba009bc9-cdf9-5b99-8847-8885a45c4911",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第62号　笠間市消防団員の任免、定員、服務等に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "23c78dba-9472-5c3f-ba14-d19f417d2a47",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "議案第69号　平成２０年度笠間市一般会計補正予算（第２号）",
    committee: "総務委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0f135622-0968-5666-9a6b-260dcc2633f7",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "請願第20-2号　原油・食料など生活品の物価高騰に対する緊急対策を求める請願書",
    committee: "総務委員会",
    source: "平成20年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "e88f424d-1d19-5619-83db-4f0bd6f3481a",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "議案第60号　笠間市手数料条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d2bccd80-c269-51b7-a8af-dfd6f7d865cd",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第61号　笠間市老人福祉センターの設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "faea307d-4163-5dc4-a24c-5b1674a424d1",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第63号　笠間市立公民館の設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e9c9ed41-0a26-5db2-8ee5-930d46541583",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第64号　笠間市立図書館の設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d80da2e7-0507-58ee-b705-8d685b430ae1",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "議案第66号　茨城地方広域環境事務組合規約の変更について",
    committee: "文教厚生委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "23c78dba-9472-5c3f-ba14-d19f417d2a47",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "議案第69号　平成２０年度笠間市一般会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a5676554-3afb-53ba-8ddd-32a819f17b8f",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第70号　平成２０年度笠間市老人保健特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "be55ae38-1670-52c9-be25-23999e86b2cf",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第71号　平成２０年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cdfccb7b-e13a-53c1-bde3-8d78ddf9d7ac",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第72号　平成２０年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "656c1070-76aa-5813-8e0f-663bc89d4728",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "請願第20-3号　教育予算の拡充を求める請願",
    committee: "文教厚生委員会",
    source: "平成20年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "1d2ef69b-05ba-55b3-8798-3f66c256f175",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第59号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "産業経済委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0147d0ab-c089-52bc-a5e9-8ca6840aa3df",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第65号　霞ヶ浦用水地区基幹水利施設管理事業に関する事務の委託について",
    committee: "産業経済委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "23c78dba-9472-5c3f-ba14-d19f417d2a47",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "議案第69号　平成２０年度笠間市一般会計補正予算（第２号）",
    committee: "産業経済委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6f7e3b33-8d00-52cd-bf44-676521bcb3a8",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "請願第20-4号　森林・林業・木材関連産業政策と国有林野事業の健全化を求める意見書の提出について",
    committee: "産業経済委員会",
    source: "平成20年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "af81529c-7ca6-5819-ba4b-64b879a090f5",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "請願第20-5号　燃料、肥料、飼料、農業資材等の価格高騰に対する緊急対策を求める請願",
    committee: "産業経済委員会",
    source: "平成20年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "8870b3f6-6324-5ee2-925a-5032251f2627",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "請願第20-6号　ミニマムアクセス米の輸入停止を求める請願",
    committee: "産業経済委員会",
    source: "平成20年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "2c6c8e51-7936-5d1e-bccd-0f968a78d4b8",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "議案第67号　市道路線の廃止及び認定について",
    committee: "土木建設委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "19f7992a-0154-54ed-8a99-372cd7a0bf47",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "議案第68号　土地の取得について",
    committee: "土木建設委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "23c78dba-9472-5c3f-ba14-d19f417d2a47",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "議案第69号　平成２０年度笠間市一般会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b669d1ba-09d1-599a-ae6a-a1f547d9c2d5",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第73号　平成２０年度笠間市公共下水道事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dec62b71-24ad-5b81-8e5a-c5a2f302ad45",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第74号　平成２０年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0691da7a-cf72-57a2-9fbf-691740a1af4d",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第75号　平成２０年度笠間市笠間水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "383fcd2f-6b3b-5cbf-b8bf-b39e3c166206",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第76号　平成２０年度笠間市友部水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "023f15b4-3cb3-5127-8cc2-5c8e4a74e5c1",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第77号　平成２０年度笠間市岩間水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d9d06c94-cd34-5594-9d28-d964c0c292f7",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "議案第78号　平成２０年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "502d983f-252a-5976-ab4f-7cfdfe13b444",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "認定第1号　平成１９年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "996a5b61-6bb5-5a18-8dd5-3f8f7aa0605d",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "認定第2号　平成１９年度笠間市笠間水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0bfba556-72b0-5937-9118-562c8c2282e9",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "認定第3号　平成１９年度笠間市友部水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d8646d30-2ea3-5f11-a639-1fb4b25b2b9b",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "認定第4号　平成１９年度笠間市岩間水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bf76b333-8bcb-5a25-9264-f1e024133abb",
    sessionKey: "kasama-h20-3-teirei",
    billLabel:
      "認定第5号　平成１９年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "58aaae7b-f17d-5079-8cd1-aaad3bd16f73",
    sessionKey: "kasama-h20-3-teirei",
    billLabel: "認定第6号　平成１９年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成20年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b4e8426d-4eda-55bb-8355-9e12f654ac23",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "議案第79号　笠間市職員の公益法人等への職員の派遣等に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3b8d8cfb-a04f-5aca-9c36-34b0b3c4e45e",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "議案第80号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e10b0d82-7978-583e-87ac-055de89cb682",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "議案第81号　笠間市議会政務調査費の交付に関する条例及び笠間市議会の議員の報酬及び費用弁償等に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "31002c82-f5d9-5b90-91aa-2cd39c520ce9",
    sessionKey: "kasama-h20-4-teirei",
    billLabel: "議案第86号　平成２０年度笠間市一般会計補正予算（第３号）",
    committee: "総務委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6ad60c65-635e-5d0b-9417-474d78a5790f",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "請願第20-7号　ＪＲ不採用事件の早期解決に向けた意見書採択の要請について（請願）",
    committee: "総務委員会",
    source: "平成20年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "ab8e0525-2af5-5ad2-a54c-2abe6822a7e6",
    sessionKey: "kasama-h20-4-teirei",
    billLabel: "議案第83号　筑北環境衛生組合規約の変更について",
    committee: "文教厚生委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bda74fc2-9f33-5f51-8025-d7c868105132",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "議案第84号　茨城県後期高齢者医療広域連合規約の変更に関する協議について",
    committee: "文教厚生委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "31002c82-f5d9-5b90-91aa-2cd39c520ce9",
    sessionKey: "kasama-h20-4-teirei",
    billLabel: "議案第86号　平成２０年度笠間市一般会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3873ac91-3d7f-5705-8043-f6e00bba05f1",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "議案第87号　平成２０年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1615a0cb-887e-5292-acf6-9e2c7ad8e54d",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "議案第88号　平成２０年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b5222f07-cf9c-5107-aef3-1a3aa8b0de4c",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "議案第89号　平成２０年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "402fd1a3-dffe-5996-8b9c-4740a400239a",
    sessionKey: "kasama-h20-4-teirei",
    billLabel: "議案第94号　平成２０年度笠間市立病院事業会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "31002c82-f5d9-5b90-91aa-2cd39c520ce9",
    sessionKey: "kasama-h20-4-teirei",
    billLabel: "議案第86号　平成２０年度笠間市一般会計補正予算（第３号）",
    committee: "産業経済委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "139ab8a7-1b84-59e7-bf96-c169c1b01bc4",
    sessionKey: "kasama-h20-4-teirei",
    billLabel: "議案第82号　笠間市下水道審議会条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6f5c3bc4-833a-5d22-b4cd-7898300a6fca",
    sessionKey: "kasama-h20-4-teirei",
    billLabel: "議案第85号　市道路線の廃止及び認定について",
    committee: "土木建設委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "31002c82-f5d9-5b90-91aa-2cd39c520ce9",
    sessionKey: "kasama-h20-4-teirei",
    billLabel: "議案第86号　平成２０年度笠間市一般会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6a9729d7-3f17-5c5b-b2fe-872d270e2c33",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "議案第90号　平成２０年度笠間市公共下水道事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c0e0599d-e8bd-5a0a-bdaf-833bcf768b18",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "議案第91号　平成２０年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7e17a38d-ec3f-5a28-b86c-6e9287716a44",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "議案第92号　平成２０年度笠間市笠間水道事業会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "005fa731-27bd-5166-9603-1a88daff36bf",
    sessionKey: "kasama-h20-4-teirei",
    billLabel:
      "議案第93号　平成２０年度笠間市岩間水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成20年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "68563429-0c4d-5d06-802b-f980ea6ce574",
    sessionKey: "kasama-h21-1-teirei",
    billLabel:
      "議案第5号　笠間市公の施設の広域利用に関する協定の実施のための特例条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f5f6bb0d-17aa-568a-bda1-2c1319dd9151",
    sessionKey: "kasama-h21-1-teirei",
    billLabel:
      "議案第6号　笠間市行政改革推進委員会設置条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1047cba7-4fe0-5161-9939-0c9fe8600999",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第7号　笠間市税条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f9a6d6f8-e284-58b3-9c86-0533b25421e3",
    sessionKey: "kasama-h21-1-teirei",
    billLabel:
      "議案第8号　笠間市産業活動の活性化及び雇用機会の創出のための固定資産税の特別措置に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c48dbf2b-994b-5282-b2db-1c64d76caf7c",
    sessionKey: "kasama-h21-1-teirei",
    billLabel:
      "議案第14号　笠間市消防団員の任免、定員、服務等に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4d60b99b-a239-5b9c-b3bb-419a1a9bcbae",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第15号　公の施設の広域利用に関する協議について",
    committee: "総務委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9340473f-4d6b-5f97-8c78-8f3e2ca5dba3",
    sessionKey: "kasama-h21-1-teirei",
    billLabel:
      "議案第12号　笠間市駅前広場の設置及び管理に関する条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4cb1c4a1-a332-5392-bf6d-559bba82822f",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第13号　笠間市特別会計条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d3c05776-5ce7-528b-9fc2-4661e5c71318",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第17号　市道路線の廃止及び認定について",
    committee: "土木建設委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "03f7d242-e145-569c-a4eb-33a5ad59708a",
    sessionKey: "kasama-h21-1-teirei",
    billLabel:
      "議案第9号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d8ee10c2-97ec-5df4-a0a6-b20d981f026d",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第10号　笠間市介護保険条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4b1ae4dc-f893-5fe6-b84d-00b47442fabe",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第11号　笠間市介護従事者処遇改善臨時特例基金条例について",
    committee: "文教厚生委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "55df7391-cb6b-5afa-bc0f-9907b2d819e7",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第16号　指定管理者の指定について（笠間クラインガルテン）",
    committee: "産業経済委員会",
    source:
      "平成21年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4c7c85ea-66bc-5546-a063-9aa67711acb0",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第31号　平成２１年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "61ae87d9-672e-576b-b76b-79a07dd1c4df",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第32号　平成２１年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "4b3c61d0-05cb-5b94-a713-ae7955b7faaf",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第33号　平成２１年度笠間市老人保健特別会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "17f14bb1-c38f-52e5-a08e-1d0f9bf9243d",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第34号　平成２１年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "9fb76630-3b07-5b57-81a5-bee76811f661",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第35号　平成２１年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "1770b56b-48ef-5c44-a6c2-0c24a44f9725",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第36号　平成２１年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "f7cffcd8-84be-5597-a3ee-ce28ab7f6b15",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第37号　平成２１年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "f438da0a-e84c-53cc-a53a-a4991452ce93",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第38号　平成２１年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "58499dca-9e3b-5f39-bd46-ae54cb7571f8",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第39号　平成２１年度岩間駅東土地区画整理事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "630eb669-6a0c-5a52-9748-3e11dfe3bed2",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第40号　平成２１年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "55bef18a-f987-59c1-a340-ac8b73159752",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第41号　平成２１年度笠間市笠間水道事業会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "6f81c068-3bdf-5c2f-a5e0-8b91c0b23e35",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第42号　平成２１年度笠間市友部水道事業会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "c2cce374-50ab-5e71-8a73-fa971cac193c",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第43号　平成２１年度笠間市岩間水道事業会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "e1929d16-918f-5428-ab43-a2bbdc8d65d5",
    sessionKey: "kasama-h21-1-teirei",
    billLabel: "議案第44号　平成２１年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source: "平成21年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "1b8f11c6-d3f4-5b80-8829-6cb18b053cf4",
    sessionKey: "kasama-h21-2-teirei",
    billLabel:
      "議案第57号　笠間市税条例及び笠間市税条例の一部を改正する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "04ea5eda-de00-57f4-9ec5-0847ecaf20b3",
    sessionKey: "kasama-h21-2-teirei",
    billLabel: "議案第60号　平成２１年度笠間市一般会計補正予算（第１号）",
    committee: "総務委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d6818ad6-c57f-54c8-aa76-8c9b9720068c",
    sessionKey: "kasama-h21-2-teirei",
    billLabel:
      "請願第21-2号　国直轄事業負担金に係る意見書の提出を求める請願について",
    committee: "総務委員会",
    source: "平成21年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "626c2ac8-3626-513a-bf59-33bfb08f377d",
    sessionKey: "kasama-h21-2-teirei",
    billLabel:
      "陳情第21-2号　「協同労働の協同組合法（仮称）」の速やかな制定を求める意見書に関する陳情書について",
    committee: "総務委員会",
    source: "平成21年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "9cd9ac2a-049c-5d06-98b9-f4b91eca7cff",
    sessionKey: "kasama-h21-2-teirei",
    billLabel: "議案第61号　平成２１年度笠間市一般会計補正予算（第２号）",
    committee: "総務委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ade0fba0-5aad-55b9-91ea-7ebe2d65c13e",
    sessionKey: "kasama-h21-2-teirei",
    billLabel:
      "議案第58号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a99e5287-462a-54c8-94ad-435237cd88f0",
    sessionKey: "kasama-h21-2-teirei",
    billLabel:
      "議案第59号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "04ea5eda-de00-57f4-9ec5-0847ecaf20b3",
    sessionKey: "kasama-h21-2-teirei",
    billLabel: "議案第60号　平成２１年度笠間市一般会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fad355f4-b19e-5450-b34d-f6aad6a82bc5",
    sessionKey: "kasama-h21-2-teirei",
    billLabel:
      "陳情第21-4号　「保険でより良い歯科医療」の実現を求める陳情について",
    committee: "文教厚生委員会",
    source: "平成21年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "9cd9ac2a-049c-5d06-98b9-f4b91eca7cff",
    sessionKey: "kasama-h21-2-teirei",
    billLabel: "議案第61号　平成２１年度笠間市一般会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1c89a1e9-5c29-5a3a-8b60-0c1aa0a2c92d",
    sessionKey: "kasama-h21-2-teirei",
    billLabel: "議案第62号　平成２１年度笠間市立病院事業会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "04ea5eda-de00-57f4-9ec5-0847ecaf20b3",
    sessionKey: "kasama-h21-2-teirei",
    billLabel: "議案第60号　平成２１年度笠間市一般会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9cd9ac2a-049c-5d06-98b9-f4b91eca7cff",
    sessionKey: "kasama-h21-2-teirei",
    billLabel: "議案第61号　平成２１年度笠間市一般会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b01c6204-0365-5138-b611-b9ed6464bc08",
    sessionKey: "kasama-h21-2-teirei",
    billLabel:
      "議案第63号　平成２１年度笠間市笠間水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "04ea5eda-de00-57f4-9ec5-0847ecaf20b3",
    sessionKey: "kasama-h21-2-teirei",
    billLabel: "議案第60号　平成２１年度笠間市一般会計補正予算（第１号）",
    committee: "産業経済委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9cd9ac2a-049c-5d06-98b9-f4b91eca7cff",
    sessionKey: "kasama-h21-2-teirei",
    billLabel: "議案第61号　平成２１年度笠間市一般会計補正予算（第２号）",
    committee: "産業経済委員会",
    source:
      "平成21年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2268732e-f198-5e26-9684-f2973d086bf0",
    sessionKey: "kasama-h22-4-teirei",
    billLabel: "請願第21-1号　「気候保護法（仮称）」の制定を求める請願書",
    committee: "文教厚生委員会",
    source: "平成21年第2回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "af5ca1ad-24ac-5e3b-b6d7-cd2da6f67541",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "陳情第21-3号　介護型療養病床廃止中止を求める意見書採択を求める陳情について",
    committee: "文教厚生委員会",
    source: "平成21年第2回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "31ce8d42-f248-5ee4-a97f-64c0eaf259d6",
    sessionKey: "kasama-h21-2-teirei",
    billLabel:
      "請願第21-3号　経済危機対策などに伴う地方負担の軽減を求める意見書の提出を求める請願について",
    committee: "総務委員会",
    source: "平成21年第2回定例会 会議録資料（請願陳情文書表）",
  },
  {
    billId: "89af49ba-d05f-5fe1-bdcf-1e63220b32c1",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "議案第68号　平成２１年度笠間市一般会計補正予算（第５号）",
    committee: "総務委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0df60e7d-a9db-5759-be99-bbb953eac642",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "議案第64号　笠間市国民健康保険条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2695c37b-0b90-5ee0-9225-c1aba265efb7",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第66号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "89af49ba-d05f-5fe1-bdcf-1e63220b32c1",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "議案第68号　平成２１年度笠間市一般会計補正予算（第５号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8e807d9e-e42c-5642-b075-0813dc57e4dd",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第69号　平成２１年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f5076505-ba23-5672-bbfd-0d3b853101a7",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第70号　平成２１年度笠間市老人保健特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3afc4240-ba56-5bcd-b0ce-f82c0f6ef3cd",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第71号　平成２１年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b76e57f2-47dc-55e9-927b-2d46bafa4722",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第72号　平成２１年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fede3a51-6ebb-50ab-bbb8-1aec95ed171c",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第73号　平成２１年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ba04eed8-aaf5-5128-8b51-824f2c26bb3c",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "議案第75号　平成２１年度笠間市立病院事業会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c285e3d8-3766-5001-829d-167b9247f9e3",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "請願第21-4号　教育予算の拡充を求める請願について",
    committee: "文教厚生委員会",
    source: "平成21年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "89af49ba-d05f-5fe1-bdcf-1e63220b32c1",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "議案第68号　平成２１年度笠間市一般会計補正予算（第５号）",
    committee: "産業経済委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e7c81e0d-26c3-531d-a8bc-b9eb2f492ee4",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第65号　笠間市水道事業の設置等に関する条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dba43474-7043-51ad-a9f3-94b550127401",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "議案第67号　市道路線の廃止及び認定について",
    committee: "土木建設委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "89af49ba-d05f-5fe1-bdcf-1e63220b32c1",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "議案第68号　平成２１年度笠間市一般会計補正予算（第５号）",
    committee: "土木建設委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6742faf5-813b-5d99-87eb-9a8cad00fc03",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第74号　平成２１年度笠間市公共下水道事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "144c8bb9-2b1f-5eda-9ac9-fac7211dbe6b",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第76号　平成２１年度笠間市笠間水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "848a5c0d-3a00-599a-90e7-6e4493b82c8e",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第77号　平成２１年度笠間市友部水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f42bdbe6-0e1d-5b47-ab96-cd598d47baf6",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第78号　平成２１年度笠間市岩間水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a2f922d8-8dd6-588b-a0c7-f19b6b26cb13",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "議案第79号　平成２１年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7b91263c-c068-5a10-9e8b-3954759b1c60",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "認定第1号　平成２０年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "65de0aa0-cd96-5dc8-9de5-89e0793d9997",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "認定第2号　平成２０年度笠間市笠間水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "191f31c6-c156-5ca7-9348-a9f449cc52e2",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "認定第3号　平成２０年度笠間市友部水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4c475601-ee5e-5946-88ac-01609ec658ea",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "認定第4号　平成２０年度笠間市岩間水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "de08b783-31c8-53d5-a1da-d895e6f62eb4",
    sessionKey: "kasama-h21-3-teirei",
    billLabel:
      "認定第5号　平成２０年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9e734b4c-3099-53e4-a746-2f34abd4315f",
    sessionKey: "kasama-h21-3-teirei",
    billLabel: "認定第6号　平成２０年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成21年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ef6c4621-70e6-5ec8-bd64-de64c4e2e02c",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "議案第87号　平成２１年度笠間市一般会計補正予算（第８号）",
    committee: "総務委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3fe860d5-9de6-52fb-ba49-03be12071b12",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "議案第82号　笠間市国民健康保険条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c0e11da1-7683-52cc-8b23-22b32a44958b",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "議案第83号　指定管理者の指定について（笠間駅北口自転車駐車場）",
    committee: "文教厚生委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b5336fa3-963c-56f2-bc28-583dc05a3e62",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "議案第84号　指定管理者の指定について（笠間駅北口駐車場）",
    committee: "文教厚生委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "27f30a69-5c3c-5a39-af81-396aa8f5556a",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "議案第85号　指定管理者の指定について（稲田駅前自転車駐車場）",
    committee: "文教厚生委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "67e51e6e-6fa1-514a-a961-0ebcbf50a711",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "議案第86号　指定管理者の指定について（稲田・福原駅前駐車場）",
    committee: "文教厚生委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ef6c4621-70e6-5ec8-bd64-de64c4e2e02c",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "議案第87号　平成２１年度笠間市一般会計補正予算（第８号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6f10873b-ec78-5c38-82ec-e400a3ec68fe",
    sessionKey: "kasama-h21-4-teirei",
    billLabel:
      "議案第88号　平成２１年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "821e6452-8b27-5c43-9970-a1a3aaa98ce0",
    sessionKey: "kasama-h21-4-teirei",
    billLabel:
      "議案第89号　平成２１年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9256e1ac-e4a1-574f-ac0a-33311041682b",
    sessionKey: "kasama-h21-4-teirei",
    billLabel:
      "議案第90号　平成２１年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "96a2bce8-f622-566f-bb5f-780f64381b64",
    sessionKey: "kasama-h21-4-teirei",
    billLabel:
      "議案第91号　平成２１年度笠間市介護サービス事業特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b01dacd6-2044-5a9a-b2a3-98e9eb4dfa2a",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "議案第93号　平成２１年度笠間市立病院事業会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ef6c4621-70e6-5ec8-bd64-de64c4e2e02c",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "議案第87号　平成２１年度笠間市一般会計補正予算（第８号）",
    committee: "産業経済委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ef6c4621-70e6-5ec8-bd64-de64c4e2e02c",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "議案第87号　平成２１年度笠間市一般会計補正予算（第８号）",
    committee: "土木建設委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b9219763-0521-5495-9974-8c0d736eca58",
    sessionKey: "kasama-h21-4-teirei",
    billLabel:
      "議案第92号　平成２１年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3606e561-6549-5f6e-b0a1-ae79312d7294",
    sessionKey: "kasama-h21-4-teirei",
    billLabel:
      "議案第94号　平成２１年度笠間市笠間水道事業会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3794dfaa-0291-538b-96ab-9e65bb9114a6",
    sessionKey: "kasama-h21-4-teirei",
    billLabel:
      "議案第95号　平成２１年度笠間市友部水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c65bcff2-1a5c-5146-bbe8-b584d878511c",
    sessionKey: "kasama-h21-4-teirei",
    billLabel:
      "議案第96号　平成２１年度笠間市岩間水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "58239619-8ee8-5f07-a32c-b4cb6a094b3f",
    sessionKey: "kasama-h21-4-teirei",
    billLabel:
      "議案第97号　平成２１年度笠間市工業用水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成21年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "05606655-399e-5261-b830-5c782d8f5e05",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "請願第21-5号　家族従業者の人権保障のため「所得税法５６条の廃止をもとめる意見書」採択についての請願書",
    committee: "総務委員会",
    source: "平成21年第4回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "74f21cba-6937-5d14-b30c-4e7b33459a49",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "請願第21-6号　農産物貿易のさらなる自由化に反対する請願",
    committee: "産業経済委員会",
    source:
      "平成21年第4回定例会 会議録資料（請願陳情文書表・委員会審査報告書）",
  },
  {
    billId: "a079852b-d127-5413-87e6-fe7dc0135019",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "請願第21-7号　請願書「八ッ場ダム中止問題について」",
    committee: "土木建設委員会",
    source:
      "平成21年第4回定例会 会議録資料（請願陳情文書表・委員会審査報告書）",
  },
  {
    billId: "99f82d81-ebba-5144-9dd3-3fd861f437d9",
    sessionKey: "kasama-h21-4-teirei",
    billLabel: "請願第21-8号　請願書「八ッ場ダム中止問題について」",
    committee: "土木建設委員会",
    source:
      "平成21年第4回定例会 会議録資料（請願陳情文書表・委員会審査報告書）",
  },
  {
    billId: "767db12a-589e-5129-a7cb-e3b570a50546",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第1号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bc8ede1b-995c-5fe9-bca9-b9422ef97d12",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第2号　笠間市地域振興基金条例及び笠間市生活環境整備基金条例を廃止する条例について",
    committee: "総務委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e13f29ea-e325-5fa4-87c6-10e280dae894",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第12号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a73879bf-cb08-5fa6-b926-4c817acef8b1",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第13号　笠間市公共施設の暴力団等排除に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e20fa269-61fc-539e-a15c-68ac4bbd4936",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第15号　公の施設の広域利用に関する協議について",
    committee: "総務委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc2019fd-2e85-504c-b856-dd0e4ab80fc4",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第28号　平成２１年度笠間市一般会計補正予算（第１０号）",
    committee: "総務委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "90ebe63d-5753-5fc2-b84d-1020d8b0fc95",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議員提出議案第1号　政治資金規正法の制裁強化を求める意見書について",
    committee: "総務委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "38c415d3-192d-500f-a828-e8048ed34d8a",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "請願第22-2号　核兵器の廃絶を求める請願書",
    committee: "総務委員会",
    source: "平成22年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "0e716a9f-9f20-5519-8b8d-9088fee7d5e0",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "陳情第21-5号　永住外国人への地方参政権付与の法制化に反対する意見書の提出を求める陳情",
    committee: "総務委員会",
    source: "平成22年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "a98ad25b-3b59-5e8e-b1d7-f07637d93b87",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第3号　笠間市ごみ減量化推進基金条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a2754ead-9b1c-58b1-afe5-78d0700caa9e",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第4号　笠間市難病患者見舞金支給条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1c345802-488c-56c6-9918-93159788f3e4",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第5号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "879c79f7-5877-5efe-8424-884013115047",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第9号　笠間市育英基金条例等を廃止する条例について",
    committee: "文教厚生委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f6b6faab-c317-5979-a887-1375997eacf6",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第10号　笠間市民プールの設置及び管理に関する条例を廃止する条例について",
    committee: "文教厚生委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3b1853eb-49d6-59b8-b0fe-ea07bebcd1e2",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第11号　笠間市立歴史民俗資料館の設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4f247a30-662c-5cd3-8782-704d2c896f67",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第14号　笠間市放課後児童クラブの運営に関する条例について",
    committee: "文教厚生委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc2019fd-2e85-504c-b856-dd0e4ab80fc4",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第28号　平成２１年度笠間市一般会計補正予算（第１０号）",
    committee: "文教厚生委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "45116d53-105c-530b-8062-333d0c87e491",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議員提出議案第2号　介護保険制度の抜本的な基盤整備を求める意見書について",
    committee: "文教厚生委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d807dbee-671c-55b1-9463-7f617d256e0d",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議員提出議案第3号　子ども手当の全額国庫負担を求める意見書について",
    committee: "文教厚生委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "51ec8698-afc2-5cf1-b0b3-2275d7009087",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "請願第22-1号　改正貸金業法の早期完全施行等を求める意見書を政府等に提出することを求める件",
    committee: "文教厚生委員会",
    source: "平成22年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "a546a2e3-dd8d-54cd-936f-3881c6617f2a",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第6号　笠間クラインガルテンの設置及び管理に関する条例の一部を改正する条例について",
    committee: "産業経済委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc2019fd-2e85-504c-b856-dd0e4ab80fc4",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第28号　平成２１年度笠間市一般会計補正予算（第１０号）",
    committee: "産業経済委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4209f9d0-5727-5dfe-b443-dd30616e0120",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第7号　笠間市営友部駅北口広場駐車場の設置及び管理に関する条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2f865032-0eda-5a67-b4be-2cc2f1004ef1",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第8号　笠間市駅前広場の設置及び管理に関する条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc2019fd-2e85-504c-b856-dd0e4ab80fc4",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第28号　平成２１年度笠間市一般会計補正予算（第１０号）",
    committee: "土木建設委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6dd2db5d-b3d5-5c60-b40e-86ef79812067",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第29号　工事委託契約の締結について（岩間駅橋上化及び自由通路新設工事）",
    committee: "土木建設委員会",
    source:
      "平成22年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "da28f76f-e360-57a9-8ce3-3c1ff55f3b2b",
    sessionKey: "kasama-h22-2-teirei",
    billLabel:
      "陳情第22-1号　「選択的夫婦別姓を認める民法の一部改正」に反対を求める意見書提出に関する陳情書",
    committee: "文教厚生委員会",
    source: "平成22年第1回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "0e5c17d0-5617-50bd-aad6-4c71c78b6f8d",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第30号　平成２２年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "5ab5cfcd-20f4-59f4-95c5-21fe88f5ab63",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第31号　平成２２年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "6edd8e5b-7a5e-5e9b-9edc-d1318f9a8221",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第32号　平成２２年度笠間市老人保健特別会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "58f11326-44cf-5572-a2ae-14470169eb3f",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第33号　平成２２年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "100abe5c-c86f-5688-9c19-137bcf71bf59",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第34号　平成２２年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "688d2d4b-96ab-5bfd-9639-ddf3c85ed155",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第35号　平成２２年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "0b02fa6e-7b37-5995-9f20-83891de81796",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第36号　平成２２年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "9690c2ec-f76e-5054-b240-f29f4802202e",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第37号　平成２２年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "faad80d1-6cf2-5881-888b-ad11d458e797",
    sessionKey: "kasama-h22-1-teirei",
    billLabel:
      "議案第38号　平成２２年度笠間市岩間駅東土地区画整理事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "c0353264-8652-53d2-abca-a1eb8e20a3b8",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第39号　平成２２年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "1c10edc5-ed14-5f05-a40e-210f2c69a2f4",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第40号　平成２２年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "23234801-fc1b-5bce-99b4-e89c2c5098a5",
    sessionKey: "kasama-h22-1-teirei",
    billLabel: "議案第41号　平成２２年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source: "平成22年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "98fe2426-68df-5d27-9de0-959f1a6d4dcd",
    sessionKey: "kasama-h22-2-teirei",
    billLabel:
      "議案第46号　笠間市の特別職の職員で常勤のものの給与及び旅費に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f92708d3-5cb6-568f-a115-68fad8f188ea",
    sessionKey: "kasama-h22-2-teirei",
    billLabel: "議案第49号　平成２２年度笠間市一般会計補正予算（第１号）",
    committee: "総務委員会",
    source:
      "平成22年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3b7d34a5-c217-59ad-bf41-17eada1bdd2e",
    sessionKey: "kasama-h22-2-teirei",
    billLabel:
      "議案第47号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成22年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f92708d3-5cb6-568f-a115-68fad8f188ea",
    sessionKey: "kasama-h22-2-teirei",
    billLabel: "議案第49号　平成２２年度笠間市一般会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成22年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "09d154f9-809a-5a1b-9a99-c5dd7b10eaac",
    sessionKey: "kasama-h22-2-teirei",
    billLabel:
      "議員提出議案第4号　農業農村整備事業の予算確保等に関する意見書について",
    committee: "産業経済委員会",
    source:
      "平成22年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ab36a933-7c53-583e-b7cf-cd3a7676a6d6",
    sessionKey: "kasama-h22-2-teirei",
    billLabel: "議案第48号　訴えの提起について",
    committee: "土木建設委員会",
    source:
      "平成22年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8d80cc7a-7a8e-5bf2-b83f-25a8c29a9a74",
    sessionKey: "kasama-h22-2-teirei",
    billLabel:
      "議案第50号　平成２２年度笠間市公共下水道事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成22年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "be3fd8e6-88d3-5aff-a44f-fabe3fd4aba9",
    sessionKey: "kasama-h22-2-teirei",
    billLabel:
      "議案第51号　平成２２年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成22年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ff543ad2-4ffa-547d-85f6-40090040f19e",
    sessionKey: "kasama-h22-2-teirei",
    billLabel: "議案第52号　平成２２年度笠間市水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成22年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f64a1da2-631c-51f7-b628-d2ce2e603fef",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "議案第54号　笠間市議会の議員の議員報酬及び費用弁償等に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1728d9c8-cd41-57c6-a69a-beeacb8cd43d",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "議案第55号　笠間市税条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9a9307fe-c4a4-54b9-8a5c-77958d6bda8b",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "議案第57号　笠間市手数料条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3334ed52-dff6-59f1-8bc1-e338bf056ab9",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "議案第58号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "69a141b7-d63f-5462-ad16-6067925f5ad0",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "議案第62号　平成２２年度笠間市一般会計補正予算（第２号）",
    committee: "総務委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b4c9f41e-144d-5a5b-a8cd-41b31a921c1b",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "議案第56号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "69a141b7-d63f-5462-ad16-6067925f5ad0",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "議案第62号　平成２２年度笠間市一般会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6626d6e2-e41f-5f26-a55c-a50fc6e8d89f",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "議案第63号　平成２２年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1bb21e8d-790d-581d-b6e5-e61789f1c3c6",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "議案第64号　平成２２年度笠間市老人保健特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "349720a5-694d-5a67-82ad-e8d495693e64",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "議案第65号　平成２２年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f364ec22-ac22-5bb3-a515-3b001213b6ad",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "議案第66号　平成２２年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2a8dd5ed-e25b-5a56-bc31-e4daf2021c8d",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "議案第67号　平成２２年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "23ab7d33-47c0-56da-9f29-e3b1d510af7a",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "議案第70号　平成２２年度笠間市立病院事業会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "69a141b7-d63f-5462-ad16-6067925f5ad0",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "議案第62号　平成２２年度笠間市一般会計補正予算（第２号）",
    committee: "産業経済委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e2f66670-68e5-5de8-b263-128361fd0dec",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "議案第59号　笠間市浄化センターともべ汚泥処理施設増設工事委託に関する基本協定の締結について",
    committee: "土木建設委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cceb6809-c943-5ff9-856b-d6897f66ae2e",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "議案第60号　市道路線の廃止及び認定について",
    committee: "土木建設委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "69a141b7-d63f-5462-ad16-6067925f5ad0",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "議案第62号　平成２２年度笠間市一般会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8e55788a-43fa-538a-a352-a2113ccd0e4c",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "議案第68号　平成２２年度笠間市公共下水道事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "041219e9-1c76-5bf3-832a-d7c54f561f80",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "議案第69号　平成２２年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "28f01d9a-3db7-521a-b99b-1af6e7e064e3",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "議案第71号　平成２２年度笠間市水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "91894c32-fb23-531e-b2ae-f6ae1c575ccc",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "議案第72号　平成２２年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e233595e-aaa0-546b-bfe6-160baf187a11",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "認定第1号　平成２１年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8f1df082-d13a-5a20-8da1-2765678e9eb2",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "認定第2号　平成２１年度笠間市笠間水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b6db1356-2045-54bb-83eb-61ef848ccb12",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "認定第3号　平成２１年度笠間市友部水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0412e8cb-420d-5329-9e0d-7b4e8fd066fe",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "認定第4号　平成２１年度笠間市岩間水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fecff6b3-9277-59b4-89ae-332697bfe8a7",
    sessionKey: "kasama-h22-3-teirei",
    billLabel:
      "認定第5号　平成２１年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "421a70cd-589a-5457-a1b8-1ab372f0b0ed",
    sessionKey: "kasama-h22-3-teirei",
    billLabel: "認定第6号　平成２１年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成22年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "01cb8500-e7ad-5c17-a298-31adad772603",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "陳情第22-2号　「自主共済制度の保険業法適用除外」実現を求める陳情",
    committee: "総務委員会",
    source: "平成22年第3回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "c157adf2-7738-557c-9061-b75145d0b301",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "議案第73号　笠間市の一般職の任期付職員の採用及び給与の特例に関する条例について",
    committee: "総務委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "259b1c29-a1e3-5b73-ab57-8bab869c8b8a",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "議案第74号　笠間市職員の給与に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3520bead-ba65-5977-bdb2-3566d8900207",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "議案第75号　笠間市職員の勤務時間、休暇等に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "35b7b4af-bc58-5a57-86b1-0ab2e90d4a51",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "議案第76号　笠間市職員の勤務時間、休暇等に関する条例等の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0dee666d-a9c3-5694-8eef-7e739ccd94ca",
    sessionKey: "kasama-h22-4-teirei",
    billLabel: "議案第79号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2ea9da91-655e-539f-a22a-c8f62b6dbef7",
    sessionKey: "kasama-h22-4-teirei",
    billLabel: "議案第80号　水戸地方広域市町村圏協議会の廃止について",
    committee: "総務委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "33d484c8-2555-560c-b8d5-8fff0e0f3d6a",
    sessionKey: "kasama-h22-4-teirei",
    billLabel: "議案第85号　平成２２年度笠間市一般会計補正予算（第４号）",
    committee: "総務委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c541418f-0958-5917-abbe-cb9fb5816789",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "議案第77号　笠間市母子寡婦福祉会に対する自立援護一時資金貸付けに関する条例を廃止する条例について",
    committee: "文教厚生委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "374f1f6e-c73f-5512-9162-7b47175baf1b",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "議案第82号　指定管理者の指定について（笠間市いこいの家「はなさか」）",
    committee: "文教厚生委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "33d484c8-2555-560c-b8d5-8fff0e0f3d6a",
    sessionKey: "kasama-h22-4-teirei",
    billLabel: "議案第85号　平成２２年度笠間市一般会計補正予算（第４号）",
    committee: "文教厚生委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2018c9b1-1ffa-5722-8884-ea3c036878b1",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "議案第86号　平成２２年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f4ed2b02-4f6c-5279-8a3d-5c1f04d11ff3",
    sessionKey: "kasama-h22-4-teirei",
    billLabel: "議案第81号　字の区域の変更について（小原地区・土地改良関連）",
    committee: "産業経済委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e0dc71aa-7582-54eb-adbb-f26a5da36f44",
    sessionKey: "kasama-h22-4-teirei",
    billLabel: "議案第83号　指定管理者の指定について（笠間クラインガルテン）",
    committee: "産業経済委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d83acbbf-f9ae-54c1-8b3f-dc603178abec",
    sessionKey: "kasama-h22-4-teirei",
    billLabel: "議案第84号　指定管理者の指定について（北山公園）",
    committee: "産業経済委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "33d484c8-2555-560c-b8d5-8fff0e0f3d6a",
    sessionKey: "kasama-h22-4-teirei",
    billLabel: "議案第85号　平成２２年度笠間市一般会計補正予算（第４号）",
    committee: "産業経済委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "70996151-ca4e-553b-bac2-90aef4f9e08a",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "議案第78号　笠間市特定用途制限地域における建築物の制限に関する条例について",
    committee: "土木建設委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "33d484c8-2555-560c-b8d5-8fff0e0f3d6a",
    sessionKey: "kasama-h22-4-teirei",
    billLabel: "議案第85号　平成２２年度笠間市一般会計補正予算（第４号）",
    committee: "土木建設委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d23889c3-d21f-578e-b583-80dbc5e5f247",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "議案第87号　平成２２年度笠間市公共下水道事業特別会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7c4873a9-72f2-563a-ad30-84d2de8d3b35",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "議案第88号　平成２２年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "adfedd82-343e-506d-86b9-f3529fd2f854",
    sessionKey: "kasama-h22-4-teirei",
    billLabel:
      "議案第89号　平成２２年度笠間市岩間駅東土地区画整理事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "eae91437-42ae-58f5-9bf3-8bebe69fb95d",
    sessionKey: "kasama-h22-4-teirei",
    billLabel: "議案第90号　平成２２年度笠間市水道事業会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成22年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "44078896-dd6b-581e-a210-08771e09ea06",
    sessionKey: "kasama-h23-2-rinji",
    billLabel: "議案第2号　平成２２年度笠間市一般会計補正予算（第５号）",
    committee: "総務委員会",
    source:
      "平成23年第2回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "44078896-dd6b-581e-a210-08771e09ea06",
    sessionKey: "kasama-h23-2-rinji",
    billLabel: "議案第2号　平成２２年度笠間市一般会計補正予算（第５号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第2回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "44078896-dd6b-581e-a210-08771e09ea06",
    sessionKey: "kasama-h23-2-rinji",
    billLabel: "議案第2号　平成２２年度笠間市一般会計補正予算（第５号）",
    committee: "産業経済委員会",
    source:
      "平成23年第2回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "44078896-dd6b-581e-a210-08771e09ea06",
    sessionKey: "kasama-h23-2-rinji",
    billLabel: "議案第2号　平成２２年度笠間市一般会計補正予算（第５号）",
    committee: "土木建設委員会",
    source:
      "平成23年第2回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ed14cec4-e25d-54ca-9ee6-14053bf4a412",
    sessionKey: "kasama-h23-2-rinji",
    billLabel: "請願第23-1号　ＴＰＰ交渉参加反対に関する緊急請願",
    committee: "産業経済委員会",
    source: "平成23年第2回臨時会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "598ee8a7-bde7-5767-b292-0ef72726aec8",
    sessionKey: "kasama-h23-1-teirei",
    billLabel:
      "議案第9号　笠間市公の施設の広域利用に関する協定の実施のための特例条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d632aea0-a894-5254-b3cc-cba6c6ea6584",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第10号　笠間市税条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "11e189fc-d29a-5772-9738-c03c65c337f6",
    sessionKey: "kasama-h23-1-teirei",
    billLabel:
      "議案第18号　笠間市消防団員の任免、定員、服務等に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "78ce748f-c478-572e-a22b-cb6a2180bcc8",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第19号　笠間市まちづくり振興基金条例について",
    committee: "総務委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "161e6aa7-5a6d-5890-b063-e53c051f88b9",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第20号　公の施設の広域利用に関する協議について",
    committee: "総務委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8382575f-6ee4-5c28-9044-f62c9c71a86a",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第11号　笠間市手数料条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "15ce919e-b3de-5688-9c66-6b463af97ef9",
    sessionKey: "kasama-h23-1-teirei",
    billLabel:
      "議案第12号　笠間市放課後児童クラブの運営に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6c861139-5c6f-5a41-8cc6-e04f5ae55bed",
    sessionKey: "kasama-h23-1-teirei",
    billLabel:
      "議案第13号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bda45176-b6d0-5d8c-8795-37c1b321bf2f",
    sessionKey: "kasama-h23-1-teirei",
    billLabel:
      "議案第16号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d071324f-291e-5228-8495-856e46d7dfd9",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第17号　笠間市スポーツ振興基金条例を廃止する条例について",
    committee: "文教厚生委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "330c4993-2194-5111-a22d-4f5f07cbb57b",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "請願第23-2号　保育制度改革に関する意見書提出を求める請願書",
    committee: "文教厚生委員会",
    source: "平成23年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "8878db5f-dba0-5c54-b3a8-de97e2b33e38",
    sessionKey: "kasama-h23-1-teirei",
    billLabel:
      "請願第23-4号　子宮けいがん、ヒブ、小児用肺炎球菌の３ワクチンの定期接種化を求める請願書",
    committee: "文教厚生委員会",
    source: "平成23年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "7b83de06-3ea2-57e8-b8e2-0759ccd9f3f3",
    sessionKey: "kasama-h23-1-teirei",
    billLabel:
      "議案第14号　笠間市野外ステージの設置及び管理に関する条例の一部を改正する条例について",
    committee: "産業経済委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7971d25e-5b98-5b87-8bad-0596517bc862",
    sessionKey: "kasama-h23-1-teirei",
    billLabel:
      "議案第15号　あたごフォレストハウスの設置及び管理に関する条例の一部を改正する条例について",
    committee: "産業経済委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1afa00af-aec0-5391-b52e-aef457b5c8de",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "請願第23-5号　若者の雇用対策の更なる充実を求める請願書",
    committee: "産業経済委員会",
    source: "平成23年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "537c40b3-7d49-5ca2-8c60-7d85bb256924",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "請願第23-6号　コメの戸別所得補償制度の見直しを求める請願書",
    committee: "産業経済委員会",
    source: "平成23年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "3fd67d55-987d-52d6-8907-7697e41bc459",
    sessionKey: "kasama-h23-1-teirei",
    billLabel:
      "議案第21号　汚泥焼却炉施設等の建設及び維持管理に関する事務の委託に関する規約の変更について",
    committee: "土木建設委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "80297b6c-6daf-565d-85a2-28d7cbb024df",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "請願第23-3号　請願書「八ッ場ダム等水源開発の検証検討について」",
    committee: "土木建設委員会",
    source: "平成23年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "730b081b-bde6-5c49-88a3-2ebe9ef44d52",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第34号　平成２３年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f00f152b-ba47-5c39-8b02-aa6ea55ccf28",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第35号　平成２３年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3e529e57-3b74-5466-b012-53efa0abdc21",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第36号　平成２３年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "69646e2e-9337-51f0-807a-4c3ebb6d0f45",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第37号　平成２３年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "007eb719-1cc8-5e33-8411-08ef8c325469",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第38号　平成２３年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cc84ff15-437c-5601-8b59-5b626c9cc9a4",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第39号　平成２３年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b3ec06df-5029-5f86-be97-e803afb86632",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第40号　平成２３年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d6d9e797-22bd-5d1f-ab06-cfb62bf968e3",
    sessionKey: "kasama-h23-1-teirei",
    billLabel:
      "議案第41号　平成２３年度笠間市岩間駅東土地区画整理事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e2711579-d117-5bcd-afcd-ee37a9f8cbcc",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第42号　平成２３年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "23f79724-1105-5407-8895-fe891e43919d",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第43号　平成２３年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5132985b-be5e-5fae-a3c8-f273a7bc42b7",
    sessionKey: "kasama-h23-1-teirei",
    billLabel: "議案第44号　平成２３年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成23年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9320619e-b599-5782-834c-c49ebceeca1d",
    sessionKey: "kasama-h23-2-teirei",
    billLabel: "議案第53号　平成２３年度笠間市一般会計補正予算（第３号）",
    committee: "総務委員会",
    source:
      "平成23年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5e2bafc8-bf0b-5e54-be74-d48d2e0f51d7",
    sessionKey: "kasama-h23-2-teirei",
    billLabel:
      "請願第23-7号　家族従業者の人権保障のため「所得税法第５６条の廃止をもとめる意見書」採択についての請願書",
    committee: "総務委員会",
    source: "平成23年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "9320619e-b599-5782-834c-c49ebceeca1d",
    sessionKey: "kasama-h23-2-teirei",
    billLabel: "議案第53号　平成２３年度笠間市一般会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e54e5f04-6713-5586-b6ef-91cfd33e3d76",
    sessionKey: "kasama-h23-2-teirei",
    billLabel:
      "陳情第23-1号　大幅増員と夜勤改善で安全、安心の医療・介護を求める陳情書",
    committee: "文教厚生委員会",
    source: "平成23年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "9320619e-b599-5782-834c-c49ebceeca1d",
    sessionKey: "kasama-h23-2-teirei",
    billLabel: "議案第53号　平成２３年度笠間市一般会計補正予算（第３号）",
    committee: "産業経済委員会",
    source:
      "平成23年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f326c150-c95e-526f-838c-1f6c0bff89a4",
    sessionKey: "kasama-h23-2-teirei",
    billLabel: "議案第52号　市道路線の廃止及び認定について",
    committee: "土木建設委員会",
    source:
      "平成23年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9320619e-b599-5782-834c-c49ebceeca1d",
    sessionKey: "kasama-h23-2-teirei",
    billLabel: "議案第53号　平成２３年度笠間市一般会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成23年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "39156a73-7747-5bd7-9d8c-501a1a170b42",
    sessionKey: "kasama-h23-2-teirei",
    billLabel:
      "議案第54号　平成２３年度笠間市公共下水道事業特別会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成23年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "96e82883-8a3a-5596-812f-8f45c6282d15",
    sessionKey: "kasama-h23-2-teirei",
    billLabel:
      "議案第55号　平成２３年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成23年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2a3a536e-62b5-59e8-aa9e-e291580f5062",
    sessionKey: "kasama-h23-2-teirei",
    billLabel: "議案第56号　平成２３年度笠間市水道事業会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成23年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bf299355-9423-5cfb-a688-98a66315cabd",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "議案第58号　笠間市税条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0253ed69-fffb-5405-860f-4519deddac6f",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "議案第61号　笠間市東日本大震災支援金に関する基金条例について",
    committee: "総務委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ffe99751-8552-5260-861b-70b73c100b19",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "議案第63号　平成２３年度笠間市一般会計補正予算（第５号）",
    committee: "総務委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0fdec3df-0919-50f8-bfd8-eb9186ea5351",
    sessionKey: "kasama-h23-3-teirei",
    billLabel:
      "議案第59号　笠間市無料自転車駐車場の設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "494dd4d7-6940-5e8e-bb4f-63c29efb39d0",
    sessionKey: "kasama-h23-3-teirei",
    billLabel:
      "議案第60号　笠間市災害弔慰金の支給等に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "79f6e9a4-528e-5ac8-b105-6391a064ad4a",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "議案第62号　笠間市児童館の設置及び管理に関する条例について",
    committee: "文教厚生委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ffe99751-8552-5260-861b-70b73c100b19",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "議案第63号　平成２３年度笠間市一般会計補正予算（第５号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f76c12ea-5448-518f-8aa6-24e6de66f4c5",
    sessionKey: "kasama-h23-3-teirei",
    billLabel:
      "議案第64号　平成２３年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8f6ecf5f-2a73-562e-92e2-007bc9c9ddb3",
    sessionKey: "kasama-h23-3-teirei",
    billLabel:
      "議案第66号　平成２３年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fdb16004-4df9-52d7-b36c-5652fb4ab68d",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "議案第70号　平成２３年度笠間市立病院事業会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8c794470-8593-5d40-b730-fc922fc6f3b3",
    sessionKey: "kasama-h23-3-teirei",
    billLabel:
      "議案第65号　平成２３年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c4fd67a6-4bf8-58b8-b626-e55292f8572e",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "請願第23-8号　教育予算の拡充を求める請願",
    committee: "文教厚生委員会",
    source: "平成23年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "efb014a8-276c-583d-9068-c028081a3a55",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "請願第23-9号　早期の学校耐震化及び教育復興を求める請願",
    committee: "文教厚生委員会",
    source: "平成23年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "ffe99751-8552-5260-861b-70b73c100b19",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "議案第63号　平成２３年度笠間市一般会計補正予算（第５号）",
    committee: "産業経済委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc7acfcd-508d-5437-9b56-ef2bfe7f543b",
    sessionKey: "kasama-h23-3-teirei",
    billLabel:
      "請願第23-10号　原子力発電からの撤退と自然エネルギー政策への転換を求める請願書",
    committee: "産業経済委員会",
    source: "平成23年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "ffe99751-8552-5260-861b-70b73c100b19",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "議案第63号　平成２３年度笠間市一般会計補正予算（第５号）",
    committee: "土木建設委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "109743d1-7420-5c4f-9852-67615a755e74",
    sessionKey: "kasama-h23-3-teirei",
    billLabel:
      "議案第67号　平成２３年度笠間市公共下水道事業特別会計補正予算（第５号）",
    committee: "土木建設委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dafa13fe-2722-5248-8f93-1d54b7463967",
    sessionKey: "kasama-h23-3-teirei",
    billLabel:
      "議案第68号　平成２３年度笠間市農業集落排水事業特別会計補正予算（第４号）",
    committee: "土木建設委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b39b9f12-23fe-509d-bd5e-d8edd69cdec6",
    sessionKey: "kasama-h23-3-teirei",
    billLabel:
      "議案第69号　平成２３年度笠間市岩間駅東土地区画整理事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "eb322b92-8fc0-569f-a83c-a7fe3e272517",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "議案第71号　平成２３年度笠間市水道事業会計補正予算（第４号）",
    committee: "土木建設委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "45cc32a8-5c93-5620-a9dd-2cce69c7a7f8",
    sessionKey: "kasama-h23-3-teirei",
    billLabel:
      "認定第1号　平成２２年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "42be4584-46a2-56c2-a9ca-c548e35b6e23",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "認定第2号　平成２２年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4fb66516-3533-5ef2-be9e-0bf9fbff24a2",
    sessionKey: "kasama-h23-3-teirei",
    billLabel:
      "認定第3号　平成２２年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b8e04317-6531-59d7-b5a8-bec0fccfc31f",
    sessionKey: "kasama-h23-3-teirei",
    billLabel: "認定第4号　平成２２年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成23年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a0f14068-8e2c-55de-b378-39a39480624d",
    sessionKey: "kasama-h23-4-teirei",
    billLabel: "議案第79号　平成２３年度笠間市一般会計補正予算（第７号）",
    committee: "総務委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bb2453ef-4e6f-55c1-a032-e381094d5eae",
    sessionKey: "kasama-h23-4-teirei",
    billLabel: "議案第74号　笠間市暴力団排除条例について",
    committee: "文教厚生委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "04090589-4c43-53a3-b325-9d44a24d81c3",
    sessionKey: "kasama-h23-4-teirei",
    billLabel: "議案第75号　指定管理者の指定について（笠間市児童館）",
    committee: "文教厚生委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a0f14068-8e2c-55de-b378-39a39480624d",
    sessionKey: "kasama-h23-4-teirei",
    billLabel: "議案第79号　平成２３年度笠間市一般会計補正予算（第７号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5fb3645d-b495-5337-b161-4e01ea7c16db",
    sessionKey: "kasama-h23-4-teirei",
    billLabel:
      "議案第80号　平成２３年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "da6dfa49-778a-56a3-b12b-e47993826f67",
    sessionKey: "kasama-h23-4-teirei",
    billLabel:
      "議案第81号　平成２３年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b081a68d-bf2f-5822-8b9c-dcff54a4d07a",
    sessionKey: "kasama-h23-4-teirei",
    billLabel:
      "議案第82号　平成２３年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9e479dd5-8485-58c2-8309-08f637dd75b0",
    sessionKey: "kasama-h23-4-teirei",
    billLabel: "議案第85号　平成２３年度笠間市立病院事業会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6b6e875f-132c-5cfb-aa6f-771df9f63e8c",
    sessionKey: "kasama-h23-4-teirei",
    billLabel:
      "請願第23-11号　「容器包装リサイクル法を改正し、発生抑制と再使用を促進するための法律の制定を求める意見書」の採択を求める請願",
    committee: "文教厚生委員会",
    source: "平成23年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "17ba23fc-3e57-52ec-913d-a9bd88b3e7d1",
    sessionKey: "kasama-h23-4-teirei",
    billLabel:
      "議案第76号　指定管理者の指定について（あたご天狗の森スカイロッジ）",
    committee: "産業経済委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a25fcc9a-0f10-5472-832a-f1227368b524",
    sessionKey: "kasama-h23-4-teirei",
    billLabel: "議案第77号　指定管理者の指定について（あたごフォレストハウス）",
    committee: "産業経済委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "579d34dc-a160-5d46-ab66-32931585fb88",
    sessionKey: "kasama-h23-4-teirei",
    billLabel:
      "議案第78号　指定管理者の指定について（あたご天狗の森野外ステージ・フレンドリーパーク野外ステージ）",
    committee: "産業経済委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a0f14068-8e2c-55de-b378-39a39480624d",
    sessionKey: "kasama-h23-4-teirei",
    billLabel: "議案第79号　平成２３年度笠間市一般会計補正予算（第７号）",
    committee: "産業経済委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a0f14068-8e2c-55de-b378-39a39480624d",
    sessionKey: "kasama-h23-4-teirei",
    billLabel: "議案第79号　平成２３年度笠間市一般会計補正予算（第７号）",
    committee: "土木建設委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "425f7031-580d-59f5-96e7-48893f378d0f",
    sessionKey: "kasama-h23-4-teirei",
    billLabel:
      "議案第83号　平成２３年度笠間市公共下水道事業特別会計補正予算（第６号）",
    committee: "土木建設委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "871993e3-f670-5bae-8432-e0ce58f47726",
    sessionKey: "kasama-h23-4-teirei",
    billLabel:
      "議案第84号　平成２３年度笠間市農業集落排水事業特別会計補正予算（第５号）",
    committee: "土木建設委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "194ef101-38fb-5542-8b87-11133fe126f6",
    sessionKey: "kasama-h23-4-teirei",
    billLabel: "議案第86号　平成２３年度笠間市水道事業会計補正予算（第５号）",
    committee: "土木建設委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "21a8fb5a-facf-519e-a972-47aec8ded233",
    sessionKey: "kasama-h23-4-teirei",
    billLabel:
      "議案第87号　平成２３年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成23年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f8ace438-7776-5853-9123-f8dda4fe20b5",
    sessionKey: "kasama-h24-1-teirei",
    billLabel:
      "議案第3号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "23f21722-cd21-5dee-b969-1e1556fcb7c0",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第4号　笠間市税条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "19ff9bee-20de-54ad-b925-72d62304207c",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第11号　笠間市手数料条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "77d9f05d-2b9a-51fa-8811-0498db28402e",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第12号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "22c49e02-19d1-5fab-b124-a836b9a385af",
    sessionKey: "kasama-h24-1-teirei",
    billLabel:
      "議案第13号　地域の自主性及び自立性を高めるための改革の推進を図るための関係法律の整備に関する法律の施行に伴う関係条例の整備に関する条例について",
    committee: "総務委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2b28a03c-f921-577e-8a8f-9193788ddd7f",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第18号　公の施設の広域利用に関する協議について",
    committee: "総務委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "239238e1-bfcd-53cd-bac9-beac40f5ba29",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "陳情第24-1号　東海第二原発の廃炉を求める陳情",
    committee: "総務委員会",
    source: "平成24年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "94a158f1-b2b2-5da0-be5f-f6b1ee24ddc3",
    sessionKey: "kasama-h24-1-teirei",
    billLabel:
      "議案第5号　笠間市公共施設の暴力団等排除に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6ecb7c25-aa5a-5a92-99ed-b4f5ffe2f2f2",
    sessionKey: "kasama-h24-1-teirei",
    billLabel:
      "議案第6号　笠間市児童館の設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b6299b47-50b3-58dc-9b37-61e34eedb674",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第7号　笠間市介護保険条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3f27c2f7-8f8e-5f30-a19a-01408fe7edb9",
    sessionKey: "kasama-h24-1-teirei",
    billLabel:
      "議案第8号　笠間市老人福祉センターの設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "77dd37f1-f9ba-57ab-85f5-e80fa4c65cf9",
    sessionKey: "kasama-h24-1-teirei",
    billLabel:
      "議案第9号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "df7d1404-98ab-52e2-a570-b363fa6ae26f",
    sessionKey: "kasama-h24-1-teirei",
    billLabel:
      "議案第10号　笠間市資料館の設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9718c5a4-2f15-5419-b368-1ec88bd72391",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第14号　笠間市墓地，埋葬等に関する法律施行条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b11a9047-b0e2-5363-a23a-104aaeeac73d",
    sessionKey: "kasama-h24-1-teirei",
    billLabel:
      "議案第16号　笠間市と茨城県信用保証協会との損失補償契約に基づく回収納付金を受け取る権利の放棄に関する条例について",
    committee: "産業経済委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dbc71330-7fb8-5b40-927b-23ef96746a72",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第20号　大古山地区土地改良事業の施行について",
    committee: "産業経済委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cf00064a-89e9-54db-9d9f-190a809deb04",
    sessionKey: "kasama-h24-1-teirei",
    billLabel:
      "議案第17号　笠間都市計画安居・押辺地区地区計画の区域内における建築物の制限に関する条例について",
    committee: "土木建設委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a7f3e2a2-667f-53d1-a074-04f3a52b1eba",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第32号　平成２４年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c7ad82ed-b179-53a7-9df8-197a699b9d4f",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第33号　平成２４年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "80db1eea-598e-59d6-8c47-e5033e9f1d94",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第34号　平成２４年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e27c883c-730f-5ff6-8395-4c030101c6c7",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第35号　平成２４年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ef62c5b5-57a4-5d12-9b32-7716d7462a10",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第36号　平成２４年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a1e8d319-15ae-5cab-aa96-829eb91d8e1f",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第37号　平成２４年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "722b431d-84fc-577a-ad2c-a9077dba854e",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第38号　平成２４年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cd843b5f-9e76-54e6-8af7-11c23e12f8fb",
    sessionKey: "kasama-h24-1-teirei",
    billLabel:
      "議案第39号　平成２４年度笠間市岩間駅東土地区画整理事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ac4d1cd1-4c5d-5b6f-b8de-52ed881e3656",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第40号　平成２４年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "061f8584-d833-5fd3-829c-0b321a8de81d",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第41号　平成２４年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fa1a4f96-1405-5116-ad0d-89a543b1beee",
    sessionKey: "kasama-h24-1-teirei",
    billLabel: "議案第42号　平成２４年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成24年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bc3d5ada-8c63-5ad8-a51d-82af524f61cd",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "陳情第23-4号　「緊急事態基本法」の早期制定を求める意見書提出を求める陳情書",
    committee: "総務委員会",
    source: "平成24年第1回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "af878e57-d136-5e5d-9741-807d4c71e106",
    sessionKey: "kasama-h24-2-teirei",
    billLabel:
      "議案第48号　笠間市職員の旅費に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "03d1021d-4bc2-5a43-8327-228d99e1daf2",
    sessionKey: "kasama-h24-2-teirei",
    billLabel: "議案第52号　平成２４年度笠間市一般会計補正予算（第３号）",
    committee: "総務委員会",
    source:
      "平成24年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7ba7ff1b-5ef8-5c5d-9eb8-67662093ea18",
    sessionKey: "kasama-h24-2-teirei",
    billLabel: "議案第49号　笠間市手数料条例等の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "03d1021d-4bc2-5a43-8327-228d99e1daf2",
    sessionKey: "kasama-h24-2-teirei",
    billLabel: "議案第52号　平成２４年度笠間市一般会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成24年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "03d1021d-4bc2-5a43-8327-228d99e1daf2",
    sessionKey: "kasama-h24-2-teirei",
    billLabel: "議案第52号　平成２４年度笠間市一般会計補正予算（第３号）",
    committee: "産業経済委員会",
    source:
      "平成24年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "27764fd3-acf1-5653-97cf-7032b7f632fe",
    sessionKey: "kasama-h24-2-teirei",
    billLabel:
      "議案第50号　笠間市友部駅南北自由通路の設置及び管理に関する条例等の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成24年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fefe1cb2-d57a-541a-b120-48195049bbbc",
    sessionKey: "kasama-h24-2-teirei",
    billLabel: "議案第51号　市道路線の廃止及び認定について",
    committee: "土木建設委員会",
    source:
      "平成24年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "03d1021d-4bc2-5a43-8327-228d99e1daf2",
    sessionKey: "kasama-h24-2-teirei",
    billLabel: "議案第52号　平成２４年度笠間市一般会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成24年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e2eb6c4b-4122-5f6a-b0f6-a84358f51744",
    sessionKey: "kasama-h24-2-teirei",
    billLabel:
      "議案第53号　平成２４年度笠間市公共下水道事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成24年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7da6e670-e59f-51e3-97a0-e31622fb4680",
    sessionKey: "kasama-h24-2-teirei",
    billLabel:
      "議案第54号　平成２４年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成24年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6595c5cf-56c4-5409-b7f3-9a9a8d2d154f",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第58号　笠間市職員の給与に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "65c0334c-16d1-5ba6-a92f-83c2dbe189e6",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第59号　笠間市財産の交換，譲与，無償貸付等に関する条例及び笠間市特定用途制限地域における建築物の制限に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b6d6a3f7-5d04-5b23-8b22-9cea73e53936",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第63号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3d0b9a73-c18c-5992-bed1-7d19774e58a0",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第68号　動産購入契約の締結について（高規格救急自動車購入）",
    committee: "総務委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "657ac565-ed61-5744-bc6c-35f2ca12c6a0",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第69号　平成２４年度笠間市一般会計補正予算（第５号）",
    committee: "総務委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "52c1b2d6-4e77-5d6f-a54f-2da62d47c341",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "請願第24-1号　東海第二原子力発電所の再稼動中止を求める意見書採択についての請願書",
    committee: "総務委員会",
    source: "平成24年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "409a451c-a2ee-5983-9d1c-e2b100914b28",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第60号　笠間市地域福祉センターの設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a6f7a5b6-bf7b-5b00-8b45-80f733261d41",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第61号　笠間市障害者福祉センターの設置及び管理に関する条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5edd6823-b215-5517-8116-65628d8a9013",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第64号　笠間市立幼稚園保育料等徴収条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2f8dcb7d-07f3-5696-ab42-db7f4695d4ab",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第65号　茨城県後期高齢者医療広域連合規約の一部変更について",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "142d83ae-629f-50fa-84ab-044c1ec42c86",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第66号　水戸地方広域市町村圏事務組合の解散について",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6da1b123-54c0-592d-a14b-9e0951c5ab11",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第67号　水戸地方広域市町村圏事務組合の解散に伴う財産等の処分について",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "657ac565-ed61-5744-bc6c-35f2ca12c6a0",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第69号　平成２４年度笠間市一般会計補正予算（第５号）",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f531f44e-3507-56f8-893a-93513b2c3b3b",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第70号　平成２４年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9243cf05-3344-5245-8e3c-1c5cb5ea8fe8",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第71号　平成２４年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e7ce6b0d-ee5d-5fee-bdce-37eaa8163792",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第72号　平成２４年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0648c4fc-7652-5b7a-9564-60db33b3430c",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第73号　平成２４年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8adba0b3-2319-5b72-b1a4-0f849bcf0778",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第76号　平成２４年度笠間市立病院事業会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e926a463-caa0-5ec9-a0a7-d188bcf8ad44",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "請願第24-2号　教育予算の拡充を求める請願",
    committee: "文教厚生委員会",
    source: "平成24年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "657ac565-ed61-5744-bc6c-35f2ca12c6a0",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第69号　平成２４年度笠間市一般会計補正予算（第５号）",
    committee: "産業経済委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6f6bd87c-ac13-57c4-8726-46923e2102ba",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第62号　笠間市水道事業給水条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "657ac565-ed61-5744-bc6c-35f2ca12c6a0",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第69号　平成２４年度笠間市一般会計補正予算（第５号）",
    committee: "土木建設委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c6791ae3-f0a0-521c-b0df-f2a29c420ec2",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第74号　平成２４年度笠間市公共下水道事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6332083f-c474-55b5-bdb0-d4527ab69bbd",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第75号　平成２４年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d7914e29-feed-5490-972e-020c36ea24d5",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第77号　平成２４年度笠間市水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a3f80698-b3fb-5de3-b056-f1847e338e89",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "議案第78号　平成２４年度笠間市工業用水道事業補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b35fbaa4-2bd6-53d4-99fb-0281ccfced39",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "議案第79号　工事請負契約の締結について（笠間市民体育館耐震補強及び災害復旧工事）",
    committee: "土木建設委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "08a67d40-f87f-5787-ac4c-b80d45bd5d0d",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "認定第1号　平成２３年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "feda59bc-668b-5f60-add4-5f32a0d3914d",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "認定第2号　平成２３年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f254e517-2fbe-5502-8c5c-367dec756458",
    sessionKey: "kasama-h24-3-teirei",
    billLabel:
      "認定第3号　平成２３年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9b854abb-039b-5674-9027-68ed6fd22de7",
    sessionKey: "kasama-h24-3-teirei",
    billLabel: "認定第4号　平成２３年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成24年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "16b896f3-1075-5289-a609-2a0e5450b4b6",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第81号　笠間市防災会議条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3429d335-23c2-52e4-8da2-b6865f97075d",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第82号　笠間市災害対策本部条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ca54470e-b87f-5b29-922e-ba4b81ce0168",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第83号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "77f16d08-bbb4-5c32-a028-3c4819fa9bdc",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第84号　笠間市税条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fae6be4e-e5fe-5142-a317-2ff345517029",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第85号　笠間市東日本大震災復興交付金基金条例について",
    committee: "総務委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f95e143f-8579-5446-9dbe-0cd2566e30ce",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第101号　平成２４年度笠間市一般会計補正予算（第７号）",
    committee: "総務委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "49cb67f2-df4f-5eeb-b4a9-89f640ce035f",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "陳情第24-8号　家族従業者の人権保障のため「所得税法第５６条の廃止をもとめる意見書」採択についての陳情書",
    committee: "総務委員会",
    source: "平成24年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "206507e6-2129-5578-ab31-3b38536198ed",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第86号　笠間市空き家等の適正管理に関する条例について",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c92e68a3-f902-5258-a68d-b1b5e7b84878",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第92号　指定管理者の指定について（笠間市地域福祉センター）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "33189b5c-004a-5f3e-8629-103afece2ec1",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第93号　指定管理者の指定について（笠間市障害者福祉センターともべ）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "873088a2-26fa-5dce-84f7-7e33f188f483",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第94号　指定管理者の指定について（笠間市障害者福祉センターいわま）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cd92cd01-d1d3-5463-9220-e9fd85c0ae48",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第95号　指定管理者の指定について（笠間市福祉センター「いわま」）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "82df1c2b-fc5b-5e57-8ba7-d5ef6d404624",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第96号　指定管理者の指定について（笠間市総合公園，石井街区公園）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "62e12781-c22f-56ab-a86f-f5bf8fafb99a",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第97号　指定管理者の指定について（笠間市民体育館）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "925394ee-e266-5774-af4d-386808f11d8a",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第98号　指定管理者の指定について（笠間市笠間武道館）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1b785687-ff59-510a-8054-4528b18ca346",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第99号　指定管理者の指定について（笠間市岩間海洋センター）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "17b5fcd4-adb7-5b59-a0fd-d77b8806e3c7",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第100号　指定管理者の指定について（笠間市岩間総合運動公園）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f95e143f-8579-5446-9dbe-0cd2566e30ce",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第101号　平成２４年度笠間市一般会計補正予算（第７号）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1bd47622-7c54-553b-9991-62cd15f10bcc",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第102号　平成２４年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "46f3ebab-9d17-5b58-9d38-d687856dc1ce",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第103号　平成２４年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dc29c939-b066-5d5c-9815-df1dd8b0df31",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第107号　平成２４年度笠間市立病院事業会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "918851fc-504f-5beb-bc98-4b0fe8d04226",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第109号　動産購入契約の締結について（笠間学校給食センター配食用器具類購入）",
    committee: "文教厚生委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f95e143f-8579-5446-9dbe-0cd2566e30ce",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第101号　平成２４年度笠間市一般会計補正予算（第７号）",
    committee: "産業経済委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8fcfb086-9bd1-5ddc-bebe-568b5f0cae9c",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第87号　笠間市都市公園条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "660b2b05-f110-52d0-aa77-440e34fec601",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第88号　笠間市移動等円滑化のために必要な特定公園施設の設置に関する基準を定める条例について",
    committee: "土木建設委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0025a5e0-dffa-580e-b47d-d7c3e61e4b6f",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第89号　笠間市営住宅等整備の基準に関する条例について",
    committee: "土木建設委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c7d97c0b-398f-50e0-92e8-33343fa6988e",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第90号　笠間市営住宅管理条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "673f64d1-8837-51f8-95fd-a3d1450e12ca",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第91号　笠間市布設工事監督者の配置基準及び資格基準並びに水道技術管理者の資格基準に関する条例について",
    committee: "土木建設委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f95e143f-8579-5446-9dbe-0cd2566e30ce",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第101号　平成２４年度笠間市一般会計補正予算（第７号）",
    committee: "土木建設委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ef74a664-af97-5282-8ed1-3a635f50ae93",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第104号　平成２４年度笠間市公共下水道事業特別会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a171fdc5-70de-5e2f-a9c5-59c496d1ec98",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第105号　平成２４年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3e49c5f7-ec79-5d1d-b4ca-cf3448e91016",
    sessionKey: "kasama-h24-4-teirei",
    billLabel:
      "議案第106号　平成２４年度笠間市岩間駅東土地区画整理事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "78454663-e842-5660-9bea-aea606ea24ae",
    sessionKey: "kasama-h24-4-teirei",
    billLabel: "議案第108号　平成２４年度笠間市水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成24年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3ccf434c-6bd9-5537-8754-bd67ee9769d1",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "陳情第24-6号　介護職員処遇改善加算の継続・拡充を求める陳情書",
    committee: "文教厚生委員会",
    source: "平成24年第4回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "2b813cc8-a9a6-53c7-8f7e-60a3c7365f2e",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "陳情第24-7号　安全・安心の医療・介護実現のための夜勤改善・大幅増員を求める陳情書",
    committee: "文教厚生委員会",
    source: "平成24年第4回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "f04ab2ae-1c34-531b-9538-b38a0262ff05",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第30号　平成２４年度笠間市一般会計補正予算（第８号）",
    committee: "総務委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "da37a0a0-ea52-5748-ae37-6c97bc2af6ec",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第9号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "51ea53c1-3ac0-5681-8160-a9bc9a02c6a0",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第10号　笠間市公の施設の広域利用に関する協定の実施のための特例条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d4ab11bf-fbb5-5ad3-a2ad-c3407bb1e049",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第11号　笠間市情報公開条例等の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "01de4fdf-4ee2-52eb-9a6f-ef126b7d6344",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第28号　公の施設の広域利用に関する協議について",
    committee: "総務委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2250689d-04dc-5db7-a0dc-074b813eae0f",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第29号　茨城消防救急無線・指令センター運営協議会の設置について",
    committee: "総務委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f04ab2ae-1c34-531b-9538-b38a0262ff05",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第30号　平成２４年度笠間市一般会計補正予算（第８号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "adf4e22b-3e1f-52ef-b4f9-40c442cba8e2",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第31号　平成２４年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "952ccf06-8d8b-50d6-873e-67aafaa8c0d7",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第32号　平成２４年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3bb3f501-d30c-5bfb-9b83-367fb2382c6a",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第33号　平成２４年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "54a9dbb3-ccaf-528e-a1d8-22d8580df996",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第37号　平成２４年度笠間市立病院事業会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6a30b09b-642c-5251-88b7-24e9bf784a1e",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第12号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c8693cb8-0b5c-52a1-acbb-fb04a5755151",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第13号　笠間市新型インフルエンザ等対策本部条例について",
    committee: "文教厚生委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2aa41296-9e79-5fa7-ba20-04685129d3cf",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第14号　笠間市災害弔慰金の支給等に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0dc606bc-03fd-5db7-a364-3d2266561c11",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第15号　笠間市障害者介護給付費等の支給に関する審査会条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "99f31588-e145-50d3-8086-9b9262bac6c5",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第19号　笠間市指定地域密着型サービスの事業の人員，設備及び運営に関する基準を定める条例について",
    committee: "文教厚生委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d4b7f6de-22da-5eb9-8375-dcf7a6b3235f",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第20号　笠間市指定地域密着型介護予防サービスの事業の人員，設備及び運営並びに指定地域密着型介護予防サービスに係る介護予防のための効果的な支援の方法に関する基準を定める条例について",
    committee: "文教厚生委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f04ab2ae-1c34-531b-9538-b38a0262ff05",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第30号　平成２４年度笠間市一般会計補正予算（第８号）",
    committee: "産業経済委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2dfff9ae-4088-5178-a392-dea499627838",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第16号　笠間市道路占用料徴収条例及び笠間市法定外公共物管理条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8cf4c74c-b2dc-5436-b3bb-d2994ed98c2f",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第17号　笠間芸術の森公園有料公園施設管理条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ac16443a-adc9-502b-818c-379937510145",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第18号　笠間の家設置及び管理に関する条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3d21aeac-4ef0-557c-bd15-7c08eb26a74a",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第21号　笠間市道路の構造の技術的基準を定める条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1fefc19b-b08e-58db-9781-9ac53f889188",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第22号　笠間市道に係る移動等円滑化のために必要な道路の構造の基準を定める条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "702d6b40-cc45-5d9e-be94-f1ed1ba6d0b9",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第23号　準用河川における河川管理施設等の構造の技術的基準を定める条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e13912c6-f676-5dcf-9d3f-0346c5b85441",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第24号　笠間市道に設置する道路標識の寸法等に関する条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d8b0b651-a4fc-59ea-9d90-1dfa2e684667",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第25号　笠間市公共下水道条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c0e74740-b41e-5db8-9381-49b339b5097b",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第26号　笠間市都市下水路管理条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5566a246-60ff-5af5-ac02-5e1f07cd99e2",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第27号　工事委託契約の変更について（常磐線岩間駅橋上化及び自由通路新設工事）",
    committee: "土木建設委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "977af7d9-1011-583e-8cf7-8acabc4ba341",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第50号　工事請負契約の変更について（友部北部Ⅰ期地区処理施設工事）",
    committee: "土木建設委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2c2ee033-2e56-546e-abfb-d4b1b6634d23",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第39号　平成２５年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1818b62a-225a-5ad3-aa55-e06d1a9bb5ab",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第40号　平成２５年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cc4cf610-5cf5-5656-bea4-e2f689464ffe",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第41号　平成２５年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b47f5a3a-7132-5d31-9613-63beb6b12e12",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第42号　平成２５年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "612eff93-c2f7-575a-a241-fb5ac496c8da",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第43号　平成２５年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3bbd968f-29fa-5c93-a045-8f18360aed0a",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第44号　平成２５年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4dd447b1-16c3-587c-9d3f-9043afccb8ca",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第45号　平成２５年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b50b6ddd-bff2-5d39-b0db-3d450bc71697",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第46号　平成２５年度笠間市岩間駅東土地区画整理事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "05baac37-514c-5eaf-aed0-ec5b7a360ff3",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第47号　平成２５年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "54ffefdd-889e-5264-b87e-0fe36107d8d9",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第48号　平成２５年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ab367e7c-1f62-5d1f-b65c-f9231233fad4",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第49号　平成２５年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成25年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f04ab2ae-1c34-531b-9538-b38a0262ff05",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第30号　平成２４年度笠間市一般会計補正予算（第８号）",
    committee: "土木建設委員会",
    source: "平成25年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "3663e810-bbc3-51be-b115-6aeef724926a",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第34号　平成２４年度笠間市公共下水道事業特別会計補正予算（第４号）",
    committee: "土木建設委員会",
    source: "平成25年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "654ffa48-cd9e-5699-8ae4-6d2d6cf0e02e",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第35号　平成２４年度笠間市農業集落排水事業特別会計補正予算（第４号）",
    committee: "土木建設委員会",
    source: "平成25年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "cd22168e-9a56-507b-927e-918714d6eb3b",
    sessionKey: "kasama-h25-1-teirei",
    billLabel:
      "議案第36号　平成２４年度笠間市岩間駅東土地区画整理事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source: "平成25年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "2007c550-e80d-592b-bdb3-18d9caa72f0f",
    sessionKey: "kasama-h25-1-teirei",
    billLabel: "議案第38号　平成２４年度笠間市水道事業会計補正予算（第３号）",
    committee: "土木建設委員会",
    source: "平成25年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "e2a6a88b-c330-5b7f-ad2d-24aa1d59b8f8",
    sessionKey: "kasama-h25-2-teirei",
    billLabel:
      "議案第55号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成25年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "973c4a5e-4e9c-5cf5-9a92-84a503875f9f",
    sessionKey: "kasama-h25-2-teirei",
    billLabel: "議案第59号　平成２５年度笠間市一般会計補正予算（第１号）",
    committee: "総務委員会",
    source:
      "平成25年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e45631f4-11e0-548a-8c72-6ab3501dac6a",
    sessionKey: "kasama-h25-2-teirei",
    billLabel:
      "議案第56号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成25年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "973c4a5e-4e9c-5cf5-9a92-84a503875f9f",
    sessionKey: "kasama-h25-2-teirei",
    billLabel: "議案第59号　平成２５年度笠間市一般会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4a63776d-7282-581a-acc5-21f846183afe",
    sessionKey: "kasama-h25-2-teirei",
    billLabel:
      "議案第57号　笠間市と茨城県信用保証協会との損失補償契約に基づく回収納付金を受け取る権利の放棄に関する条例の一部を改正する条例について",
    committee: "産業経済委員会",
    source:
      "平成25年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "973c4a5e-4e9c-5cf5-9a92-84a503875f9f",
    sessionKey: "kasama-h25-2-teirei",
    billLabel: "議案第59号　平成２５年度笠間市一般会計補正予算（第１号）",
    committee: "産業経済委員会",
    source:
      "平成25年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "82e5fee6-3e93-51d2-9704-895a30e26577",
    sessionKey: "kasama-h25-2-teirei",
    billLabel: "議案第58号　市道路線の廃止及び認定について",
    committee: "土木建設委員会",
    source:
      "平成25年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "973c4a5e-4e9c-5cf5-9a92-84a503875f9f",
    sessionKey: "kasama-h25-2-teirei",
    billLabel: "議案第59号　平成２５年度笠間市一般会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成25年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "692b2aae-4f17-52b4-b015-ed169348a4f2",
    sessionKey: "kasama-h25-2-rinji",
    billLabel: "議案第61号　動産購入契約の締結について（消防ポンプ自動車購入）",
    committee: "総務委員会",
    source: "平成25年第2回臨時会 第1日（8月1日）総務委員長報告",
  },
  {
    billId: "32ae1999-8606-5cd3-bcd6-572f723e6cdf",
    sessionKey: "kasama-h25-2-rinji",
    billLabel: "議案第62号　平成２５年度笠間市一般会計補正予算（第２号）",
    committee: "総務委員会",
    source: "平成25年第2回臨時会 第1日（8月1日）総務委員長報告",
  },
  {
    billId: "32ae1999-8606-5cd3-bcd6-572f723e6cdf",
    sessionKey: "kasama-h25-2-rinji",
    billLabel: "議案第62号　平成２５年度笠間市一般会計補正予算（第２号）",
    committee: "産業経済委員会",
    source: "平成25年第2回臨時会 第1日（8月1日）産業経済委員長報告",
  },
  {
    billId: "4bb8da30-ab0f-51ac-af23-a3dad21631f8",
    sessionKey: "kasama-h25-2-rinji",
    billLabel: "議案第60号　工事請負契約の締結について（笠間支所改修工事）",
    committee: "土木建設委員会",
    source: "平成25年第2回臨時会 第1日（8月1日）土木建設委員長報告",
  },
  {
    billId: "c59625cb-f99d-55d5-b251-411b5604e994",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "認定第2号　平成２４年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3895cf68-e9f5-500e-8609-e47d7e866b4b",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "認定第3号　平成２４年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5371183e-357f-5774-af0e-5460bb4052cb",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "認定第4号　平成２４年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ec73a056-042d-5960-bed8-c8c1674ffcaa",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "認定第5号　平成２４年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2ec11162-523b-5de8-8bee-47c79f1577ac",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第63号　笠間市特別職の職員等の給与の臨時特例に関する条例について",
    committee: "総務委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "138dc01f-b7e8-5214-bc35-c826d2e3e010",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第64号　笠間市一般職の職員の給与の臨時特例に関する条例について",
    committee: "総務委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bb300c6e-ded1-58f7-a7ed-968031f022e5",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第65号　笠間市職員の給与に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5b69574b-7e8b-59ba-8005-ec93c4932bad",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "議案第70号　平成２５年度笠間市一般会計補正予算（第３号）",
    committee: "総務委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d3ceca7f-d25a-5559-a5bf-105971443d01",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "陳情第25-5号　地方税財源の充実確保を求める意見書の提出について",
    committee: "総務委員会",
    source: "平成25年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "5d588602-f2c1-58e6-8bd3-a4da9bd2bda2",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "議案第69号　笠間市子ども・子育て会議条例について",
    committee: "文教厚生委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5b69574b-7e8b-59ba-8005-ec93c4932bad",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "議案第70号　平成２５年度笠間市一般会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1401fac5-7497-5acc-9171-f9a8abbf02d9",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第71号　平成２５年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "99e64130-8806-5a80-8b17-0769bfc69d46",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第72号　平成２５年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6c308d54-bc33-589b-b39c-3a8f711d8245",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第73号　平成２５年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "be581d3a-1fa5-570f-aff3-37e43d9f1889",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第74号　平成２５年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0bd86bb7-40b8-5392-9b94-3f82af09329b",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "議案第78号　平成２５年度笠間市立病院事業会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "48f92d57-3357-5623-ab6f-ae9547a8986a",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "請願第25-1号　教育予算の拡充を求める請願",
    committee: "文教厚生委員会",
    source: "平成25年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "ac589309-759f-56c2-861b-f941b6bcc27d",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第66号　笠間市農政推進協議会設置条例の一部を改正する条例について",
    committee: "産業経済委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5b69574b-7e8b-59ba-8005-ec93c4932bad",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "議案第70号　平成２５年度笠間市一般会計補正予算（第３号）",
    committee: "産業経済委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9746b2b3-eb23-581d-95ad-8fd79f8f0cd2",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "議案第67号　笠間市営住宅管理条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3af0d50e-fdd7-5079-9a5f-143f097a42b1",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第68号　笠間市農業集落排水処理施設の設置及び管理に関する条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5b69574b-7e8b-59ba-8005-ec93c4932bad",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "議案第70号　平成２５年度笠間市一般会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5139e5cb-9a5e-5bfb-a81e-4a6e3093f99f",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第75号　平成２５年度笠間市公共下水道事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "54e63fa7-a5e7-50b1-a4f3-cb50d8885799",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第76号　平成２５年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d3da4b0f-1657-5983-aff3-c100822f36f6",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第77号　平成２５年度笠間市岩間駅東土地区画整理事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9eb81e2a-f3b0-5158-995e-954842a311c4",
    sessionKey: "kasama-h25-3-teirei",
    billLabel: "議案第79号　平成２５年度笠間市水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "39fe76dd-e7ff-5937-96e3-4c977c604044",
    sessionKey: "kasama-h25-3-teirei",
    billLabel:
      "議案第80号　平成２５年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成25年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e0f43494-07a0-535f-8361-022f51fe22f1",
    sessionKey: "kasama-h25-4-teirei",
    billLabel:
      "陳情第25-2号　市民後見人の育成及び活用を図るために必要な施策の推進についての陳情書",
    committee: "文教厚生委員会",
    source: "平成25年第3回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "947733e6-14f4-5073-a405-d38eacb323ac",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第81号　笠間市税条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c55a4845-3ab1-50b7-84a9-d02895604d0f",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第85号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b89d478f-2df5-5b6e-88b8-87b45d6a1271",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第90号　平成２５年度笠間市一般会計補正予算（第５号）",
    committee: "総務委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "351dfe7d-2b22-5da2-af1f-5124771854a8",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第82号　笠間市手数料条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b0ed94d2-562c-5df9-9f69-53c202558c48",
    sessionKey: "kasama-h25-4-teirei",
    billLabel:
      "議案第88号　指定管理者の指定について（笠間市いこいの家「はなさか」）",
    committee: "文教厚生委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b89d478f-2df5-5b6e-88b8-87b45d6a1271",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第90号　平成２５年度笠間市一般会計補正予算（第５号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "faa57060-8f6c-5fdb-ad2a-386278c81662",
    sessionKey: "kasama-h25-4-teirei",
    billLabel:
      "議案第91号　平成２５年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2788932e-be51-5ace-b315-356a9d64c689",
    sessionKey: "kasama-h25-4-teirei",
    billLabel:
      "議案第92号　平成２５年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3262be1f-dd6c-5320-a7d5-aaecb27edb2d",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第95号　平成２５年度笠間市立病院事業会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "14f361f2-5280-5e5a-87d2-e9888123c5fc",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第86号　笠間市鳥獣被害対策実施隊設置に関する条例について",
    committee: "産業経済委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "eafeb207-fa74-58c6-8e88-4804c77e2763",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第87号　字の区域の変更について",
    committee: "産業経済委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b89d478f-2df5-5b6e-88b8-87b45d6a1271",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第90号　平成２５年度笠間市一般会計補正予算（第５号）",
    committee: "産業経済委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "54740e99-5392-5513-9edd-150bbcb31a6a",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第83号　笠間市営住宅管理条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ced7b382-e4ad-56f4-bb08-b6f9817b519a",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第84号　笠間市公共下水道条例等の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8cd7425d-b8a1-5535-940f-43fdfa443619",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第89号　工事請負契約の変更について（笠間支所改修工事）",
    committee: "土木建設委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b89d478f-2df5-5b6e-88b8-87b45d6a1271",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第90号　平成２５年度笠間市一般会計補正予算（第５号）",
    committee: "土木建設委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "eb0467e2-94af-5ddb-a378-92df8aca5b5e",
    sessionKey: "kasama-h25-4-teirei",
    billLabel:
      "議案第93号　平成２５年度笠間市公共下水道事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e66a8ef4-c9ce-5482-a9de-38bb1800ede1",
    sessionKey: "kasama-h25-4-teirei",
    billLabel:
      "議案第94号　平成２５年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "06f14688-5c61-5b63-938b-86d695a2cfcc",
    sessionKey: "kasama-h25-4-teirei",
    billLabel: "議案第96号　平成２５年度笠間市水道事業会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成25年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d00dd749-95ff-5d0e-b6e3-500fa262ff46",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第18号　平成２５年度笠間市一般会計補正予算（第６号）",
    committee: "総務委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ffb081ad-9804-50c2-97a6-3a9b36687a4b",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第3号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "09a4a104-fe59-5c82-93d1-313ff2c8365d",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第4号　笠間市行政組織条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7b13d21b-5712-5d53-b39e-0f8f9e311a37",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第5号　笠間市手数料条例等の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0909ac31-ba8d-5913-bfc3-26df0a551d8a",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第15号　笠間市消防長及び消防署長の資格を定める条例について",
    committee: "総務委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ab282f00-c151-587a-a773-c55e7c5bbb31",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第16号　公の施設の広域利用に関する協議について",
    committee: "総務委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6e20ce2b-6dcf-541d-b287-ae2ecdbc3390",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第17号　工事請負契約の締結について（茨城消防救急デジタル無線及び高機能消防共同指令センター整備工事）",
    committee: "総務委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d00dd749-95ff-5d0e-b6e3-500fa262ff46",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第18号　平成２５年度笠間市一般会計補正予算（第６号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bbd04f6b-8a3f-56af-8644-75eb17ea6df6",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第19号　平成２５年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "60f041e7-ab91-5979-bdee-52951ee57cab",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第20号　平成２５年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c809a24c-5652-577b-92b6-fa0cda0f0907",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第21号　平成２５年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "18ea93f1-aa29-578b-a3ef-875516483d0c",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第25号　平成２５年度笠間市立病院事業会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a2005519-6915-55ed-ae30-9fc165a91b59",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第6号　笠間市障害者福祉センターの設置及び管理に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "42f8003e-94f3-53cd-bfeb-35a24f49f97b",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第10号　笠間市障害児就学指導委員会条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b95acad3-b261-5ee2-a146-6e430311ab2e",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第11号　笠間市社会教育委員に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "13f214cc-3841-5293-a207-986246617beb",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "請願第26-1号　「容器包装リサイクル法を改正し、発生抑制と再使用を促進するための法律の制定を求める意見書」の採択を求める請願",
    committee: "文教厚生委員会",
    source: "平成26年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "9fccb1ee-edc4-5632-8415-5284fc36216d",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "請願第26-3号　微小粒子物質に関わる総合的な対策の推進を求める請願",
    committee: "文教厚生委員会",
    source: "平成26年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "d00dd749-95ff-5d0e-b6e3-500fa262ff46",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第18号　平成２５年度笠間市一般会計補正予算（第６号）",
    committee: "産業経済委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7ce13674-0bed-5bd9-8958-4b9b7fe38066",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第7号　笠間クラインガルテンの設置及び管理に関する条例の一部を改正する条例について",
    committee: "産業経済委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c0db3c35-35a8-5685-9d1d-7bf56339a29a",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第8号　笠間市立公園の設置及び管理に関する条例の一部を改正する条例について",
    committee: "産業経済委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "974e3fe3-5ec1-5370-b231-6832111450e9",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第13号　石の百年館の設置及び管理に関する条例について",
    committee: "産業経済委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d00dd749-95ff-5d0e-b6e3-500fa262ff46",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第18号　平成２５年度笠間市一般会計補正予算（第６号）",
    committee: "土木建設委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "05f758c4-5325-55b1-930e-255895cbb2e9",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第22号　平成２５年度笠間市公共下水道事業特別会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b02d7ced-716f-5a83-9af7-6243a82918f7",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第23号　平成２５年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "土木建設委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "da4629b4-9113-5d5b-8ed9-fb28d841ab56",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第24号　平成２５年度笠間市岩間駅東土地区画整理事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a0d7bd39-f634-5157-893e-b8a0de621486",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第26号　平成２５年度笠間市水道事業会計補正予算（第４号）",
    committee: "土木建設委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "77a7fda0-6c9a-5d79-800e-ff7654e823d0",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第9号　笠間市駅前広場の設置及び管理に関する条例等の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fcd49ec6-62a8-5f16-91c1-8069454317d4",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第12号　笠間市公共下水道条例等の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fb260018-265b-59ea-8ada-2aed624843f6",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第14号　笠間市工場立地法準則条例について",
    committee: "土木建設委員会",
    source:
      "平成26年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4321021b-a3b5-58dc-8747-7b7688d0b5d7",
    sessionKey: "kasama-h26-2-teirei",
    billLabel:
      "請願第26-4号　要支援者を介護予防給付から切り離すことに反対の請願書",
    committee: "文教厚生委員会",
    source: "平成26年第1回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "b478bc78-a6fb-54e4-b932-999c055da4ee",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第27号　平成２６年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source: "平成26年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "53d7d27d-a37e-5cff-ba9e-3c8d27399147",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第28号　平成２６年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source: "平成26年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "4e749257-2378-5970-962e-531968a08d26",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第29号　平成２６年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source: "平成26年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "0173dc7d-4208-5aa9-af15-045697c32aac",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第30号　平成２６年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source: "平成26年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "e6157581-8c59-5a89-8a89-b0418ab19744",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第31号　平成２６年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成26年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "d04c5252-c43d-5c6b-bdc5-ccdc3a130017",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第32号　平成２６年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成26年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "b5939f01-a2e2-545d-9485-7b1261d04d7f",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第33号　平成２６年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成26年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "bf182e84-36eb-583a-bdb4-7d3a06fd0fce",
    sessionKey: "kasama-h26-1-teirei",
    billLabel:
      "議案第34号　平成２６年度笠間市岩間駅東土地区画整理事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成26年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "55ac43a5-a8b2-59ae-b45c-e6898a47e672",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第35号　平成２６年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source: "平成26年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "b1b4cc80-c185-50e8-bd32-3c89d6dcab68",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第36号　平成２６年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source: "平成26年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "a6367717-5586-5663-bd77-c54e62db322f",
    sessionKey: "kasama-h26-1-teirei",
    billLabel: "議案第37号　平成２６年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source: "平成26年第1回定例会 会議録資料（議案付託区分表）",
  },
  {
    billId: "b31e50fd-d661-50bc-b1a2-6bcac1f67ed2",
    sessionKey: "kasama-h26-2-teirei",
    billLabel:
      "議案第46号　笠間市非常勤消防団員に係る退職報償金の支給に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fb07c850-1a99-5971-9b35-fc87c3cb555e",
    sessionKey: "kasama-h26-2-teirei",
    billLabel:
      "議案第48号　笠間市等公平委員会規約の一部変更に関する協議について",
    committee: "総務委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6e50b1b9-344d-56cf-bfd0-74e6b216bac2",
    sessionKey: "kasama-h26-2-teirei",
    billLabel: "議案第49号　財産処分について",
    committee: "総務委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3f836bb0-4f6e-5f25-8c57-bfec6c1d6e1e",
    sessionKey: "kasama-h26-2-teirei",
    billLabel: "議案第51号　平成２６年度笠間市一般会計補正予算（第１号）",
    committee: "総務委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "871f3513-d8cf-5b57-af0d-f7f1b5c1973a",
    sessionKey: "kasama-h26-2-teirei",
    billLabel:
      "請願第26-6号　特定秘密の保護に関する法律の廃止への意見書提出を求める請願書",
    committee: "総務委員会",
    source: "平成26年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "f1d9bab9-3851-5b20-8b92-5720b699aefa",
    sessionKey: "kasama-h26-2-teirei",
    billLabel:
      "議案第43号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d7fdbd4f-db2c-5c44-ba02-1ab25a6aac34",
    sessionKey: "kasama-h26-2-teirei",
    billLabel:
      "議案第44号　笠間市子ども・子育て会議条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3f836bb0-4f6e-5f25-8c57-bfec6c1d6e1e",
    sessionKey: "kasama-h26-2-teirei",
    billLabel: "議案第51号　平成２６年度笠間市一般会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8173a31f-ccb0-545d-8622-1b82e7c57412",
    sessionKey: "kasama-h26-2-teirei",
    billLabel:
      "議案第52号　平成２６年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "83962e66-568e-5553-add0-43ecae9f2f64",
    sessionKey: "kasama-h26-2-teirei",
    billLabel:
      "議案第53号　平成２６年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5fa2fa86-22fd-56f6-bebb-929bca66fc61",
    sessionKey: "kasama-h26-2-teirei",
    billLabel:
      "議案第45号　笠間市と茨城県信用保証協会との損失補償契約に基づく回収納付金を受け取る権利の放棄に関する条例の一部を改正する条例について",
    committee: "産業経済委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3f836bb0-4f6e-5f25-8c57-bfec6c1d6e1e",
    sessionKey: "kasama-h26-2-teirei",
    billLabel: "議案第51号　平成２６年度笠間市一般会計補正予算（第１号）",
    committee: "産業経済委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "621b1965-5b00-5914-b2f2-79734a979dbb",
    sessionKey: "kasama-h26-2-teirei",
    billLabel: "議案第47号　笠間市市街地活性化基金条例について",
    committee: "土木建設委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2cf399fa-6eb9-599f-b8c2-db9d1cb922f9",
    sessionKey: "kasama-h26-2-teirei",
    billLabel: "議案第50号　市道路線の認定について",
    committee: "土木建設委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3f836bb0-4f6e-5f25-8c57-bfec6c1d6e1e",
    sessionKey: "kasama-h26-2-teirei",
    billLabel: "議案第51号　平成２６年度笠間市一般会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成26年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "96772779-7ab2-56b6-acd5-5116c92c9856",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "陳情第25-1号　安全・安心社会を実現するため公務・公共サービスの体制・機能の充実を求める陳情書",
    committee: "総務委員会",
    source:
      "平成25年第1回定例会 会議録資料（請願陳情文書表）・平成26年第4回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "073d77d4-fcf0-550b-857a-5629ccb66b10",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "請願第26-2号　消費税の軽減税率の制度設計と導入時期の明確化を求める請願",
    committee: "総務委員会",
    source:
      "平成26年第1回定例会 会議録資料（請願陳情文書表）・平成26年第4回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "345f0822-20bc-57ea-9dcf-36ad392ba02e",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "請願第26-5号　「労働者保護ルールの現行制度の維持・改善を求める意見書の採択」に関する請願書",
    committee: "産業経済委員会",
    source: "平成26年第2回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "e2e0dd27-fe23-53df-a6f6-6af4d886ead1",
    sessionKey: "kasama-h26-2-teirei",
    billLabel: "議案第54号　財産処分について",
    committee: "産業経済委員会",
    source: "平成26年第2回定例会 第6日（6月16日）産業経済委員長報告",
  },
  {
    billId: "6c70abde-58f7-5f04-abc7-ea030216099d",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第56号　笠間市税条例等の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cfbb1373-0f58-5dfc-8068-e8781f2faeae",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第57号　笠間市産業活動の活性化及び雇用機会の創出のための固定資産税の特別措置に関する条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4c416cc6-9b60-5fd4-b02f-2205acb8858a",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第61号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8b1751e5-b300-5124-8793-030da1d0aa07",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第67号　茨城消防救急無線・指令センター運営協議会規約の一部変更に関する協議について",
    committee: "総務委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cda0ca47-6682-5372-90f8-aef30365020d",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第69号　動産購入契約の締結について（クライアントパソコン機器調達）",
    committee: "総務委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bff6199a-b024-5104-92ba-125fdf7cfe34",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第70号　動産購入契約の締結について（高規格救急自動車）",
    committee: "総務委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9bfeb9eb-ac09-53f1-ab2b-c86852ab7ba7",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第72号　工事請負契約の締結について（教育委員会庁舎建設工事）",
    committee: "総務委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f6e34737-bc33-560b-a4bb-76de6ac94d3f",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第73号　平成26年度笠間市一般会計補正予算（第２号）",
    committee: "総務委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4d32c0ed-32d8-59a3-b50b-292199d0345f",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第58号　笠間市福祉事務所設置条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b879edc1-b6cd-57ce-992b-c5cc7cbd3b87",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第59号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fbdbf22e-9b31-593e-931f-a4f88caacf06",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第60号　笠間市立学校の設置に関する条例の一部を改正する条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bbc2eae4-8f4f-5ec5-ac45-050254f6fa0a",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第62号　笠間市家庭的保育事業等の設備及び運営に関する基準を定める条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "99155042-5de7-5a75-94de-d333fff9c7b0",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第63号　笠間市特定教育・保育施設及び特定地域型保育事業の運営に関する基準を定める条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8f83f04d-c574-5660-8e61-3793082b7092",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第64号　笠間市放課後児童健全育成事業の設備及び運営に関する基準を定める条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e26e8173-22c9-5110-ac13-d6da9b4e3e7b",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第65号　笠間市教育・保育の実施に関する条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3354c44e-6da3-5687-8680-54c41a85c5eb",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第71号　工事請負契約の変更について（稲田中学校校舎耐震補強及び改修工事）",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f6e34737-bc33-560b-a4bb-76de6ac94d3f",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第73号　平成26年度笠間市一般会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "66aa1687-2ad8-5c34-9990-f6dff8882d14",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第74号　平成26年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c7475006-e396-5736-b759-53fc3e031bef",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第75号　平成26年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "40d07cae-1a98-5954-a319-cb56361234b3",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第76号　平成26年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4fffc4d0-aa55-5e8b-a90d-97590276ab5a",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第77号　平成26年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "32c36527-25ba-5c14-b40a-16b314a57462",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第81号　平成26年度笠間市立病院事業会計補正予算（第１号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f5fe4ba5-38a1-53c7-b404-4cac1316d5e3",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "請願第26-8号　教育予算の拡充を求める請願",
    committee: "文教厚生委員会",
    source: "平成26年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "92a5620d-aa92-56a4-8878-329a851b83ab",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第68号　指定管理者の指定について（笠間クラインガルテン）",
    committee: "産業経済委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f6e34737-bc33-560b-a4bb-76de6ac94d3f",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第73号　平成26年度笠間市一般会計補正予算（第２号）",
    committee: "産業経済委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "17d7fbc4-971b-55ac-a8a6-6b5e8315ee16",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "請願第26-7号　規制改革会議 農業ワーキンググループ「農業改革に関する意見」に関する緊急請願書",
    committee: "産業経済委員会",
    source: "平成26年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "415ca827-d136-5865-bde3-7c1bad7242aa",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第66号　笠間市企業立地促進基金条例について",
    committee: "土木建設委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f6e34737-bc33-560b-a4bb-76de6ac94d3f",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第73号　平成26年度笠間市一般会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fd84f740-0679-55e6-9155-809ce9676127",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第78号　平成26年度笠間市公共下水道事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "522f79f3-6f26-5b7d-a116-3662400b0562",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第79号　平成26年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4794389d-b199-565b-9c40-2846e3a85151",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "議案第80号　平成26年度笠間市岩間駅東土地区画整理事業特別会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cd01695f-862e-528d-861d-70b10ad193d9",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "議案第82号　平成26年度笠間市水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3632586d-f50d-5ed9-8be7-13e58b30c0d0",
    sessionKey: "kasama-h26-3-teirei",
    billLabel:
      "認定第1号　平成25年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "90791108-a4a9-57ee-b6fa-b90047b232e8",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "認定第2号　平成25年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e814a4b5-0420-50ca-b312-9d645d294c2d",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "認定第3号　平成25年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0c9a2f99-1fb6-5212-9bc6-f53726114a3c",
    sessionKey: "kasama-h26-3-teirei",
    billLabel: "認定第4号　平成25年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成26年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a418eca8-a6ff-587a-ac7a-c0211c031417",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "議案第83号　笠間市職員の給与に関する条例等の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0569aae6-cf09-5cae-bdf8-5a0c20cdc5f4",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第84号　笠間市情報公開条例の一部を改正する条例について",
    committee: "総務委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ecda4c91-da1c-556f-a2a0-55d3aeee0402",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第96号　平成２６年度笠間市一般会計補正予算（第４号）",
    committee: "総務委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "10d7b785-7084-54a6-99fb-463cd1c04e30",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第86号　笠間市保育料に関する条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e2f7b2a7-6897-504e-bb2a-d4474f2bbf78",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "議案第87号　笠間市立小中学校スクールバス運行に関する条例について",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8c49228f-5c04-5953-812a-5a7b3f0e4056",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第89号　指定管理者の指定について（笠間駅北口自転車駐車場）",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0a1ae8f6-1225-5e18-92f1-83420f50c34d",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第90号　指定管理者の指定について（笠間駅北口駐車場）",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "288d97e8-d0bd-53fe-b9f7-341e668516d0",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第91号　指定管理者の指定について（稲田駅前自転車駐車場）",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7d9e1695-94a5-5286-af5f-c12d47af8def",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "議案第92号　指定管理者の指定について（稲田駅前駐車場及び福原駅前駐車場）",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6ec19fbb-e2e4-5987-9096-a4f9c44acd37",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第93号　指定管理者の指定について（笠間市児童館）",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ecda4c91-da1c-556f-a2a0-55d3aeee0402",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第96号　平成２６年度笠間市一般会計補正予算（第４号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "40ffbb0b-64d2-507c-bd36-ec68b5f0e2f8",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "議案第97号　平成２６年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "aa4a8f53-c448-576a-ad18-eaed411bc1f7",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "議案第98号　平成２６年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc21b071-cf5e-5fd0-912a-e2f9b621400c",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "議案第99号　平成２６年度笠間市介護サービス事業特別会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f20a3767-1927-505b-ad79-20c4b58cca6a",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "議案第102号　平成２６年度笠間市立病院事業会計補正予算（第２号）",
    committee: "文教厚生委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3eed0a34-6435-5588-b547-4af61f51f171",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第88号　字の区域の変更について",
    committee: "産業経済委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ecda4c91-da1c-556f-a2a0-55d3aeee0402",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第96号　平成２６年度笠間市一般会計補正予算（第４号）",
    committee: "産業経済委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "52bc7b7d-f559-5ac5-9ab4-1e20537177c0",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第85号　笠間市営住宅管理条例の一部を改正する条例について",
    committee: "土木建設委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b2ec2ad7-b77c-5059-a70f-66d5d7627fff",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第94号　指定管理者の指定について（笠間の家）",
    committee: "土木建設委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "30d3da24-f1f6-5b8d-9b58-a6f7fb6cedbf",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第95号　土地の取得について",
    committee: "土木建設委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ecda4c91-da1c-556f-a2a0-55d3aeee0402",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第96号　平成２６年度笠間市一般会計補正予算（第４号）",
    committee: "土木建設委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "23b98805-0dfa-5bdc-8e21-be804ebd0a64",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "議案第100号　平成２６年度笠間市公共下水道事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bc9530b6-b318-5e32-9afa-48a06a63fe24",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "議案第101号　平成２６年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d37c34cf-23eb-5058-9ff8-9161f24a0a93",
    sessionKey: "kasama-h26-4-teirei",
    billLabel: "議案第103号　平成２６年度笠間市水道事業会計補正予算（第２号）",
    committee: "土木建設委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0345faef-3aea-5bb3-810e-05c894f3975e",
    sessionKey: "kasama-h26-4-teirei",
    billLabel:
      "議案第104号　平成２６年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "土木建設委員会",
    source:
      "平成26年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fe54683e-72cd-5b5e-b798-83be11a9be81",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第7号　笠間市職員の給与に関する条例及び笠間市の一般職の任期付職員の採用及び給与の特例に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "befd5466-b7eb-58d2-87ba-e5e51e49ce5b",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第8号　笠間市職員の公益的法人等への職員の派遣等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4a8a2b94-2f77-5760-ac0a-4bb06e6b75f5",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第9号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7753c8f1-18b1-5f96-babc-30e66f0e3f24",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第10号　笠間市の特別職の職員で常勤のものの給与及び旅費に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4017ce02-92ea-50c7-ad5a-0c4e9e6743ba",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第11号　笠間市教育委員会教育長の給与及び勤務時間等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0f5976b4-6fb3-56e7-8ba6-e586bf820247",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第12号　笠間市行政手続条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "31d520e1-8a74-503c-b5ef-bb1af620bfff",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第20号　笠間市教育委員会教育長の勤務時間その他の勤務条件及び職務に専念する義務の特例に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2996cb5a-61da-51bd-ba5e-0687560c98df",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第23号　新市建設計画（第一回変更）について",
    committee: "総務産業委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1ee31736-c907-5a98-9358-5e4b0812339f",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第24号　公の施設の広域利用に関する協議について",
    committee: "総務産業委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5eeb8f26-86c7-5805-8ea4-34cbc47e8d78",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第26号　平成２６年度笠間市一般会計補正予算（第６号）",
    committee: "総務産業委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a4226549-76d7-50f3-aa44-dd0bbcc5f3bf",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "請願第27-2号　高速道路通行料金値下げに関する請願書",
    committee: "総務産業委員会",
    source: "平成27年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "54d3c38a-d59e-51c0-b65e-af7691bdd360",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第13号　笠間市放課後児童クラブの運営に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8a311c44-bee1-58f6-bff2-b87962c014c3",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第14号　笠間市保育所の設置及び管理に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "38d6c86f-51ae-5e7a-8fc4-a8df53e7aaf7",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第15号　笠間市指定地域密着型サービスの事業の人員，設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f5b3dc7f-c20f-5845-8c51-56e07084cea8",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第16号　笠間市指定地域密着型介護予防サービスの事業の人員，設備及び運営並びに指定地域密着型介護予防サービスに係る介護予防のための効果的な支援の方法に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6cf68121-c140-566f-ad97-e67e2e03def4",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第17号　笠間市地域福祉センターの設置及び管理に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0c9a6ae3-c10a-5af8-b012-512fbaba1c0d",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第18号　笠間市介護保険条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1c31c39d-0a0c-59f5-8960-13c30641a20e",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第19号　笠間市立幼稚園保育料等徴収条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2c954237-2ef6-590c-ba05-ff35861e8272",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第21号　笠間市地域包括支援センターの職員等に係る基準を定める条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e172cbdf-7836-5165-af86-e761e74228cc",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第22号　笠間市指定介護予防支援等の事業の人員及び運営並びに指定介護予防支援等に係る介護予防のための効果的な支援の方法に関する基準等を定める条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5eeb8f26-86c7-5805-8ea4-34cbc47e8d78",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第26号　平成２６年度笠間市一般会計補正予算（第６号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "66a87726-9ee4-59c0-b8c5-96d9da8bc46e",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第27号　平成２６年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4dbe4b9a-e606-53fb-b2d5-6bc323861487",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第28号　平成２６年度笠間市後期高齢者医療特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d975121b-aafd-522a-b9eb-130f86f92941",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第29号　平成２６年度笠間市介護保険特別会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9a4679ba-4b97-5667-a27f-ce5b73bfc73b",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第32号　平成２６年度笠間市立病院事業会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a96488ae-0ac0-5a42-8dc2-d330884eb6b6",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "請願第27-1号　手話言語法制定を求める意見書の提出を求める請願",
    committee: "教育福祉委員会",
    source: "平成27年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "771f32a0-b6d8-5a40-921e-9c7659e4356d",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "陳情第27-2号　教科書採択の改善を求める陳情書",
    committee: "教育福祉委員会",
    source: "平成27年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "b3d05ec4-b126-5a7f-9b5e-4fc1df33900c",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第25号　工事請負契約の締結について（浄化センターともべ電気設備改修工事）",
    committee: "建設土木委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5eeb8f26-86c7-5805-8ea4-34cbc47e8d78",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第26号　平成２６年度笠間市一般会計補正予算（第６号）",
    committee: "建設土木委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5b80af42-fc39-567d-b282-fccf281a214d",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第30号　平成２６年度笠間市公共下水道事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7fa72e8c-874f-5ee8-b7d8-48808e9162ae",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第31号　平成２６年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b7b5a9bf-1e44-512d-9b08-68daa81954d6",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第33号　平成２６年度笠間市水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0b884d1e-4888-5921-961d-324398c4ba61",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第34号　平成２７年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d547e047-261e-5a9e-97af-e518503eb5e1",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第35号　平成２７年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "610098fa-dfe0-5e16-bfda-538f7d8d4c02",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第36号　平成２７年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ffb2bcce-9873-5255-9dc1-99d368e95fbf",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第37号　平成２７年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3ea5d266-6785-5f16-a72e-4017ddec3b7e",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第38号　平成２７年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c131d6ad-a833-51ee-ba79-cc3ffdc694ac",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第39号　平成２７年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "752e75ea-cbbf-5ce0-accf-bfa4f9d23f04",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第40号　平成２７年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "18bfc0db-4701-5c43-92a6-eac54dc1ca89",
    sessionKey: "kasama-h27-1-teirei",
    billLabel:
      "議案第41号　平成２７年度笠間市岩間駅東土地区画整理事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "897877f3-845c-5b5f-b2be-04ed208b8175",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第42号　平成２７年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a84856d6-61c9-50ba-9932-2d0395953a17",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第43号　平成２７年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5cfec00c-b6b6-5516-a4e0-300eccd2fc7d",
    sessionKey: "kasama-h27-1-teirei",
    billLabel: "議案第44号　平成２７年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成27年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "db7644a4-dd9c-50af-9614-0be1f44a475a",
    sessionKey: "kasama-h27-2-teirei",
    billLabel:
      "議案第50号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1b8d0076-87c0-5dfc-bc08-3391cd179423",
    sessionKey: "kasama-h27-2-teirei",
    billLabel:
      "議案第55号　動産購入契約の締結について（水槽付消防ポンプ自動車）",
    committee: "総務産業委員会",
    source:
      "平成27年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "82ed2138-548f-520c-ab81-882ccbb65b8c",
    sessionKey: "kasama-h27-2-teirei",
    billLabel: "議案第56号　平成27年度笠間市一般会計補正予算（第１号）",
    committee: "総務産業委員会",
    source:
      "平成27年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5f996576-c9fd-5bed-9808-17a03999b974",
    sessionKey: "kasama-h27-2-teirei",
    billLabel:
      "議案第51号　笠間市家庭的保育事業等の設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "779323f8-95f3-5029-ab9d-1285aa7ba8b3",
    sessionKey: "kasama-h27-2-teirei",
    billLabel:
      "議案第52号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d1c1a1d9-e9c7-584c-b048-de0d79f53885",
    sessionKey: "kasama-h27-2-teirei",
    billLabel:
      "議案第54号　工事請負契約の締結について（（仮称）かさまこども園建設工事）",
    committee: "教育福祉委員会",
    source:
      "平成27年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "82ed2138-548f-520c-ab81-882ccbb65b8c",
    sessionKey: "kasama-h27-2-teirei",
    billLabel: "議案第56号　平成27年度笠間市一般会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "43583d84-64e0-5029-a1fc-b68448f02df2",
    sessionKey: "kasama-h27-2-teirei",
    billLabel:
      "請願第27-3号　年金積立金の専ら被保険者の利益のための安全かつ確実な運用に関する意見書の採択を求める請願書",
    committee: "教育福祉委員会",
    source: "平成27年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "d7da6d65-a69c-5551-94f7-a86946d3760f",
    sessionKey: "kasama-h27-2-teirei",
    billLabel: "請願第27-5号　小中学校の教室にエアコン設置を求める請願",
    committee: "教育福祉委員会",
    source: "平成27年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "9046fd81-2342-5485-bb77-3c8fce9577e6",
    sessionKey: "kasama-h27-2-teirei",
    billLabel: "議案第53号　市道路線の廃止及び認定について",
    committee: "建設土木委員会",
    source:
      "平成27年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "82ed2138-548f-520c-ab81-882ccbb65b8c",
    sessionKey: "kasama-h27-2-teirei",
    billLabel: "議案第56号　平成27年度笠間市一般会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成27年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "539a3837-42a8-5ff9-8804-696a46bb983e",
    sessionKey: "kasama-h27-2-teirei",
    billLabel: "請願第27-4号　通学路の橋の設置に関する請願",
    committee: "建設土木委員会",
    source: "平成27年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "baf7b645-4756-5020-9251-748a3b4b5490",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第57号　笠間市個人情報保護条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b7f27992-08f5-5001-8a6f-b9c5121fc573",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第58号　笠間市税条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8bd61bbc-0df0-5154-9017-0c48ea5035f8",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第59号　笠間市手数料条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bc9f7b02-b83c-5ab8-8c55-58621d911791",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "議案第61号　行政手続における特定の個人を識別するための番号の利用等に関する法律に基づく個人番号の利用及び特定個人情報の提供に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fa88e414-265c-5088-8a77-a97d487140fa",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第66号　平成27年度笠間市一般会計補正予算（第２号）",
    committee: "総務産業委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "14ac7692-1820-5daf-8559-465dc2f76ba6",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "請願第27-11号　ＴＰＰ（環太平洋連携協定）交渉に関する請願書",
    committee: "総務産業委員会",
    source: "平成27年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "de1e2871-ef15-5024-9f69-5cacab4dddb6",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "請願第27-12号　家族従業者の人権保障のため「所得税法第56条の廃止を求める意見書」採択についての請願書",
    committee: "総務産業委員会",
    source: "平成27年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "7a6a59b3-6ba3-506b-9359-4304a00bc787",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "請願第27-13号　「安全保障関連法案」を廃案とする意見書提出を求める請願",
    committee: "総務産業委員会",
    source: "平成27年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "6fcce75f-3b16-5a3c-9b4c-46ecb3d433a1",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "議案第62号　笠間市立幼保連携型認定こども園の設置及び管理等に関する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fa88e414-265c-5088-8a77-a97d487140fa",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第66号　平成27年度笠間市一般会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e3a955c3-eeb4-519a-a13f-39b19dada7e5",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "議案第67号　平成27年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0daa1841-ca22-50ee-b5ea-83e7954b65be",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "議案第68号　平成27年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "15bc3e57-560f-5c9e-84a0-79e79a9d890e",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第69号　平成27年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f6aecb2a-454d-5e19-bf80-53f47f2af243",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "議案第70号　平成27年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7f7b7a40-9ee7-574e-a5f1-baf5c8112bd0",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第73号　平成27年度笠間市立病院事業会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d12431af-e69b-541d-aa4c-84bbcd133797",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "請願第27-9号　教育予算の拡充を求める請願",
    committee: "教育福祉委員会",
    source: "平成27年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "f566c6bb-bf6f-5df8-bda6-588f183f0569",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "請願第27-10号　「笠間市民球場・スコアボードの電光掲示板化改修」に関する請願書",
    committee: "教育福祉委員会",
    source: "平成27年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "b759b743-0bc3-5945-94b3-23d36cd44a57",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第60号　笠間市水道事業給水条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "99a0716c-de87-5390-882e-9bd5d77fe769",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第63号　工事請負契約の締結について（水処理設備更新工事）",
    committee: "建設土木委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b23286de-13a7-5365-a950-ff4a1c433fbc",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第64号　平成26年度笠間市水道事業会計剰余金の処分について",
    committee: "建設土木委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ffc32c53-a08d-5b7c-bc22-ee1241452ef8",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "議案第65号　平成26年度笠間市工業用水道事業会計剰余金の処分について",
    committee: "建設土木委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fa88e414-265c-5088-8a77-a97d487140fa",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第66号　平成27年度笠間市一般会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f3ff9686-529e-5b13-a1e3-889a82ea985f",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "議案第71号　平成27年度笠間市公共下水道事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3e26bb1b-6caa-5695-b01e-ca55aab0a14e",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "議案第72号　平成27年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a475610f-a1f3-5a6c-a357-ed34583a66dc",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "議案第74号　平成27年度笠間市水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4b294637-232b-5d19-a2f4-4f163dbd99bf",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "請願第27-6号　市道整備改良に関する請願書",
    committee: "建設土木委員会",
    source: "平成27年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "7d7fe8cb-de34-5bea-9157-d487fc80a13c",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "請願第27-7号　道祖神峠トンネル整備促進に関する請願書",
    committee: "建設土木委員会",
    source: "平成27年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "21f9aec1-4308-5bb2-af22-33dd022e723e",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "請願第27-8号　「笠間市地方創生及び、元気茨城づくりの一貫としての道祖神峠のトンネル化について」（請願書）",
    committee: "建設土木委員会",
    source: "平成27年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "780a60a7-8402-5028-846a-ab3021946092",
    sessionKey: "kasama-h27-3-teirei",
    billLabel:
      "認定第1号　平成26年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6d84cfa4-2c10-5d59-bc29-516e1e5cdfe0",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "認定第2号　平成26年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "62b1dc51-1b11-58b6-aa16-abc10b2eac2e",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "認定第3号　平成26年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2d09ea82-48ba-57f2-8b48-cd8591450bef",
    sessionKey: "kasama-h27-3-teirei",
    billLabel: "認定第4号　平成26年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成27年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d3489312-c101-54e6-80c1-67a9563d3f59",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "陳情第27-4号　気象事業の整備拡充を求める意見書提出に関わる陳情",
    committee: "総務産業委員会",
    source: "平成27年第3回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "70d01e70-5f0e-57e8-bba9-213204e6b4f6",
    sessionKey: "kasama-h27-4-teirei",
    billLabel:
      "議案第75号　行政手続における特定の個人を識別するための番号の利用等に関する法律に基づく個人番号の利用及び特定個人情報の提供に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6101d170-0c49-50e4-8438-24b3931f3af5",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第76号　笠間市税条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ef59ca97-d167-5830-a279-cd8045a1078f",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第80号　笠間市定住自立圏形成協定の議決に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0840c77e-f225-5553-a618-c964ee98270e",
    sessionKey: "kasama-h27-4-teirei",
    billLabel:
      "議案第81号　笠間市農業委員会の委員及び農地利用最適化推進委員の定数に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bd06571e-ee4b-504b-9aed-34a92d751ff3",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第82号　笠間市農業委員に関する選考委員会設置条例について",
    committee: "総務産業委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5a61d4ca-f213-5b45-bef8-251b545de5f7",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第83号　指定管理者の指定について（笠間クラインガルテン）",
    committee: "総務産業委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "230d4042-221a-5ae3-bbc9-c3880f799dca",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第84号　指定管理者の指定について（北山公園）",
    committee: "総務産業委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "192b4019-b8ab-5d26-a1e4-2c1f4945ac2c",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第85号　指定管理者の指定について（笠間工芸の丘）",
    committee: "総務産業委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "51379ff1-7652-5d94-96e6-38f1e465c074",
    sessionKey: "kasama-h27-4-teirei",
    billLabel:
      "議案第86号　工事請負契約の締結について（友部地区地域交流センター新築工事）",
    committee: "総務産業委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b8c3bd87-564d-5dd4-aa37-10db0047e1ca",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第87号　平成２７年度笠間市一般会計補正予算（第４号）",
    committee: "総務産業委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "51563775-82f4-526e-9981-e40c7450f64b",
    sessionKey: "kasama-h27-4-teirei",
    billLabel:
      "議案第77号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3425ab31-c6b7-5873-94b7-638df26be46b",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第78号　笠間市立病院条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "092c3960-246c-5b40-885f-74152c8512b4",
    sessionKey: "kasama-h27-4-teirei",
    billLabel:
      "議案第79号　笠間市立病院使用料等条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b8c3bd87-564d-5dd4-aa37-10db0047e1ca",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第87号　平成２７年度笠間市一般会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7fa23ef3-7dc5-5ec3-baaf-593fa1e93b6b",
    sessionKey: "kasama-h27-4-teirei",
    billLabel:
      "議案第88号　平成２７年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "369e349f-b1bc-5067-ba3a-40a4e684ca1c",
    sessionKey: "kasama-h27-4-teirei",
    billLabel:
      "議案第89号　平成２７年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1e2b78c2-415b-5183-9438-020934562653",
    sessionKey: "kasama-h27-4-teirei",
    billLabel:
      "議案第90号　平成２７年度笠間市介護サービス事業特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5bd40d8d-95dd-567a-8c02-a342803aced7",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第93号　平成２７年度笠間市立病院事業会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a491e9b0-4794-5962-a481-d470bcfbf8d8",
    sessionKey: "kasama-h27-4-teirei",
    billLabel:
      "請願第27-14号　「青少年健全育成基本法の制定」を求める意見書提出に関する請願書",
    committee: "教育福祉委員会",
    source: "平成27年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "b8c3bd87-564d-5dd4-aa37-10db0047e1ca",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第87号　平成２７年度笠間市一般会計補正予算（第４号）",
    committee: "建設土木委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "114f6028-932b-543a-97b4-fa9a1ebf5228",
    sessionKey: "kasama-h27-4-teirei",
    billLabel:
      "議案第91号　平成２７年度笠間市公共下水道事業特別会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "977f2a07-cc0d-5b4a-ab72-6d154744d5a0",
    sessionKey: "kasama-h27-4-teirei",
    billLabel:
      "議案第92号　平成２７年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ae2c9486-980f-5f8f-acea-327a90ffe327",
    sessionKey: "kasama-h27-4-teirei",
    billLabel: "議案第94号　平成２７年度笠間市水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成27年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7295dbb9-1edd-500e-a137-5b11bf8e8b87",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第37号　平成２７年度笠間市一般会計補正予算（第５号）",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a0016bb9-959c-517d-b544-3f42ab9e81f1",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第20号　笠間市職員の給与に関する条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4529f121-fabc-5eb2-95da-0749f1259bbd",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第21号　笠間市の特別職の職員で常勤のものの給与及び旅費に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "be6379e1-a543-5fb2-a4e8-88176cef895f",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第22号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a28a6ed2-85bd-577e-9de6-8eb11cdbdfe3",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第23号　笠間市行政手続条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3d951571-0ea3-5a9a-85c2-52717a13b0bb",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第27号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "85b6e5d0-001a-5888-95ee-19f1127a0b69",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第30号　笠間市人事行政の運営等の状況の公表に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "db7244e2-73ed-55f4-aa71-c6301d00f5e4",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第31号　笠間市行政不服審査会条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bb6f1a50-8338-5cd7-a7a7-70f977b71abe",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第32号　笠間市地域交流センターの設置及び管理に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0228e5e1-5a5c-5738-acdb-afc0bce62c86",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第33号　笠間市消費生活センターの組織及び運営等に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c0a146a1-d04f-58f2-ae82-eb63a8e0f212",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第35号　公の施設の広域利用に関する協議について",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ca2d0131-9c79-5917-998a-2eba6becb54c",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第36号　土地の取得について",
    committee: "総務産業委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4becd1fa-fdd7-5128-a2aa-c80688c4fee1",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "請願第28-1号　し尿・汚水などの生活排水処理事業に関する請願書",
    committee: "総務産業委員会",
    source: "平成28年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "7295dbb9-1edd-500e-a137-5b11bf8e8b87",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第37号　平成２７年度笠間市一般会計補正予算（第５号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "09cac92b-16f9-5773-9da3-a5ab1d629e79",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第38号　平成２７年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ddd4e465-10d2-58db-a691-a072035fa052",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第39号　平成２７年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d71445f5-9f25-5396-b5a4-c25a71f516fc",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第40号　平成２７年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e1fc4a87-a204-57c2-a56c-38f84adbe835",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第41号　平成２７年度笠間市介護サービス事業特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3781dd39-a523-526d-8f18-149b154c27e7",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第44号　平成２７年度笠間市立病院事業会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e0399330-acdd-56b3-bffc-98db57ac1498",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第24号　笠間市介護保険条例及び笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4a1d3a0b-4d8b-5855-91f7-260a393c90b9",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第25号　笠間市指定地域密着型サービスの事業の人員，設備及び運営に関する基準を定める条例及び笠間市指定地域密着型介護予防サービスの事業の人員，設備及び運営並びに指定地域密着型介護予防サービスに係る介護予防のための効果的な支援の方法に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fb4eb131-5f56-554c-a067-2bd6585d5406",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第26号　笠間市岩間工業団地庭球場の設置及び管理に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9ce36833-f324-5c0f-ba97-d9fb7d910bb9",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第28号　笠間市教育振興基金条例を廃止する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b0d648f4-64f5-5d9c-895f-0eff3ece4b4f",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第29号　笠間市立大原小学校教育振興基金条例を廃止する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7295dbb9-1edd-500e-a137-5b11bf8e8b87",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第37号　平成２７年度笠間市一般会計補正予算（第５号）",
    committee: "建設土木委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7eac0dca-5f1d-5aad-bbfd-680ef3ebc52e",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第42号　平成２７年度笠間市公共下水道事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e1a94b5f-f94a-52be-a1cb-6bcc21d8e2d5",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第43号　平成２７年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2b92445d-473a-537d-a858-78ea0f2fa717",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第45号　平成２７年度笠間市水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c33f8049-f7b4-5860-873c-5490ff1b281d",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第46号　平成２７年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6bf50083-5783-58f1-9b06-9b9805d35a3f",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第34号　笠間市空家等対策協議会設置条例について",
    committee: "建設土木委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a62bec7d-26fc-57ea-a5fd-185c3eba9f80",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第47号　平成２８年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8f503f75-311d-5162-98fb-78c7998513a1",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第48号　平成２８年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3de17c22-94ac-59e9-9ce5-cfe005a57d9c",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第49号　平成２８年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e283e671-2bdb-5f0a-a24e-cbe7aaafb627",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第50号　平成２８年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0a442108-2a4d-548e-8fd3-a51d040decd4",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第51号　平成２８年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bc174065-69fb-5817-9f87-ae19cea3a7f5",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第52号　平成２８年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5fc1ca12-722a-5df3-b317-0e69c7a43656",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第53号　平成２８年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9d02bff1-729f-5f70-b962-0fc1a2d3b359",
    sessionKey: "kasama-h28-1-teirei",
    billLabel:
      "議案第54号　平成２８年度笠間市岩間駅東土地区画整理事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9068070a-3514-5363-95f2-e0a12211a7fd",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第55号　平成２８年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5f3edba1-fc81-55a8-acf1-6327b2b095f7",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第56号　平成２８年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c41739c1-77b6-5057-a618-cc56e8284143",
    sessionKey: "kasama-h28-1-teirei",
    billLabel: "議案第57号　平成２８年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成28年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "38cf86a1-c32f-5012-8ce2-3638783fa0d2",
    sessionKey: "kasama-h28-4-teirei",
    billLabel: "請願第28-2号　TPP 協定を国会で批准しないことを求める請願",
    committee: "総務産業委員会",
    source: "平成28年第1回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "7c94a071-9f40-56c9-bba8-8b787e72f8d1",
    sessionKey: "kasama-h28-2-teirei",
    billLabel: "議案第60号　笠間市印鑑条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9c464404-852d-50f9-a1f7-2ac10e2fa0e9",
    sessionKey: "kasama-h28-2-teirei",
    billLabel: "議案第64号　笠間市基本構想の議決に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2d2bd89e-25e9-516b-b122-49dfcb335cc7",
    sessionKey: "kasama-h28-2-teirei",
    billLabel: "議案第66号　工事請負契約の締結について（堂ノ池周辺整備工事）",
    committee: "総務産業委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "950a32c9-b1d1-54de-88c4-449ae661823c",
    sessionKey: "kasama-h28-2-teirei",
    billLabel:
      "議案第70号　茨城県央地域定住自立圏の形成に関する協定の締結について",
    committee: "総務産業委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e408e536-e7e0-534f-8d44-9369fae41e67",
    sessionKey: "kasama-h28-2-teirei",
    billLabel: "議案第72号　平成２８年度笠間市一般会計補正予算（第２号）",
    committee: "総務産業委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "93cf77c3-6780-5315-b71c-0cb576e89957",
    sessionKey: "kasama-h28-2-teirei",
    billLabel: "議案第73号　平成２８年度笠間市一般会計補正予算（第３号）",
    committee: "総務産業委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f2029ba1-cb3c-5922-ae46-b9bd7c88980a",
    sessionKey: "kasama-h28-2-teirei",
    billLabel:
      "議案第61号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "39c75e35-f6f3-54d8-b664-1c481ecd2513",
    sessionKey: "kasama-h28-2-teirei",
    billLabel:
      "議案第62号　行政手続における特定の個人を識別するための番号の利用等に関する法律に基づく個人番号の利用及び特定個人情報の提供に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "83970321-0f36-5f4a-b0dd-fa447bcaabac",
    sessionKey: "kasama-h28-2-teirei",
    billLabel:
      "議案第63号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "54ecaaf5-0db7-503f-aba2-48044a19c739",
    sessionKey: "kasama-h28-2-teirei",
    billLabel:
      "議案第67号　工事請負契約の締結について（（仮称）いなだこども園建設工事）",
    committee: "教育福祉委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c3bb1ebc-dd2d-5e0e-87a2-1ccfd3721ee3",
    sessionKey: "kasama-h28-2-teirei",
    billLabel:
      "議案第68号　工事請負契約の締結について（岩間第一小学校校舎改修工事）",
    committee: "教育福祉委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e408e536-e7e0-534f-8d44-9369fae41e67",
    sessionKey: "kasama-h28-2-teirei",
    billLabel: "議案第72号　平成２８年度笠間市一般会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2f131f21-4067-5a8d-88c4-b737a9779ec7",
    sessionKey: "kasama-h28-2-teirei",
    billLabel:
      "議案第65号　笠間市内における太陽光発電設備設置事業と住環境との調和に関する条例について",
    committee: "建設土木委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8a35b5e7-24dc-5de8-a559-5c55168c60e7",
    sessionKey: "kasama-h28-2-teirei",
    billLabel: "議案第69号　市道路線の廃止及び認定について",
    committee: "建設土木委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "39460ded-27cc-5ad5-bcf7-2366e2d4e937",
    sessionKey: "kasama-h28-2-teirei",
    billLabel:
      "議案第71号　笠間市公共下水道下市毛ポンプ場ポンプ設備等更新工事委託に関する協定の締結について",
    committee: "建設土木委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e408e536-e7e0-534f-8d44-9369fae41e67",
    sessionKey: "kasama-h28-2-teirei",
    billLabel: "議案第72号　平成２８年度笠間市一般会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成28年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e5f6f757-3304-55a4-8035-d18973d25a2f",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "請願第28-3号　犬及び猫の不妊去勢手術助成金制度の創設を求める請願",
    committee: "総務産業委員会",
    source: "平成28年第2回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "9d4cab73-178b-5150-a4cb-74fb5dbc42a3",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第74号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9f08f972-db15-5643-8d3f-4976e33a1740",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "議案第75号　笠間市手数料条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3e4bc474-cfda-55f8-a4e5-e21aa3a556cf",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第79号　笠間市地方活力向上地域における固定資産税の特別措置に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2351067f-667e-57c3-88de-663fd63eb743",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第80号　指定管理者の指定について（笠間市地域交流センターともべ及び笠間市営友部駅南口自転車駐車場）",
    committee: "総務産業委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "efc218fb-8059-5114-b37e-70fcfa0a8209",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "議案第81号　字の区域の変更について",
    committee: "総務産業委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "779428f7-3eb4-504e-aac8-3d605d97f68e",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "議案第84号　動産購入契約の締結について（高規格救急自動車）",
    committee: "総務産業委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0a68ee3f-6f16-586f-968f-a031d2369a03",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "議案第85号　平成28年度笠間市一般会計補正予算（第４号）",
    committee: "総務産業委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2a0f6733-0902-51b4-ae73-7832e6470e5c",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第76号　笠間市立幼保連携型認定こども園の設置及び管理等に関する条例等の一部を改正する等の条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ba5f5e22-e65b-56e7-8d1f-115cbc6a934a",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第77号　笠間市家庭的保育事業等の設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0d174c95-3c6a-57ff-8e9b-5c68bb961e84",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第78号　笠間市指定地域密着型サービスの事業の人員、設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8772a22b-e315-5934-9f43-96580f7c1d90",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第82号　工事請負契約の締結について（笠間中学校武道場建設工事）",
    committee: "教育福祉委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "58f79f7c-1f1e-5d00-9431-98483a8e2703",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "議案第83号　工事請負契約の締結について（笠間公民館改修工事）",
    committee: "教育福祉委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0a68ee3f-6f16-586f-968f-a031d2369a03",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "議案第85号　平成28年度笠間市一般会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "496fcece-f6a5-5365-9c18-14edea9290c7",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第86号　平成28年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c2aec645-3f8f-5f43-ad21-a6018a7d9249",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第87号　平成28年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2268eea0-f8a9-5172-a7c6-9588172cb7d4",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "議案第88号　平成28年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "112f6b2d-6536-52e1-a60c-e6e8ecb33114",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第89号　平成28年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0a9a6664-7c68-5ccb-a236-25c8f6b3ab0e",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "議案第93号　平成28年度笠間市立病院事業会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b40d7c44-e69a-5294-ba9e-e4faabd270ed",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "請願第28-4号　教育予算の拡充を求める請願",
    committee: "教育福祉委員会",
    source: "平成28年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "0a68ee3f-6f16-586f-968f-a031d2369a03",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "議案第85号　平成28年度笠間市一般会計補正予算（第４号）",
    committee: "建設土木委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0d21f66c-6c69-57bd-9b7a-01c8a79806e5",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第90号　平成28年度笠間市公共下水道事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a590e0d8-8ab7-5cfd-b963-7045969b4555",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第91号　平成28年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "28875d80-c15f-5d41-b804-cfd636e7320c",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第92号　平成28年度笠間市岩間駅東土地区画整理事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f04c7953-68c4-597a-901e-f6407f544b47",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "議案第94号　平成28年度笠間市水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b360b6d2-2a80-5662-94d2-8d76df5e95f4",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "議案第95号　平成28年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d0c381a6-229b-5aab-88be-1c0435809dc2",
    sessionKey: "kasama-h28-3-teirei",
    billLabel:
      "認定第1号　平成27年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2a530a8a-e270-5481-b7db-960ae7c96577",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "認定第2号　平成27年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "698e4225-8709-581e-82f4-104d5487b057",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "認定第3号　平成27年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2b2fc899-d466-518f-b98f-1b3a9849e933",
    sessionKey: "kasama-h28-3-teirei",
    billLabel: "認定第4号　平成27年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成28年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "384f0910-3e63-5bc0-8d9d-e8a8697c05f1",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第98号　笠間市職員の給与に関する条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ad11a36c-7f8e-5c12-b9a6-9b3035589725",
    sessionKey: "kasama-h28-4-teirei",
    billLabel: "議案第99号　笠間市税条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6b61ee66-13d2-591b-b74b-c3f3351021a1",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第100号　笠間市消費生活センターの組織及び運営等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f0f68c7b-4240-507f-bcf0-4ec4a3305766",
    sessionKey: "kasama-h28-4-teirei",
    billLabel: "議案第101号　笠間市手数料条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "80824843-5582-5e26-80d6-e74603b87932",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第104号　北山公園の設置及び管理に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7cec5aea-f758-5c1e-9452-ff5286457647",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第107号　指定管理者の指定について（あたご天狗の森スカイロッジ）",
    committee: "総務産業委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "164f6aff-99db-5304-a052-a5abec4e36b1",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第108号　指定管理者の指定について（あたごフォレストハウス）",
    committee: "総務産業委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8b21cab8-11ef-5da8-91ef-3269fce06bc6",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第109号　指定管理者の指定について（あたご天狗の森野外ステージ及びフレンドリーパーク野外ステージ）",
    committee: "総務産業委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6def2ddb-1f63-5bb3-a5fe-dd69fb7bfe4d",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第110号　工事請負契約の締結について（岩間地区地域交流センター新築工事）",
    committee: "総務産業委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9cd22b76-e984-500f-afa9-cb1f17d322bf",
    sessionKey: "kasama-h28-4-teirei",
    billLabel: "議案第111号　平成28年度笠間市一般会計補正予算（第６号）",
    committee: "総務産業委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2144c24d-10db-5da2-8f00-8f8dcfb17ea3",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "陳情第28-5号　地方議会議員の厚生年金への加入を求める意見書の提出について",
    committee: "総務産業委員会",
    source: "平成28年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "cd2205e1-651e-5116-bd40-1a259c0885c0",
    sessionKey: "kasama-h28-4-teirei",
    billLabel: "請願第28-5号　「森林・林業基本計画」の推進に関する請願",
    committee: "総務産業委員会",
    source: "平成28年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "b1087646-9396-5cd7-8ee5-8c51ed6fabe0",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第102号　笠間市放課後児童クラブの運営に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8e30eaed-d5b6-50d7-b27e-2be63bb60308",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第103号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "348864b6-9f8e-5d35-b369-1fd1cf491e26",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第105号　笠間市立学校の設置に関する条例等の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "25a4d251-23e5-50a1-b600-ebf56ba1e7b5",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第106号　指定管理者の指定について（笠間市いこいの家「はなさか」）",
    committee: "教育福祉委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9cd22b76-e984-500f-afa9-cb1f17d322bf",
    sessionKey: "kasama-h28-4-teirei",
    billLabel: "議案第111号　平成28年度笠間市一般会計補正予算（第６号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dc654e1a-4220-5142-b47a-75c949870d3d",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第112号　平成28年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0fc9c085-14d3-54c2-adbe-f7c41c0f2bd0",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第113号　平成28年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "643596dc-11c6-5822-bb47-b92b31bd1f89",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第114号　平成28年度笠間市介護サービス事業特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "86836164-539b-5182-a1e2-c94891143c6f",
    sessionKey: "kasama-h28-4-teirei",
    billLabel: "議案第117号　平成28年度笠間市立病院事業会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9995cc2a-4cc4-555e-9467-23a4973a97ac",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "請願第28-6号　奨学金制度の改善と教育費負担の軽減に関する意見書の採択を求める請願書",
    committee: "教育福祉委員会",
    source: "平成28年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "6b054ac2-b284-5a96-95b2-4755d11a44ae",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "請願第28-7号　「高額療養費」「後期高齢者の窓口負担」の見直しにあたり、現行制度の継続を求める意見書の採択を求める請願",
    committee: "教育福祉委員会",
    source: "平成28年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "af9d7b9b-8ce9-5e19-963a-f045c2feb8cf",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "請願第28-8号　「後期高齢者の保険料軽減特例の継続を求める意見書」の提出を求める請願書",
    committee: "教育福祉委員会",
    source: "平成28年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "9cd22b76-e984-500f-afa9-cb1f17d322bf",
    sessionKey: "kasama-h28-4-teirei",
    billLabel: "議案第111号　平成28年度笠間市一般会計補正予算（第６号）",
    committee: "建設土木委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6f0d2655-d44d-520d-a2f6-95daad23378d",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第115号　平成28年度笠間市公共下水道事業特別会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3569cff5-39c6-5a5e-a685-8bc30c4ba5c5",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第116号　平成28年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4fc3fca0-e4b3-5e10-a550-4789deecea48",
    sessionKey: "kasama-h28-4-teirei",
    billLabel: "議案第118号　平成28年度笠間市水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3bcebc60-213f-58f6-99d9-0722c9171a0c",
    sessionKey: "kasama-h28-4-teirei",
    billLabel:
      "議案第119号　平成28年度笠間市工業用水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成28年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "71bb483b-2de6-5746-9eeb-b18c289d885c",
    sessionKey: "kasama-h29-1-rinji",
    billLabel: "議案第1号　平成28年度笠間市一般会計補正予算（第７号）",
    committee: "総務産業委員会",
    source:
      "平成29年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "71bb483b-2de6-5746-9eeb-b18c289d885c",
    sessionKey: "kasama-h29-1-rinji",
    billLabel: "議案第1号　平成28年度笠間市一般会計補正予算（第７号）",
    committee: "教育福祉委員会",
    source:
      "平成29年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5b248931-1cf7-51e2-a36c-1920ee0a36d7",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第23号　平成28年度笠間市一般会計補正予算（第８号）",
    committee: "総務産業委員会",
    source: "平成29年第1回定例会 第2日（3月2日）総務産業委員長報告",
  },
  {
    billId: "5b248931-1cf7-51e2-a36c-1920ee0a36d7",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第23号　平成28年度笠間市一般会計補正予算（第８号）",
    committee: "教育福祉委員会",
    source: "平成29年第1回定例会 第2日（3月2日）教育福祉委員長報告",
  },
  {
    billId: "079bb57c-cc73-5f10-988d-6135554bdc51",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第24号　平成28年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "平成29年第1回定例会 第2日（3月2日）教育福祉委員長報告",
  },
  {
    billId: "c4c383c0-b63e-5088-8eb9-815b80784c8a",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第25号　平成28年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "平成29年第1回定例会 第2日（3月2日）教育福祉委員長報告",
  },
  {
    billId: "b043706d-3cc3-5434-90ba-d4b7cbf560ce",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第26号　平成28年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "平成29年第1回定例会 第2日（3月2日）教育福祉委員長報告",
  },
  {
    billId: "54c1ae1c-f582-595a-82b7-7d5dbfd6bedd",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第27号　平成28年度笠間市介護サービス事業特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "平成29年第1回定例会 第2日（3月2日）教育福祉委員長報告",
  },
  {
    billId: "49079bab-c4c7-5ed2-8f43-d21fe3799119",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第30号　平成28年度笠間市立病院事業会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "平成29年第1回定例会 第2日（3月2日）教育福祉委員長報告",
  },
  {
    billId: "5b248931-1cf7-51e2-a36c-1920ee0a36d7",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第23号　平成28年度笠間市一般会計補正予算（第８号）",
    committee: "建設土木委員会",
    source: "平成29年第1回定例会 第2日（3月2日）建設土木委員長報告",
  },
  {
    billId: "8bb4e72b-ec7e-5a83-a27f-dfab0620c35f",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第28号　平成28年度笠間市公共下水道事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "平成29年第1回定例会 第2日（3月2日）建設土木委員長報告",
  },
  {
    billId: "bd7b7ae5-bc57-550f-98ca-9caf596156a2",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第29号　平成28年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "平成29年第1回定例会 第2日（3月2日）建設土木委員長報告",
  },
  {
    billId: "81dd6fb0-812d-583e-8b58-f0e7432279a2",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第31号　平成28年度笠間市水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "平成29年第1回定例会 第2日（3月2日）建設土木委員長報告",
  },
  {
    billId: "aa60279c-2f8c-5a7e-b421-fa8108f1830e",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第32号　平成28年度笠間市工業用水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "平成29年第1回定例会 第2日（3月2日）建設土木委員長報告",
  },
  {
    billId: "a071b7d8-f6a6-523a-989b-b58607a7434e",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第9号　笠間市の特別職の職員で常勤のものの給与及び旅費に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "平成29年第1回定例会 第6日（3月16日）総務産業委員長報告",
  },
  {
    billId: "1ac161af-b760-524d-a77a-9974491eeb7f",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第10号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "平成29年第1回定例会 第6日（3月16日）総務産業委員長報告",
  },
  {
    billId: "260da35b-a773-5184-af35-661e714f80bc",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第11号　笠間市職員の勤務時間，休暇等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "平成29年第1回定例会 第6日（3月16日）総務産業委員長報告",
  },
  {
    billId: "0be2619d-7318-57bc-a015-e214655d095a",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第12号　笠間市職員の育児休業等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "平成29年第1回定例会 第6日（3月16日）総務産業委員長報告",
  },
  {
    billId: "1a07d386-4d13-5885-84af-e4c58659e39b",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第13号　笠間市公の施設の広域利用に関する協定の実施のための特例条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "平成29年第1回定例会 第6日（3月16日）総務産業委員長報告",
  },
  {
    billId: "37067c7e-3749-5b45-a0e7-7ed4f98c34a3",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第14号　笠間市地域交流センターの設置及び管理に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "平成29年第1回定例会 第6日（3月16日）総務産業委員長報告",
  },
  {
    billId: "ac4d95f7-cc44-54da-93fd-a18cc0702355",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第19号　笠間市公共建築物長寿命化等対応基金条例について",
    committee: "総務産業委員会",
    source: "平成29年第1回定例会 第6日（3月16日）総務産業委員長報告",
  },
  {
    billId: "1c95d32f-0196-5fd7-ab98-7b626826ceae",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第21号　笠間市第２次総合計画将来ビジョン（基本構想）について",
    committee: "総務産業委員会",
    source: "平成29年第1回定例会 第6日（3月16日）総務産業委員長報告",
  },
  {
    billId: "28907da9-10a3-5818-a81a-c31015d3a8df",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第22号　公の施設の広域利用に関する協議について",
    committee: "総務産業委員会",
    source: "平成29年第1回定例会 第6日（3月16日）総務産業委員長報告",
  },
  {
    billId: "1b8ccb57-9330-57fb-8b36-00097ab89334",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "請願第29-1号　東海第二原発の「安全協定見直し」に関する意見書提出を求める請願書",
    committee: "総務産業委員会",
    source: "平成29年第1回定例会 第6日（3月16日）総務産業委員長報告",
  },
  {
    billId: "8fb016dc-a879-57a7-843b-4d30e1396024",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第15号　笠間市地域包括支援センターの職員等に係る基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "平成29年第1回定例会 第6日（3月16日）教育福祉委員長報告",
  },
  {
    billId: "f6055419-2b6e-5309-8a1c-048cf21c48e2",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第16号　笠間市立病院条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "平成29年第1回定例会 第6日（3月16日）教育福祉委員長報告",
  },
  {
    billId: "a32289d2-2932-5c2d-89ab-56c67ec60747",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第17号　笠間市立病院使用料等条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "平成29年第1回定例会 第6日（3月16日）教育福祉委員長報告",
  },
  {
    billId: "6f2d8acb-eeb4-5cb3-8f5f-18866d600aa4",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第18号　笠間市空き家等の適正管理に関する条例の全部を改正する条例について",
    committee: "建設土木委員会",
    source: "平成29年第1回定例会 第6日（3月16日）建設土木委員長報告",
  },
  {
    billId: "86d03a48-7e0e-5e0c-8d0a-033a0ac52457",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第20号　工事請負契約の締結について（旧井筒屋本館耐震補強改修工事）",
    committee: "建設土木委員会",
    source: "平成29年第1回定例会 第6日（3月16日）建設土木委員長報告",
  },
  {
    billId: "c1fc30e4-1315-52f3-bfe1-de03b3282ef6",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第33号　平成29年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source: "平成29年第1回定例会 第6日（3月16日）予算特別委員長報告",
  },
  {
    billId: "7d2463fb-9080-52aa-b3d4-872a3b9d263d",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第34号　平成29年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source: "平成29年第1回定例会 第6日（3月16日）予算特別委員長報告",
  },
  {
    billId: "114fd703-5359-54bc-affa-0034ceaf45be",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第35号　平成29年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source: "平成29年第1回定例会 第6日（3月16日）予算特別委員長報告",
  },
  {
    billId: "c7a3d0c5-0553-5651-8b84-2ee9ba6d99c9",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第36号　平成29年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source: "平成29年第1回定例会 第6日（3月16日）予算特別委員長報告",
  },
  {
    billId: "6eca8875-1e95-502f-b8a1-7f85055e7e8a",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第37号　平成29年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成29年第1回定例会 第6日（3月16日）予算特別委員長報告",
  },
  {
    billId: "1f93f04f-9bdc-5071-b5f1-98d57155fca4",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第38号　平成29年度笠間市公共下水道事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成29年第1回定例会 第6日（3月16日）予算特別委員長報告",
  },
  {
    billId: "1607d115-86bd-583c-9187-a75b52437632",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第39号　平成29年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成29年第1回定例会 第6日（3月16日）予算特別委員長報告",
  },
  {
    billId: "d2514360-6a8b-587d-882e-69f9c1c5b5b4",
    sessionKey: "kasama-h29-1-teirei",
    billLabel:
      "議案第40号　平成29年度笠間市岩間駅東土地区画整理事業特別会計予算",
    committee: "予算特別委員会",
    source: "平成29年第1回定例会 第6日（3月16日）予算特別委員長報告",
  },
  {
    billId: "b18b1d20-44c7-576d-a5e4-b9ffb95a8467",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第41号　平成29年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source: "平成29年第1回定例会 第6日（3月16日）予算特別委員長報告",
  },
  {
    billId: "8b1f5775-c9cc-5f74-ae1f-dbd081bdd19e",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第42号　平成29年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source: "平成29年第1回定例会 第6日（3月16日）予算特別委員長報告",
  },
  {
    billId: "4290ec11-ac0a-5c51-8e08-071c07c83cd2",
    sessionKey: "kasama-h29-1-teirei",
    billLabel: "議案第43号　平成29年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source: "平成29年第1回定例会 第6日（3月16日）予算特別委員長報告",
  },
  {
    billId: "960bd42d-dbb4-5a91-9d58-19f90fa3631b",
    sessionKey: "kasama-h29-2-teirei",
    billLabel: "議案第46号　笠間市個人情報保護条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "47ea99c0-4d1f-5baa-b0ff-b1c8cf08abde",
    sessionKey: "kasama-h29-2-teirei",
    billLabel:
      "議案第48号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2c956a72-ea8d-56f8-8a85-bbd04e5682fa",
    sessionKey: "kasama-h29-2-teirei",
    billLabel: "議案第50号　笠間市農業活性化対策基金条例を廃止する条例について",
    committee: "総務産業委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d5c8bd2f-2bb9-5484-859c-daa282d9f203",
    sessionKey: "kasama-h29-2-teirei",
    billLabel: "議案第57号　動産購入契約の締結について（消防ポンプ自動車）",
    committee: "総務産業委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c21a8775-332f-59aa-ad19-f99274111f34",
    sessionKey: "kasama-h29-2-teirei",
    billLabel: "議案第59号　平成29年度笠間市一般会計補正予算（第１号）",
    committee: "総務産業委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e440a93c-324e-5335-bc8f-28528ac4f979",
    sessionKey: "kasama-h29-2-teirei",
    billLabel: "請願第29-4号　地方財政の充実・強化を求める意見書に関する請願書",
    committee: "総務産業委員会",
    source: "平成29年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "c1035dc2-2d78-5fe8-b30f-24d8fad42f65",
    sessionKey: "kasama-h29-2-teirei",
    billLabel:
      "議案第47号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "80d3f45a-8cbb-5443-bf2c-238f3ec82574",
    sessionKey: "kasama-h29-2-teirei",
    billLabel:
      "議案第49号　笠間市立公民館の設置及び管理に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "93494c47-f850-5f10-bb1e-5597440879c8",
    sessionKey: "kasama-h29-2-teirei",
    billLabel:
      "議案第53号　工事請負契約の変更について（笠間中学校武道場建設工事）",
    committee: "教育福祉委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "024d9c08-ca2f-54a7-b4ab-083fccf69bf0",
    sessionKey: "kasama-h29-2-teirei",
    billLabel: "議案第54号　工事請負契約の変更について（笠間公民館改修工事）",
    committee: "教育福祉委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9f0537b9-57f2-57d8-9c1b-3022dc7e5bd8",
    sessionKey: "kasama-h29-2-teirei",
    billLabel: "議案第55号　工事請負契約の締結について（市民球場改修工事）",
    committee: "教育福祉委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "60b54d53-7da4-5cf0-b587-cc6394077577",
    sessionKey: "kasama-h29-2-teirei",
    billLabel:
      "議案第56号　動産購入契約の締結について（みなみ学園タブレット端末等購入）",
    committee: "教育福祉委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c21a8775-332f-59aa-ad19-f99274111f34",
    sessionKey: "kasama-h29-2-teirei",
    billLabel: "議案第59号　平成29年度笠間市一般会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6682b53b-c33d-5eef-a948-c84dee47bb33",
    sessionKey: "kasama-h29-2-teirei",
    billLabel:
      "議案第60号　平成29年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "39ac8014-8a7f-5253-beb0-aec9fc8a2700",
    sessionKey: "kasama-h29-2-teirei",
    billLabel:
      "請願第29-3号　精神障害者に対する公共交通運賃割引制度の適用を求める請願",
    committee: "教育福祉委員会",
    source: "平成29年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "dff863ff-dab7-568a-aead-c75f99197773",
    sessionKey: "kasama-h29-2-teirei",
    billLabel:
      "議案第51号　笠間稲荷門前通り地区のまちづくり推進及び地区計画区域内における建築物の制限に関する条例について",
    committee: "建設土木委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "01ada1b2-5e82-5e40-9492-8e0497940b2a",
    sessionKey: "kasama-h29-2-teirei",
    billLabel: "議案第52号　市道路線の認定について",
    committee: "建設土木委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "91703cf2-f13c-5ec4-9b68-8d96eb75fab6",
    sessionKey: "kasama-h29-2-teirei",
    billLabel:
      "議案第58号　下市毛ポンプ場沈砂池設備等更新工事委託に関する協定の締結について",
    committee: "建設土木委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c21a8775-332f-59aa-ad19-f99274111f34",
    sessionKey: "kasama-h29-2-teirei",
    billLabel: "議案第59号　平成29年度笠間市一般会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成29年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "911a10bf-d179-5967-b095-819a9810146b",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "請願第29-2号　東海第２原発の「20年延長申請」に反対する請願書",
    committee: "総務産業委員会",
    source: "平成29年第2回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "2c13856a-d572-5734-83c1-9c1b95fc611d",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第61号　笠間市職員の育児休業等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "平成29年第3回定例会 第6日（9月15日）総務産業委員長報告",
  },
  {
    billId: "e105e7e6-1f00-5f24-94b4-ccaae8522599",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第62号　笠間市税条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "平成29年第3回定例会 第6日（9月15日）総務産業委員長報告",
  },
  {
    billId: "064c2800-37e5-5f59-8fbf-9e7ca0d245c6",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第66号　笠間市債権管理条例について",
    committee: "総務産業委員会",
    source: "平成29年第3回定例会 第6日（9月15日）総務産業委員長報告",
  },
  {
    billId: "cde4f9ed-0c74-59d1-94d0-4898e588511f",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第68号　指定管理者の指定について（笠間市地域交流センターいわま）",
    committee: "総務産業委員会",
    source: "平成29年第3回定例会 第6日（9月15日）総務産業委員長報告",
  },
  {
    billId: "b133fcb7-596e-5691-ab85-1e75987344be",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第69号　工事請負契約の締結について（市民センターいわま改修工事）",
    committee: "総務産業委員会",
    source: "平成29年第3回定例会 第6日（9月15日）総務産業委員長報告",
  },
  {
    billId: "7823ecd0-b220-55f1-b7e3-f153bd517eb1",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第75号　平成29年度笠間市一般会計補正予算（第２号）",
    committee: "総務産業委員会",
    source: "平成29年第3回定例会 第6日（9月15日）総務産業委員長報告",
  },
  {
    billId: "15501815-3573-57f4-9be1-dfe73b5f9d9a",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第64号　笠間市地域福祉センターの設置及び管理に関する条例について",
    committee: "教育福祉委員会",
    source: "平成29年第3回定例会 第6日（9月15日）教育福祉委員長報告",
  },
  {
    billId: "91aeb5c9-efa6-5dc1-920f-2c99ae8b8015",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第65号　笠間市老人福祉センターの設置及び管理に関する条例を廃止する条例について",
    committee: "教育福祉委員会",
    source: "平成29年第3回定例会 第6日（9月15日）教育福祉委員長報告",
  },
  {
    billId: "935c960d-b717-59d7-ad6c-6dcfb5bd5ad1",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第67号　筑波海軍航空隊記念館の設置及び管理に関する条例について",
    committee: "教育福祉委員会",
    source: "平成29年第3回定例会 第6日（9月15日）教育福祉委員長報告",
  },
  {
    billId: "7823ecd0-b220-55f1-b7e3-f153bd517eb1",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第75号　平成29年度笠間市一般会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "平成29年第3回定例会 第6日（9月15日）教育福祉委員長報告",
  },
  {
    billId: "881756b2-ee23-5433-9485-b58e32c75eb5",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第76号　平成29年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "平成29年第3回定例会 第6日（9月15日）教育福祉委員長報告",
  },
  {
    billId: "9d054e7c-8e36-53ce-93cc-fb48e51a0dfd",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第77号　平成29年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "平成29年第3回定例会 第6日（9月15日）教育福祉委員長報告",
  },
  {
    billId: "0797c1d3-359f-5514-8821-733487d1a952",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第78号　平成29年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "平成29年第3回定例会 第6日（9月15日）教育福祉委員長報告",
  },
  {
    billId: "5202806f-e3dd-5b21-814b-e67de329e5dc",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第79号　平成29年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "平成29年第3回定例会 第6日（9月15日）教育福祉委員長報告",
  },
  {
    billId: "bf9b064f-1641-5c2c-9475-be82a4687d9a",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第83号　平成29年度笠間市立病院事業会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "平成29年第3回定例会 第6日（9月15日）教育福祉委員長報告",
  },
  {
    billId: "08f4e933-874f-5061-8333-befa42d9a1d6",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "請願第29-5号　教育予算の拡充を求める請願",
    committee: "教育福祉委員会",
    source: "平成29年第3回定例会 第6日（9月15日）教育福祉委員長報告",
  },
  {
    billId: "5802448d-0c88-5232-a640-64d601e4ed4b",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第63号　笠間芸術の森公園駐車場管理条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "平成29年第3回定例会 第6日（9月15日）建設土木委員長報告",
  },
  {
    billId: "54ffd469-d9b4-5f1c-ad70-2de81ef2fba9",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第70号　和解について",
    committee: "建設土木委員会",
    source: "平成29年第3回定例会 第6日（9月15日）建設土木委員長報告",
  },
  {
    billId: "908c1ca2-d70b-59a3-9c94-ab70c07ec499",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第71号　和解について",
    committee: "建設土木委員会",
    source: "平成29年第3回定例会 第6日（9月15日）建設土木委員長報告",
  },
  {
    billId: "b259c8e0-e684-58d6-88bc-efadec5995fb",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第72号　和解について",
    committee: "建設土木委員会",
    source: "平成29年第3回定例会 第6日（9月15日）建設土木委員長報告",
  },
  {
    billId: "704e5b54-67df-59dd-a934-835b090d3d2c",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第73号　和解について",
    committee: "建設土木委員会",
    source: "平成29年第3回定例会 第6日（9月15日）建設土木委員長報告",
  },
  {
    billId: "9e21224d-39e4-5f72-8110-6fb4ae484613",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第74号　和解について",
    committee: "建設土木委員会",
    source: "平成29年第3回定例会 第6日（9月15日）建設土木委員長報告",
  },
  {
    billId: "7823ecd0-b220-55f1-b7e3-f153bd517eb1",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第75号　平成29年度笠間市一般会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "平成29年第3回定例会 第6日（9月15日）建設土木委員長報告",
  },
  {
    billId: "4c2a69a5-2c95-511e-b182-ac059a76678d",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第80号　平成29年度笠間市公共下水道事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "平成29年第3回定例会 第6日（9月15日）建設土木委員長報告",
  },
  {
    billId: "0a04f3b5-e395-5325-8513-bdfcec3b9fbc",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "議案第81号　平成29年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "平成29年第3回定例会 第6日（9月15日）建設土木委員長報告",
  },
  {
    billId: "e36fde4e-16d1-5ddd-917c-737182b5d198",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "議案第82号　平成29年度笠間市水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "平成29年第3回定例会 第6日（9月15日）建設土木委員長報告",
  },
  {
    billId: "c2d7cdff-5bf3-5569-81d3-1f218862139a",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "陳情第29-2号　特措法に基づく旧平安閣の迅速かつ適切な行政代執行に関する陳情書",
    committee: "建設土木委員会",
    source: "平成29年第3回定例会 第6日（9月15日）建設土木委員長報告",
  },
  {
    billId: "9e057c79-1b4f-553b-ae53-c9d86a6856b0",
    sessionKey: "kasama-h29-3-teirei",
    billLabel:
      "認定第1号　平成28年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source: "平成29年第3回定例会 第6日（9月15日）決算特別委員長報告",
  },
  {
    billId: "101bf761-05f5-5eec-bf98-ef6fb262a8a1",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "認定第2号　平成28年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "平成29年第3回定例会 第6日（9月15日）決算特別委員長報告",
  },
  {
    billId: "e1c8760b-baef-5663-80b1-d37c85e7d87b",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "認定第3号　平成28年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "平成29年第3回定例会 第6日（9月15日）決算特別委員長報告",
  },
  {
    billId: "7ab1081b-5c5b-5570-8522-919730be2c16",
    sessionKey: "kasama-h29-3-teirei",
    billLabel: "認定第4号　平成28年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source: "平成29年第3回定例会 第6日（9月15日）決算特別委員長報告",
  },
  {
    billId: "eea1d9bc-72a7-5de9-ac49-6cae42335895",
    sessionKey: "kasama-h29-4-teirei",
    billLabel:
      "議案第84号　行政手続における特定の個人を識別するための番号の利用等に関する法律に基づく個人番号の利用及び特定個人情報の提供に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "平成29年第4回定例会 第6日（12月15日）総務産業委員長報告",
  },
  {
    billId: "6ba36140-dc57-5d38-a483-c9404fecc2df",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第92号　指定管理者の指定について（笠間の家）",
    committee: "総務産業委員会",
    source: "平成29年第4回定例会 第6日（12月15日）総務産業委員長報告",
  },
  {
    billId: "a721e644-866e-586f-9b93-f7919d4b1f75",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第101号　平成２９年度笠間市一般会計補正予算（第４号）",
    committee: "総務産業委員会",
    source: "平成29年第4回定例会 第6日（12月15日）総務産業委員長報告",
  },
  {
    billId: "c338ba96-334c-5cef-bdac-5b19d5cb35ec",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第85号　笠間市立病院条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "e98a720f-a564-5ab2-99d0-881a3378d898",
    sessionKey: "kasama-h29-4-teirei",
    billLabel:
      "議案第86号　笠間市保健センターの設置及び管理に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "cf9d7e0c-7e07-5885-927f-caeab7eaaacb",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第91号　指定管理者の指定について（笠間市地域福祉センター）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "31a23c1c-420c-56e8-8be4-36cd0e8f080d",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第93号　指定管理者の指定について（筑波海軍航空隊記念館）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "ca80825d-d1d9-5e5e-b009-0ce56b1612a9",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第94号　指定管理者の指定について（笠間市民体育館）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "6a4a6d1d-9536-5505-b250-d50200df27e9",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第95号　指定管理者の指定について（笠間市岩間総合運動公園）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "c92e37a4-973e-594a-907d-3b744035490a",
    sessionKey: "kasama-h29-4-teirei",
    billLabel:
      "議案第96号　指定管理者の指定について（笠間市総合公園、石井街区公園）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "dd3266e4-ac94-5745-87cc-986bfd5bad17",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第97号　指定管理者の指定について（笠間市笠間武道館）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "5a092d40-b6cb-542f-a35f-c17a9a23ad4d",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第98号　指定管理者の指定について（笠間市岩間海洋センター）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "2f762284-7ef3-587f-ba83-5846365a5a30",
    sessionKey: "kasama-h29-4-teirei",
    billLabel:
      "議案第99号　指定管理者の指定について（笠間市岩間工業団地テニスコート）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "a721e644-866e-586f-9b93-f7919d4b1f75",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第101号　平成２９年度笠間市一般会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "52f75b31-b1d6-5763-9621-ec3de7fb8125",
    sessionKey: "kasama-h29-4-teirei",
    billLabel:
      "議案第102号　平成２９年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "afcf2471-7f24-5df9-bc32-bc20b7d4304a",
    sessionKey: "kasama-h29-4-teirei",
    billLabel:
      "議案第104号　平成２９年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "c58d5867-73f4-5861-8be7-e4fac4476248",
    sessionKey: "kasama-h29-4-teirei",
    billLabel:
      "議案第107号　平成２９年度笠間市立病院事業会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "平成29年第4回定例会 第6日（12月15日）教育福祉委員長報告",
  },
  {
    billId: "333e33dd-ee60-5225-91a1-47d4d6f0bcc1",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第87号　笠間市特別会計条例等の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "平成29年第4回定例会 第6日（12月15日）建設土木委員長報告",
  },
  {
    billId: "4222a375-c857-537d-922b-6720d80881f1",
    sessionKey: "kasama-h29-4-teirei",
    billLabel:
      "議案第89号　かさま歴史交流館井筒屋の設置及び管理に関する条例について",
    committee: "建設土木委員会",
    source: "平成29年第4回定例会 第6日（12月15日）建設土木委員長報告",
  },
  {
    billId: "a721e644-866e-586f-9b93-f7919d4b1f75",
    sessionKey: "kasama-h29-4-teirei",
    billLabel: "議案第101号　平成２９年度笠間市一般会計補正予算（第４号）",
    committee: "建設土木委員会",
    source: "平成29年第4回定例会 第6日（12月15日）建設土木委員長報告",
  },
  {
    billId: "29ccb900-d63c-50c1-905f-cba8945e39bc",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第29号　平成２９年度笠間市一般会計補正予算（第５号）",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4d4cd4cb-19b4-5a42-b674-2602153c4dd7",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第2号　笠間市職員の給与に関する条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "98f0ba90-006e-5b17-8697-a754c3094fca",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第3号　笠間市職員の育児休業等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f87ca829-3ceb-56ff-8b3e-3b2f7d258f15",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第4号　笠間市行政組織条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "08503e3d-fa8c-5bcb-846e-612a4fda39ea",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第5号　笠間市個人情報保護条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7ff6b1c5-bdbc-5c20-b9ae-c61ec3c9497c",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第6号　笠間市行政財産使用料条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "67ae9520-b415-52be-9ec8-76a0c3218bb3",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第7号　笠間市産業活動の活性化及び雇用機会の創出のための固定資産税の特別措置に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "08785512-bf04-5c89-a12f-72d998410b8d",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第15号　笠間市立公園の設置及び管理に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f7d2e0f5-77fd-5a5e-b38f-e36df86e2f8d",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第19号　笠間市消防団員の任免、定員、服務等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "642493f7-819d-5877-b205-a0a3fac680c0",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第20号　笠間市手数料条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f2c692d5-3ad5-5a86-a713-6e362925da56",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第21号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0b026ed1-7e6a-5e5e-8a33-b416bcd0fb04",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第22号　笠間市観光振興基金条例を廃止する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c3aebd8a-0735-5ee3-b9b8-9a1337f291bc",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第24号　笠間市土採取事業規制条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a0b90443-1ffc-5dc1-a935-df8eceda834a",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第25号　福ちゃんの森公園の設置及び管理に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "795185f3-ada1-560c-acdb-cfd92a9aad04",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第26号　笠間市動物の愛護及び管理に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "392e201b-3891-5773-9ae0-000b09d86ca3",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第28号　公の施設の広域利用に関する協議について",
    committee: "総務産業委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "19b365c3-f148-5900-9aef-16fef5df3dc8",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "陳情第30-2号　地方創生及び国土強靭化に向けた首都圏外周環状線の連結強化の為の整備促進を求める意見書の提出について",
    committee: "総務産業委員会",
    source: "平成30年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "29ccb900-d63c-50c1-905f-cba8945e39bc",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第29号　平成２９年度笠間市一般会計補正予算（第５号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e02894dd-4ae8-55ac-a3cd-fb8987cbac86",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第30号　平成２９年度笠間市国民健康保険特別会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7116bc4f-c9c0-5001-9da6-ae25087ab9c8",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第31号　平成２９年度笠間市後期高齢者医療特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "818760b1-ca4a-547a-bd7e-252784016ccb",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第32号　平成２９年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "da30bc45-8fdb-52d7-a266-ec43afefa5db",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第36号　平成２９年度笠間市立病院事業会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fb9d8c91-1d8d-5b8a-901a-1c171e40b81a",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第8号　笠間市介護保険条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "765b49af-b3a6-5431-ae0b-9a7a3a62780c",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第9号　笠間市指定地域密着型サービスの事業の人員、設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a679f45f-b8db-55d0-ab00-b59c3a8ff7e1",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第10号　笠間市指定地域密着型介護予防サービスの事業の人員、設備及び運営並びに指定地域密着型介護予防サービスに係る介護予防のための効果的な支援の方法に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "69a4b5a0-06ae-55ca-bd97-d688ee99b328",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第11号　笠間市指定介護予防支援等の事業の人員及び運営並びに指定介護予防支援等に係る介護予防のための効果的な支援の方法に関する基準等を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6ba2408f-c769-5c87-812b-3019e01fe2f7",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第12号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4362c601-d656-5173-9499-0f51f563c7b6",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第13号　笠間市後期高齢者医療に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e70c708e-b8b7-5f60-b727-7aa438f255e3",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第14号　笠間市立病院使用料等条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6acfa457-ed0f-5d8a-9ac5-9cd8bd8b6143",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第27号　笠間市指定居宅介護支援等の事業の人員及び運営に関する基準を定める条例について",
    committee: "教育福祉委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "29ccb900-d63c-50c1-905f-cba8945e39bc",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第29号　平成２９年度笠間市一般会計補正予算（第５号）",
    committee: "建設土木委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cc358fac-ca9b-52ac-9161-16f1b04ccd73",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第33号　平成２９年度笠間市公共下水道事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "15688134-22c7-5adf-a717-5a44f90f3505",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第34号　平成２９年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4cf1927d-f22b-59a0-a032-28996d2d1a46",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第35号　平成２９年度笠間市岩間駅東土地区画整理事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3c222ee7-c24e-5c3c-976b-d60e01c3c307",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第37号　平成２９年度笠間市水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "739df60e-ed58-564d-98c2-23fdd6a99eb3",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第38号　平成２９年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a0705d3a-bd82-5a9d-8839-8ece85362ffa",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第16号　笠間市特別会計条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c827c397-ffbb-55ef-a2d5-a3ab4e819d34",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第17号　笠間市都市公園条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "05e462de-63a7-5f13-b3ed-0dbdc06f4ba6",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第18号　友部都市計画南友部地区計画の区域内における建築物の制限に関する条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "daa1eb14-58f7-5176-89e0-5b5176c1b038",
    sessionKey: "kasama-h30-1-teirei",
    billLabel:
      "議案第23号　笠間都市計画事業岩間駅東土地区画整理事業施行規程を定める条例を廃止する条例について",
    committee: "建設土木委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a0c095cb-6878-5848-8892-39504f31942b",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "陳情第30-3号　土砂災害防止に関する陳情書",
    committee: "建設土木委員会",
    source: "平成30年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "0e434f4d-4886-5f54-852a-2b0bfb722f43",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第39号　平成３０年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d9443ec2-f1e6-57a8-b675-f226baf2729a",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第40号　平成３０年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e7878677-2cb9-52e4-a176-9ec91d450c3a",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第41号　平成３０年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "111bf468-b0d1-562f-bc58-a552636a76e3",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第42号　平成３０年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ac05e18a-d400-525c-851a-d6c20f700336",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第43号　平成３０年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3be3d03a-6dc0-5990-b976-3ef63d5f1833",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第44号　平成３０年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1d703419-7735-5f6c-a161-57415475f632",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第45号　平成３０年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "792bd629-f621-5338-a1a0-55bb08414647",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第46号　平成３０年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d9a7111c-8732-51d4-b2b8-31bc749749c8",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第47号　平成３０年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9d2e4935-208c-5711-93c3-c25e83b5026e",
    sessionKey: "kasama-h30-1-teirei",
    billLabel: "議案第48号　平成３０年度笠間市公共下水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成30年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1cc0ee61-c1b2-57b4-bc29-73e8842cbe2f",
    sessionKey: "kasama-h30-2-teirei",
    billLabel:
      "議案第57号　笠間市職員の旅費に関する条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "651bca7c-e601-543c-bfe4-7bd53981e758",
    sessionKey: "kasama-h30-2-teirei",
    billLabel: "議案第58号　笠間市税条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "996d7535-a375-5ccf-98d0-b9a3b19e9636",
    sessionKey: "kasama-h30-2-teirei",
    billLabel:
      "議案第59号　笠間市廃棄物の減量及び処理に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1023fc69-9343-5c30-bee5-b0adc95ba1bd",
    sessionKey: "kasama-h30-2-teirei",
    billLabel:
      "議案第65号　動産購入契約の締結について（消防団消防ポンプ自動車購入）",
    committee: "総務産業委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d6872f00-a298-54cd-831a-9bba40c2fac5",
    sessionKey: "kasama-h30-2-teirei",
    billLabel: "議案第66号　平成30年度笠間市一般会計補正予算（第１号）",
    committee: "総務産業委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dff6a2c8-ebe4-5528-9b91-9c2f1c6a4f64",
    sessionKey: "kasama-h30-2-teirei",
    billLabel:
      "議案第60号　笠間市放課後児童健全育成事業の設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c658659c-75dc-5c85-95b2-92669aef11af",
    sessionKey: "kasama-h30-2-teirei",
    billLabel:
      "議案第61号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "52d9f77e-ea0b-55e6-a53f-67ce9c3bef95",
    sessionKey: "kasama-h30-2-teirei",
    billLabel:
      "議案第62号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d6872f00-a298-54cd-831a-9bba40c2fac5",
    sessionKey: "kasama-h30-2-teirei",
    billLabel: "議案第66号　平成30年度笠間市一般会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c91c7d6d-4ba6-50cb-b71b-5b9ab604de9d",
    sessionKey: "kasama-h30-2-teirei",
    billLabel:
      "議案第63号　笠間市地区計画区域内における建築物の制限に関する条例について",
    committee: "建設土木委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "98fdf734-b76f-5c3d-9084-b91927e6ba5d",
    sessionKey: "kasama-h30-2-teirei",
    billLabel: "議案第64号　市道路線の廃止及び認定について",
    committee: "建設土木委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d6872f00-a298-54cd-831a-9bba40c2fac5",
    sessionKey: "kasama-h30-2-teirei",
    billLabel: "議案第66号　平成30年度笠間市一般会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成30年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c8558880-e22a-5b1f-8d5f-58f72b7553d2",
    sessionKey: "kasama-h30-3-teirei",
    billLabel: "議案第67号　動産購入契約の締結について（高規格救急自動車）",
    committee: "総務産業委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "42eef046-a309-5342-a4f5-457d4b8a5aef",
    sessionKey: "kasama-h30-3-teirei",
    billLabel: "議案第69号　平成３０年度笠間市一般会計補正予算（第３号）",
    committee: "総務産業委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "00383edb-9775-5021-aceb-9109c8457032",
    sessionKey: "kasama-h30-3-teirei",
    billLabel: "議案第68号　財産の無償貸付について",
    committee: "教育福祉委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "42eef046-a309-5342-a4f5-457d4b8a5aef",
    sessionKey: "kasama-h30-3-teirei",
    billLabel: "議案第69号　平成３０年度笠間市一般会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0933e657-5092-5f56-977f-2f3bd9bd05de",
    sessionKey: "kasama-h30-3-teirei",
    billLabel:
      "議案第70号　平成３０年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7d3fd17f-b2a1-5f1b-8b8b-b00801c2343b",
    sessionKey: "kasama-h30-3-teirei",
    billLabel:
      "議案第71号　平成３０年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "99835f89-5775-5528-98b4-cdbc6647c06e",
    sessionKey: "kasama-h30-3-teirei",
    billLabel:
      "議案第72号　平成３０年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bb55834b-96da-52e6-b439-df9fb8812283",
    sessionKey: "kasama-h30-3-teirei",
    billLabel:
      "議案第73号　平成３０年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc84d97d-95d7-5ea1-8305-7738e3016910",
    sessionKey: "kasama-h30-3-teirei",
    billLabel: "議案第77号　平成３０年度笠間市立病院事業会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4963175b-1d9d-5d7a-959f-05090268fceb",
    sessionKey: "kasama-h30-3-teirei",
    billLabel:
      "請願第30-1号　教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    committee: "教育福祉委員会",
    source: "平成30年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "42eef046-a309-5342-a4f5-457d4b8a5aef",
    sessionKey: "kasama-h30-3-teirei",
    billLabel: "議案第69号　平成３０年度笠間市一般会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4bac1aee-0e4c-524b-b2e6-6bfecc66ad5c",
    sessionKey: "kasama-h30-3-teirei",
    billLabel:
      "議案第74号　平成３０年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e6416eba-b802-5999-956d-e4eab78274c8",
    sessionKey: "kasama-h30-3-teirei",
    billLabel: "議案第75号　平成３０年度笠間市水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e51d627d-b468-58c7-b3da-a7413d2f4546",
    sessionKey: "kasama-h30-3-teirei",
    billLabel:
      "議案第76号　平成３０年度笠間市公共下水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7d346f7a-50a9-54bb-b7e3-d9ee6c46b8af",
    sessionKey: "kasama-h30-3-teirei",
    billLabel:
      "認定第1号　平成２９年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2554e7c3-29c5-5a02-a78c-1c43a70496bd",
    sessionKey: "kasama-h30-3-teirei",
    billLabel: "認定第2号　平成２９年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "292da581-849e-53c3-9757-8852d08cdd78",
    sessionKey: "kasama-h30-3-teirei",
    billLabel:
      "認定第3号　平成２９年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7cd5b8c1-e03f-5dd8-b57e-c509bb76fd88",
    sessionKey: "kasama-h30-3-teirei",
    billLabel: "認定第4号　平成２９年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "平成30年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f314454d-513e-53ee-a4df-e741a2fa0aa4",
    sessionKey: "kasama-h30-4-teirei",
    billLabel:
      "議案第78号　笠間市議会議員及び笠間市長の選挙における選挙運動用自動車の使用及び選挙運動用ポスターの作成の公費負担に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e25b23b1-bbe9-5dc3-b2b2-6f247811e6d2",
    sessionKey: "kasama-h30-4-teirei",
    billLabel:
      "議案第79号　笠間市地方活力向上地域における固定資産税の特別措置に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ddf8c1f2-2212-5c74-95b1-fdf65320ff96",
    sessionKey: "kasama-h30-4-teirei",
    billLabel:
      "議案第80号　笠間市地域経済牽引事業の促進のための固定資産税の特別措置に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a8ee1639-809c-50c1-8652-d424ebfb2d0f",
    sessionKey: "kasama-h30-4-teirei",
    billLabel: "議案第81号　笠間市福ちゃんの森公園管理運営基金条例について",
    committee: "総務産業委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7b2a5f87-f79a-549a-829a-a824d090cd22",
    sessionKey: "kasama-h30-4-teirei",
    billLabel: "議案第82号　字の区域の変更について",
    committee: "総務産業委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4d0a8a2e-fd04-57fa-9e56-30fbdd77c710",
    sessionKey: "kasama-h30-4-teirei",
    billLabel:
      "議案第83号　指定管理者の指定について（笠間市地域交流センターともべ及び笠間市営友部駅南口自転車駐車場）",
    committee: "総務産業委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d0e8a688-67a5-580d-8c5e-252c8bb9a8ab",
    sessionKey: "kasama-h30-4-teirei",
    billLabel: "議案第84号　指定管理者の指定について（笠間市立つつじ公園）",
    committee: "総務産業委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "657ecb2b-e70f-5644-8433-1bd043056ba6",
    sessionKey: "kasama-h30-4-teirei",
    billLabel: "議案第86号　平成30年度笠間市一般会計補正予算（第４号）",
    committee: "総務産業委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "657ecb2b-e70f-5644-8433-1bd043056ba6",
    sessionKey: "kasama-h30-4-teirei",
    billLabel: "議案第86号　平成30年度笠間市一般会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b5c3bc77-3771-552c-a4ae-86d55fa409fd",
    sessionKey: "kasama-h30-4-teirei",
    billLabel:
      "議案第87号　平成30年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "acda1b76-ac97-5ff7-b915-ec4bb3777610",
    sessionKey: "kasama-h30-4-teirei",
    billLabel:
      "議案第88号　平成30年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9e9478c7-4037-5be4-8546-c8e608e17aef",
    sessionKey: "kasama-h30-4-teirei",
    billLabel: "議案第89号　平成30年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b3ce4f19-4d2e-5c50-8c21-2beeeb76465a",
    sessionKey: "kasama-h30-4-teirei",
    billLabel: "議案第90号　平成30年度笠間市立病院事業会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3939992f-2415-56a9-94a0-824156001316",
    sessionKey: "kasama-h30-4-teirei",
    billLabel: "議案第85号　指定管理者の指定について（かさま歴史交流館井筒屋）",
    committee: "建設土木委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "657ecb2b-e70f-5644-8433-1bd043056ba6",
    sessionKey: "kasama-h30-4-teirei",
    billLabel: "議案第86号　平成30年度笠間市一般会計補正予算（第４号）",
    committee: "建設土木委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1a02d747-e57c-52b8-bf4e-e5bc73340848",
    sessionKey: "kasama-h30-4-teirei",
    billLabel: "議案第91号　平成30年度笠間市水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成30年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ead28907-bc55-5c12-9c43-32cceb3efa5e",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第43号　平成３０年度笠間市一般会計補正予算（第６号）",
    committee: "総務産業委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8ff673d2-1640-59bc-a464-46a1febf2573",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第26号　笠間市職員の勤務時間，休暇等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fa0afb85-82b8-5185-827e-359f467295d8",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第27号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9295a54f-9f7b-5de1-9ae2-ac6016dff037",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第28号　笠間市職員の給与に関する条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bcd2d546-3c2f-58a7-88b6-b5d78ecd6d67",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第29号　笠間市職員の特殊勤務手当に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "04ffc78f-fc36-50c3-8c1a-696e2edddeea",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第30号　笠間市空家等対策協議会設置条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "aebf7ff2-7e78-5daa-8c0a-1e246c53383c",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第31号　行政手続における特定の個人を識別するための番号の利用等に関する法律に基づく個人番号の利用及び特定個人情報の提供に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ecf85e35-0c30-57b6-ab34-c99a6a342ac3",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第33号　笠間市土砂等による土地の埋立て等の規制に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b4bc5e5a-bf1d-5b08-9ef2-438736b4527a",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第40号　笠間市自転車の安全利用に関する条例について",
    committee: "総務産業委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d81d3e39-922c-5ca8-9569-6697f659e15a",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第41号　笠間市森林環境整備基金条例について",
    committee: "総務産業委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "184cac7f-873f-57cb-836b-ecfe39493770",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第42号　公の施設の広域利用に関する協議について",
    committee: "総務産業委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ead28907-bc55-5c12-9c43-32cceb3efa5e",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第43号　平成３０年度笠間市一般会計補正予算（第６号）",
    committee: "教育福祉委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "35aef5ed-da96-5f9e-b7b0-95d6ffb1e231",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第44号　平成３０年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2e01ac0f-416f-507a-b38c-ff306238f0d3",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第45号　平成３０年度笠間市後期高齢者医療特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2d41f56f-9a86-5812-a5aa-01f92d972c7f",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第46号　平成３０年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "540a9a03-cbef-5dfd-a19c-e5a7bac348c9",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第48号　平成３０年度笠間市立病院事業会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4b88db55-41a1-509a-9d55-26f2ba8fbf67",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第34号　笠間市災害弔慰金の支給等に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e1a30e11-c126-51a1-b481-ba40908312ec",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第35号　笠間市放課後児童健全育成事業の設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1466fec9-0096-584f-80c7-9ef950ae0291",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第36号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ec891a14-5d51-5f04-bb79-218a413128c3",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第37号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "702532fd-b8b0-5dac-8f85-3cf985590e2e",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第38号　笠間市立幼保連携型認定こども園の設置及び管理等に関する条例を廃止する条例について",
    committee: "教育福祉委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dd218319-7dee-5aea-aff2-17e4b9944f73",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第39号　笠間市生涯学習振興基金条例を廃止する条例について",
    committee: "教育福祉委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b3806081-4133-5a73-aaf2-69d7dec1d739",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "陳情第30-5号　「医師養成定員を減らす政府方針の見直しを求める意見書」を国に提出することを求める陳情書",
    committee: "教育福祉委員会",
    source: "平成31年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "ead28907-bc55-5c12-9c43-32cceb3efa5e",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第43号　平成３０年度笠間市一般会計補正予算（第６号）",
    committee: "建設土木委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3d3d410a-f6fc-5f47-bd5e-175a7fa150cd",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第47号　平成３０年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5224b07b-e168-5572-a80a-d74cfc03850e",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第49号　平成３０年度笠間市水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "32192c50-b206-5215-a138-a4f5d3554311",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第50号　平成３０年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "35c675dd-e1db-5578-b61e-9b4c7baf10fc",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第51号　平成３０年度笠間市公共下水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "53e4ff30-1ca4-5eb7-beb9-84da477db939",
    sessionKey: "kasama-h31-1-teirei",
    billLabel:
      "議案第32号　笠間市布設工事監督者の配置基準及び資格基準並びに水道技術管理者の資格基準に関する条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0b840aee-eaad-50c8-9f4d-fc5aa8179eed",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第52号　平成３１年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "85e7a193-9ba5-5dba-846d-8144b180b6ee",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第53号　平成３１年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6d338409-1882-5c26-a7f7-9ca0c13d3284",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第54号　平成３１年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "99962d69-1f75-5721-b90c-eab4eea1155f",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第55号　平成３１年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3fe30db1-5529-5a68-a5e9-dcf03da51730",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第56号　平成３１年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d910550d-b14e-54cc-8e39-1dd19b6b0a8c",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第57号　平成３１年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5626d03a-51f7-5add-965d-1b64987d4df2",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第58号　平成３１年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c9a67e5a-c68d-53b7-aebf-7ebf2dec4733",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第59号　平成３１年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2469462f-acc0-5c26-8a89-cff7c3aee580",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第60号　平成３１年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ae950339-dbfd-57e5-9626-1ff134ec338f",
    sessionKey: "kasama-h31-1-teirei",
    billLabel: "議案第61号　平成３１年度笠間市公共下水道事業会計予算",
    committee: "予算特別委員会",
    source:
      "平成31年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "02ac1899-8775-58a2-9de3-66044eb7325b",
    sessionKey: "kasama-r1-2-teirei",
    billLabel:
      "議案第67号　動産購入契約の締結について（消防団消防ポンプ自動車購入）",
    committee: "総務産業委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ff8bef71-2195-5def-9da1-dadd2627e344",
    sessionKey: "kasama-r1-2-teirei",
    billLabel: "議案第68号　令和元年度笠間市一般会計補正予算（第１号）",
    committee: "総務産業委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "be41ae1d-cf73-5f0f-8519-d497c7588128",
    sessionKey: "kasama-r1-2-teirei",
    billLabel:
      "議案第63号　笠間市保育料に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "694831ec-41a3-5c67-b31f-4d1dd3a84b73",
    sessionKey: "kasama-r1-2-teirei",
    billLabel: "議案第64号　笠間市介護保険条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8cedf7b3-f3b0-55e2-b652-1fe35ee5c185",
    sessionKey: "kasama-r1-2-teirei",
    billLabel:
      "議案第65号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ff8bef71-2195-5def-9da1-dadd2627e344",
    sessionKey: "kasama-r1-2-teirei",
    billLabel: "議案第68号　令和元年度笠間市一般会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "16cb7c83-b20c-5842-b436-b488d2a2434a",
    sessionKey: "kasama-r1-2-teirei",
    billLabel:
      "議案第69号　令和元年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "62f13922-3f62-5d22-bbec-528a28bcf342",
    sessionKey: "kasama-r1-2-teirei",
    billLabel: "議案第70号　令和元年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "75ee6de7-29f9-5c16-a7ee-a5c3e4babbac",
    sessionKey: "kasama-r1-2-teirei",
    billLabel: "議案第72号　令和元年度笠間市立病院事業会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dcd5c907-3b84-5995-8489-488d33a0918d",
    sessionKey: "kasama-r1-2-teirei",
    billLabel:
      "議案第75号　工事請負契約の締結について（友部第二中学校校舎改修工事）",
    committee: "教育福祉委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c577e1ce-e5a4-5935-9b64-6c567bfe2768",
    sessionKey: "kasama-r1-2-teirei",
    billLabel: "議案第66号　市道路線の廃止及び認定について",
    committee: "建設土木委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ff8bef71-2195-5def-9da1-dadd2627e344",
    sessionKey: "kasama-r1-2-teirei",
    billLabel: "議案第68号　令和元年度笠間市一般会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6f615914-3de5-5e91-b7d6-d9d0371eeb25",
    sessionKey: "kasama-r1-2-teirei",
    billLabel:
      "議案第71号　令和元年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ab78001c-ada6-596b-bd23-6698cd691576",
    sessionKey: "kasama-r1-2-teirei",
    billLabel: "議案第73号　令和元年度笠間市水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0c2e155f-c1e9-580f-baee-d92ae16d6559",
    sessionKey: "kasama-r1-2-teirei",
    billLabel:
      "議案第74号　令和元年度笠間市公共下水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source:
      "令和元年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c0532438-90a6-5d40-842d-76d125821753",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "議案第76号　笠間市手数料条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "43fb48db-a67b-5366-b8a2-c41b2d4bac0b",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "議案第77号　笠間市税条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8b1da11c-eecf-549d-87a0-380b33f824e4",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "議案第78号　笠間市印鑑条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8e74b713-4be4-5268-a177-6d2879f8ec2e",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "議案第80号　笠間市消防団ほう賞基金条例を廃止する条例について",
    committee: "総務産業委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6de28b82-7f8e-551e-b68a-b0e1fd70a475",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "議案第81号　笠間市手数料条例の特例に関する条例について",
    committee: "総務産業委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ae80f9ab-3557-5614-9c8b-a0eafcdeb4f0",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "議案第83号　令和元年度笠間市一般会計補正予算（第２号）",
    committee: "総務産業委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "949d688f-0b60-5ac8-8fe5-0543d95dc8ce",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "請願第1-2号　東海第二原子力発電所再稼動に反対する意見書提出を求める請願書",
    committee: "総務産業委員会",
    source: "令和元年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "eb107c20-bdd0-5239-a738-d4ae7221ae54",
    sessionKey: "kasama-r1-3-teirei",
    billLabel:
      "議案第79号　笠間市教育・保育の実施に関する条例を廃止する条例について",
    committee: "教育福祉委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "52d093ee-d6d2-5d8a-9f6a-156226daac44",
    sessionKey: "kasama-r1-3-teirei",
    billLabel:
      "議案第82号　工事請負契約の締結について（みなみ学園義務教育学校整備工事）",
    committee: "教育福祉委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ae80f9ab-3557-5614-9c8b-a0eafcdeb4f0",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "議案第83号　令和元年度笠間市一般会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5c0cc420-2efe-5b18-868a-53da238b0e59",
    sessionKey: "kasama-r1-3-teirei",
    billLabel:
      "議案第84号　令和元年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a93ff49e-e726-5126-ae10-a843b71b0216",
    sessionKey: "kasama-r1-3-teirei",
    billLabel:
      "議案第85号　令和元年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "86357780-0644-5578-b4b0-42be616ef903",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "議案第86号　令和元年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ed57d4cd-3fe8-5fea-ab2a-efec7482af38",
    sessionKey: "kasama-r1-3-teirei",
    billLabel:
      "議案第87号　令和元年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fde3299d-636a-5cba-87e8-66688711a786",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "議案第89号　令和元年度笠間市立病院事業会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3c991f8c-a261-5e23-ad55-5dcfe7ecc2b1",
    sessionKey: "kasama-r1-3-teirei",
    billLabel:
      "請願第01-1号　教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    committee: "教育福祉委員会",
    source: "令和元年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "ae80f9ab-3557-5614-9c8b-a0eafcdeb4f0",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "議案第83号　令和元年度笠間市一般会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2f76477b-389d-59c6-b40f-6b132bbfae68",
    sessionKey: "kasama-r1-3-teirei",
    billLabel:
      "議案第88号　令和元年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bad881ef-3332-5096-abc2-cd109ba009f4",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "議案第90号　令和元年度笠間市水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "016fbf70-f47b-5232-b69a-e20c695a4937",
    sessionKey: "kasama-r1-3-teirei",
    billLabel:
      "議案第91号　令和元年度笠間市公共下水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fd7bbcfb-7503-576f-a1d5-cdca69ea3465",
    sessionKey: "kasama-r1-3-teirei",
    billLabel:
      "認定第1号　平成３０年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "08fa3ddb-cdb7-5388-acd2-952dae421346",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "認定第2号　平成３０年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c7378f61-1d37-5bff-9ae0-dfc84ea6f8d6",
    sessionKey: "kasama-r1-3-teirei",
    billLabel: "認定第3号　平成３０年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c1a49bf5-95c7-59a0-af3c-7be2a7c3d505",
    sessionKey: "kasama-r1-3-teirei",
    billLabel:
      "認定第4号　平成３０年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6fc9863f-e1c3-5cf1-b6a6-16020ad06252",
    sessionKey: "kasama-r1-3-teirei",
    billLabel:
      "認定第5号　平成３０年度笠間市公共下水道事業会計決算認定について",
    committee: "決算特別委員会",
    source:
      "令和元年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "085d9b9a-9198-503b-8f70-f9efe099f647",
    sessionKey: "kasama-r1-1-rinji",
    billLabel: "議案第92号　工事請負契約の締結について（本所改修工事）",
    committee: "総務産業委員会",
    source:
      "令和元年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7b9ac4b5-4ec2-51f7-81e6-5843a61d1b4e",
    sessionKey: "kasama-r1-1-rinji",
    billLabel:
      "議案第95号　動産購入契約の変更について（消防団消防ポンプ自動車購入）",
    committee: "総務産業委員会",
    source:
      "令和元年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dd03f4e9-301d-5fbc-babc-a2e16c375659",
    sessionKey: "kasama-r1-1-rinji",
    billLabel: "議案第96号　令和元年度笠間市一般会計補正予算（第３号）",
    committee: "総務産業委員会",
    source:
      "令和元年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6dec4083-65d6-5011-9cae-0768e712a2df",
    sessionKey: "kasama-r1-1-rinji",
    billLabel:
      "議案第93号　工事請負契約の変更について（友部第二中学校校舎改修工事）",
    committee: "教育福祉委員会",
    source:
      "令和元年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cb066c69-7d23-564e-a9f6-39673c6781fa",
    sessionKey: "kasama-r1-1-rinji",
    billLabel:
      "議案第94号　工事請負契約の変更について（みなみ学園義務教育学校整備工事）",
    committee: "教育福祉委員会",
    source:
      "令和元年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a0f61494-16cb-58ad-ae11-8b9c27a72804",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第97号　笠間市職員の給与に関する条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2eace366-2593-5610-9b6d-a631a1e765ad",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第98号　北山公園の設置及び管理に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "30797f1d-c943-596b-a4a5-f4bb9a4b1854",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第100号　あたご天狗の森スカイロッジの設置，管理及び運営に関する条例を廃止する条例について",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "62c1d6b7-00bc-58a4-b485-308760f3af3d",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第101号　笠間市会計年度任用職員の給与及び費用弁償に関する条例について",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4bdb2375-3705-5ef6-a743-fe65c2b010c0",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第102号　地方公務員法及び地方自治法の一部を改正する法律の施行に伴う関係条例の整備に関する条例について",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2c2b2117-dfa3-56ff-ab61-9c8e74fda086",
    sessionKey: "kasama-r1-4-teirei",
    billLabel: "議案第103号　字の区域の変更について",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5549ae15-4ec3-5451-a59b-e29d1ac91f51",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第104号　指定管理者の指定について（笠間市地域交流センターいわま）",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4275b667-6135-5a0e-b8d7-b24a7609184c",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第105号　指定管理者の指定について（笠間駅北口自転車駐車場）",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c4eaf924-8cae-57e0-94a4-9632bfdf94bb",
    sessionKey: "kasama-r1-4-teirei",
    billLabel: "議案第106号　指定管理者の指定について（笠間駅北口駐車場）",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f23e179c-af72-5783-9aa5-8b0d9d158e63",
    sessionKey: "kasama-r1-4-teirei",
    billLabel: "議案第107号　指定管理者の指定について（稲田駅前自転車駐車場）",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "22da27d0-596d-5f4e-b829-2fd1d64c33fc",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第108号　指定管理者の指定について（稲田駅前駐車場及び福原駅前駐車場）",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d88dd92f-879d-5183-86b1-1bee7a800fd0",
    sessionKey: "kasama-r1-4-teirei",
    billLabel: "議案第110号　笠間・水戸環境組合の解散について",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6972e299-ece3-5322-b6c4-ddef1941cbc2",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第111号　笠間・水戸環境組合の解散に伴う財産等の処分について",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ac672efe-20dc-5ffa-bb05-8ef00470f40d",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第112号　笠間市等公平委員会規約の一部変更に関する協議について",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "635d197d-1bca-5cc9-ae6a-ffdae8ac8683",
    sessionKey: "kasama-r1-4-teirei",
    billLabel: "議案第113号　令和元年度笠間市一般会計補正予算（第４号）",
    committee: "総務産業委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "22bae5b6-596f-590c-a217-8de266c18b7c",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "請願第1-3号　白タク行為の容認を旨とした規制改革の自粛を求める意見書に関する請願書",
    committee: "総務産業委員会",
    source: "令和元年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "deea25a3-11d4-5a4a-92ed-5b72b81039a0",
    sessionKey: "kasama-r1-4-teirei",
    billLabel: "議案第109号　指定管理者の指定について（笠間市児童館）",
    committee: "教育福祉委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "635d197d-1bca-5cc9-ae6a-ffdae8ac8683",
    sessionKey: "kasama-r1-4-teirei",
    billLabel: "議案第113号　令和元年度笠間市一般会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e6de0b19-912f-5b07-8dde-72357eb1acb1",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第114号　令和元年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3fa9e83b-a510-58a8-b0cc-005d70444b1c",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第115号　令和元年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ba7348d6-7ebf-5079-a21e-34898c385018",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第116号　令和元年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "be50164d-9636-5248-bd29-a53d91b5e1ad",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第117号　令和元年度笠間市介護サービス事業特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "52724092-98c9-58f0-bd97-3242bdf35973",
    sessionKey: "kasama-r1-4-teirei",
    billLabel: "議案第119号　令和元年度笠間市立病院事業会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "87cb28cc-0a1e-576f-8367-c8dc0a27a335",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第99号　笠間市水道事業の設置等に関する条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "635d197d-1bca-5cc9-ae6a-ffdae8ac8683",
    sessionKey: "kasama-r1-4-teirei",
    billLabel: "議案第113号　令和元年度笠間市一般会計補正予算（第４号）",
    committee: "建設土木委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4d0f2ca4-44ce-5296-a973-2d5600305100",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第118号　令和元年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "442b15fd-e5d8-5e93-a0a4-458464d5573c",
    sessionKey: "kasama-r1-4-teirei",
    billLabel: "議案第120号　令和元年度笠間市水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9c97264c-d483-5634-942c-62c600731e8b",
    sessionKey: "kasama-r1-4-teirei",
    billLabel:
      "議案第121号　令和元年度笠間市公共下水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source:
      "令和元年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cd1bd3aa-981e-5c59-912a-3d8f3f17cf51",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第15号　令和元年度笠間市一般会計補正予算（第５号）",
    committee: "総務産業委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "da3e24ac-55ab-5808-8c03-ecfb64049984",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第1号　笠間市職員の特殊勤務手当に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b41b84c3-3986-5643-9d3f-63c6a39afdc0",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第2号　笠間市印鑑条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ec0f4cab-3f40-57a7-b357-29c46d9d1428",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第3号　笠間市土砂等による土地の埋立て等の規制に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bf6120a5-14a6-5be4-91ff-317659f4d6c4",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第4号　笠間市土採取事業規制条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "56d9749e-03d4-58d1-a884-d442e1068228",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第5号　笠間市廃棄物の減量及び処理に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "db469758-9f2b-5783-9191-c993f5b8019f",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第10号　笠間市東日本大震災支援金に関する基金条例を廃止する条例について",
    committee: "総務産業委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a988633e-1126-5c9b-a909-ac7daf7c17c4",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第11号　笠間市一般廃棄物処理施設の設置及び管理に関する条例について",
    committee: "総務産業委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "01c2201d-7a29-5b79-aaf9-d22c3c2b5040",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第12号　笠間市ゆかいふれあいセンターの設置及び管理に関する条例について",
    committee: "総務産業委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "24385719-b355-5d2c-8a50-4bd448616c6a",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第13号　笠間市が設置する一般廃棄物処理施設に係る生活環境影響調査結果の縦覧等の手続に関する条例について",
    committee: "総務産業委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f4545251-011d-5fb5-bfbf-3a4b276183b0",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第14号　公の施設の広域利用に関する協議について",
    committee: "総務産業委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cd1bd3aa-981e-5c59-912a-3d8f3f17cf51",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第15号　令和元年度笠間市一般会計補正予算（第５号）",
    committee: "教育福祉委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "d34a043c-c483-55b5-a4f0-6267d23ba4d5",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第16号　令和元年度笠間市国民健康保険特別会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "6581ada1-fa89-5722-9c20-61dfa7fa2824",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第17号　令和元年度笠間市後期高齢者医療特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "619be830-f725-5d24-9de0-9aa1e96a856e",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第18号　令和元年度笠間市介護保険特別会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "a098ea9b-280e-5d57-8a07-af4d331beac2",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第19号　令和元年度笠間市介護サービス事業特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "506d710b-648a-59a7-b4fb-10f79b3d188d",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第21号　令和元年度笠間市立病院事業会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "c911b8d9-1937-5708-bfff-e98325786361",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第6号　笠間市地域福祉センターの設置及び管理に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fcaca9a6-1e1e-59aa-99d6-eb42b30d9357",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第7号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cd1bd3aa-981e-5c59-912a-3d8f3f17cf51",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第15号　令和元年度笠間市一般会計補正予算（第５号）",
    committee: "建設土木委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "4a2ed015-4368-5800-9a8e-ac389debc667",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第20号　令和元年度笠間市農業集落排水事業特別会計補正予算（第４号）",
    committee: "建設土木委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "418fcea4-9859-5460-a665-ce6d2d46f651",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第22号　令和元年度笠間市水道事業会計補正予算（第４号）",
    committee: "建設土木委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "200f3ed5-c286-5f5d-9f2e-6d9d66adf1a7",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第23号　令和元年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "4563ecd2-e653-5aca-865e-074b3f1b5eca",
    sessionKey: "kasama-r2-1-teirei",
    billLabel:
      "議案第24号　令和元年度笠間市公共下水道事業会計補正予算（第４号）",
    committee: "建設土木委員会",
    source: "令和2年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "2e0b3f5f-5603-59c0-946d-051857bc616c",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第8号　笠間市営住宅管理条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1b193395-53a6-5967-898c-399e5b306c93",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第9号　笠間市水道事業給水条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bd730fc1-e4cb-5c79-b106-61ee6c7161b2",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第25号　令和２年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "65e3bedd-597b-5e47-ae02-3f1e76dd6cb7",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第26号　令和２年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ab3d4985-22f6-5c34-831d-727d00b74a8a",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第27号　令和２年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fe066079-42ff-521a-856d-63c720e7cdbf",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第28号　令和２年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "425afbbc-4167-554d-98b1-f3a2d60b201f",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第29号　令和２年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f2c085c2-bc2e-57d5-b304-2200abe75182",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第30号　令和２年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "37e043b3-ba2a-5d20-9c28-061de89388a0",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第31号　令和２年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "019413a3-6751-5d4d-8add-9f906abf262d",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第32号　令和２年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "86d5aad5-ee2f-5541-88a5-dec305539f83",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第33号　令和２年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "33998396-c76a-55e2-baf1-4c6a69003b4b",
    sessionKey: "kasama-r2-1-teirei",
    billLabel: "議案第34号　令和２年度笠間市公共下水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和2年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6e9ff26e-2232-5b44-82d6-7b37ea45a78a",
    sessionKey: "kasama-r2-1-rinji",
    billLabel: "議案第35号　笠間の陶炎祭出展者貸付金貸付条例について",
    committee: "総務産業委員会",
    source: "令和2年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cc4affc9-af5a-569b-8a75-e55b4feaf961",
    sessionKey: "kasama-r2-1-rinji",
    billLabel: "議案第36号　令和２年度笠間市一般会計補正予算（第１号）",
    committee: "総務産業委員会",
    source: "令和2年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "09e17576-e89a-53a8-986c-5e39e4b45705",
    sessionKey: "kasama-r2-2-teirei",
    billLabel:
      "議案第43号　笠間市職員の分限に関する手続及び効果に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0f7a5db6-0d8a-53a1-af77-20a646d976b3",
    sessionKey: "kasama-r2-2-teirei",
    billLabel:
      "議案第44号　笠間市の特別職の職員で常勤のものの給与及び旅費に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "241710e0-61f9-58a2-994a-fdfd7cb8736a",
    sessionKey: "kasama-r2-2-teirei",
    billLabel:
      "議案第45号　笠間市職員の特殊勤務手当に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "859eac55-ceaa-517c-a16c-f9f1c42adb0b",
    sessionKey: "kasama-r2-2-teirei",
    billLabel:
      "議案第51号　工事請負契約の締結について（防災行政無線デジタル化整備工事）",
    committee: "総務産業委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b67c07e3-fad3-5e29-8d64-e653f20c6a9b",
    sessionKey: "kasama-r2-2-teirei",
    billLabel:
      "議案第53号　動産購入契約の締結について（はしご付消防自動車購入）",
    committee: "総務産業委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "49067a13-94c5-567e-8dc2-2297b91f33fd",
    sessionKey: "kasama-r2-2-teirei",
    billLabel: "議案第54号　損害賠償の額を定めることについて",
    committee: "総務産業委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cd21fec0-6b71-5843-9770-8ea15e3f5935",
    sessionKey: "kasama-r2-2-teirei",
    billLabel: "議案第55号　令和２年度笠間市一般会計補正予算（第４号）",
    committee: "総務産業委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "23e13487-edbf-5229-870c-9cb2c541a627",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "陳情第2-1号　国に対し、「刑事訴訟法の再審規定（再審法）の改正を求める意見書」の提出を求める陳情書",
    committee: "総務産業委員会",
    source: "令和2年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "a9e8c77b-c960-5001-a45e-1999e65ece6f",
    sessionKey: "kasama-r2-2-teirei",
    billLabel: "議案第46号　笠間市介護保険条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "26fcc39b-66ad-5593-bf3e-6d2d665c30d1",
    sessionKey: "kasama-r2-2-teirei",
    billLabel:
      "議案第47号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "399c12ab-44b8-5fc5-9d90-9091ca669487",
    sessionKey: "kasama-r2-2-teirei",
    billLabel:
      "議案第48号　笠間市後期高齢者医療に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cd21fec0-6b71-5843-9770-8ea15e3f5935",
    sessionKey: "kasama-r2-2-teirei",
    billLabel: "議案第55号　令和２年度笠間市一般会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b6beaed6-2af0-5d67-a441-73e2efd7290e",
    sessionKey: "kasama-r2-2-teirei",
    billLabel: "議案第56号　令和２年度笠間市立病院事業会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f681db9d-316c-5e1e-95a9-3e355ddbfc94",
    sessionKey: "kasama-r2-2-teirei",
    billLabel:
      "議案第49号　笠間市立地適正化計画における建築等の届出等に関する条例について",
    committee: "建設土木委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c7f09be9-4fbf-5e64-ac9b-0d6808e5cc29",
    sessionKey: "kasama-r2-2-teirei",
    billLabel: "議案第50号　市道路線の廃止及び認定について",
    committee: "建設土木委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "80f3eb45-852c-5e6e-8064-1433379ebc64",
    sessionKey: "kasama-r2-2-teirei",
    billLabel:
      "議案第52号　工事請負契約の締結について（橋梁上部工事（仮称北山橋））",
    committee: "建設土木委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cd21fec0-6b71-5843-9770-8ea15e3f5935",
    sessionKey: "kasama-r2-2-teirei",
    billLabel: "議案第55号　令和２年度笠間市一般会計補正予算（第４号）",
    committee: "建設土木委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8dfcbd99-b017-509d-a1f9-87b444e2b9a6",
    sessionKey: "kasama-r2-2-teirei",
    billLabel: "議案第57号　令和２年度笠間市水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3f91571e-2b0d-5691-9d72-374f832a56f9",
    sessionKey: "kasama-r2-2-teirei",
    billLabel:
      "議案第58号　令和２年度笠間市公共下水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和2年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "42badce4-49a1-52ce-90d8-99551628d873",
    sessionKey: "kasama-r2-3-rinji",
    billLabel: "議案第59号　令和２年度笠間市一般会計補正予算（第６号）",
    committee: "総務産業委員会",
    source: "令和2年第3回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "42badce4-49a1-52ce-90d8-99551628d873",
    sessionKey: "kasama-r2-3-rinji",
    billLabel: "議案第59号　令和２年度笠間市一般会計補正予算（第６号）",
    committee: "教育福祉委員会",
    source: "令和2年第3回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "42badce4-49a1-52ce-90d8-99551628d873",
    sessionKey: "kasama-r2-3-rinji",
    billLabel: "議案第59号　令和２年度笠間市一般会計補正予算（第６号）",
    committee: "建設土木委員会",
    source: "令和2年第3回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a1aa7f31-ca8d-59f9-b605-53c65ec7cd5e",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "議案第61号　道の駅かさまの設置及び管理に関する条例について",
    committee: "総務産業委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2f96ea6e-81d6-5e82-9a4c-5ef7e57a11a6",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "議案第62号　笠間市地方創生拠点整備基金条例について",
    committee: "総務産業委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f5f7c77c-9dc6-5402-bf18-992da18fd45b",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "議案第63号　工事請負契約の締結について（道の駅建設工事）",
    committee: "総務産業委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9816b033-3755-5294-8d58-5891c7024b4e",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "議案第64号　財産処分について",
    committee: "総務産業委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "afadf292-568c-5864-b62a-a3fca518b407",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "議案第65号　令和２年度笠間市一般会計補正予算（第７号）",
    committee: "総務産業委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5f445141-fd8b-5a13-92b0-fda45f3ef8ee",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "陳情第2-2号　新型コロナウイルス感染症の影響に伴う地方財政の急激な悪化に対し地方税財源の確保を求める意見書の提出について",
    committee: "総務産業委員会",
    source: "令和2年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "17b5cbbd-e726-5b30-811d-bb3b8b3466eb",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "議案第60号　笠間市特定教育・保育施設及び特定地域型保育事業の運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "afadf292-568c-5864-b62a-a3fca518b407",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "議案第65号　令和２年度笠間市一般会計補正予算（第７号）",
    committee: "教育福祉委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "81877037-fcb4-5cc9-8c07-e475d3fb0ce1",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "議案第66号　令和２年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cf397543-f803-5ef8-81a4-61403edc2001",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "議案第67号　令和２年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3353ff81-5b04-5c88-b431-fd5e83011d23",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "議案第68号　令和２年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1239f28c-7182-5131-bccf-26db5bdc9b21",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "議案第69号　令和２年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "18cd2bf3-7a58-5d7e-aa90-0e3165d04560",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "議案第71号　令和２年度笠間市立病院事業会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4a485020-70e8-54d3-805e-5ba7e4fe7a58",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "請願第2-1号　教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    committee: "教育福祉委員会",
    source: "令和2年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "afadf292-568c-5864-b62a-a3fca518b407",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "議案第65号　令和２年度笠間市一般会計補正予算（第７号）",
    committee: "建設土木委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c49d0724-c225-5f88-9359-6ec9e8afee68",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "議案第70号　令和２年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "882076ec-9d0d-52aa-bca7-746afca86fa9",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "議案第72号　令和２年度笠間市水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b17f9f7c-683d-58bd-afd4-e61ec02c8bfe",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "議案第73号　令和２年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cd2a8375-8694-5abd-949c-9e0d944789fd",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "議案第74号　令和２年度笠間市公共下水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3d26e062-f559-58de-916a-b1ccce8787bf",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "認定第1号　令和元年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e9e30afd-e3c6-5245-ad5a-6f84fde61e8e",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "認定第2号　令和元年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d675933d-8807-53ba-9742-138d3cda318d",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "認定第3号　令和元年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "617dcd36-372c-58fc-a5a2-cad7539839e9",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "認定第4号　令和元年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3411dd79-081b-5787-8bd1-d1c2548d30b2",
    sessionKey: "kasama-r2-3-teirei",
    billLabel: "認定第5号　令和元年度笠間市公共下水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4d79cce7-627b-5e6a-b42b-ae37285c32b9",
    sessionKey: "kasama-r2-3-teirei",
    billLabel:
      "認定第6号　令和元年度笠間・水戸環境組合一般会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source: "令和2年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f9991245-a91e-5944-9e27-94cdd8b30f7b",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第77号　笠間市地球温暖化防止等事業基金条例を廃止する条例について",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "77b6a09b-916d-5ac4-b613-1ee14264eb3e",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第78号　笠間の陶炎祭出展者貸付金貸付条例を廃止する条例について",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c89e3dce-2944-502a-acd2-c51d0933b38b",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第79号　笠間市職員の修学部分休業に関する条例について",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c99ad1ff-6d33-5dd2-ab61-f85c18dc1514",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第80号　笠間市職員の自己啓発等休業に関する条例について",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "425ce04c-c54b-5175-9e3e-2ad6d1f0a182",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第81号　笠間市職員の配偶者同行休業に関する条例について",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bdcfc632-ed6a-532e-93ec-72b7a97eec5c",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第82号　笠間市廃棄物処理推進基金条例について",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2b2b679e-d4d1-542d-86b1-09469e3b336b",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第85号　指定管理者の指定について（笠間市ゆかいふれあいセンター）",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a1f1bc74-fc6a-52a4-ab0e-b8204c62d451",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第86号　指定管理者の指定について（笠間クラインガルテン）",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c81e81a0-8e89-58f5-9688-10e5a8b7b2f4",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第87号　指定管理者の指定について（北山公園）",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6fd6fac9-55b4-570c-8f95-02ab3a1f9a6f",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第88号　指定管理者の指定について（道の駅かさま）",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ddc4f66e-008f-5ba5-ac71-e5ea90e544da",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第93号　令和２年度笠間市一般会計補正予算（第９号）",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "072a4803-358b-5781-82b7-270b17aa06a9",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "請願第2-2号　ＪＲ水戸線ワンマン化に伴う安全対策の実施に関する要望決議等の採択を求める請願書",
    committee: "総務産業委員会",
    source: "令和2年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "fc2c7bfb-5587-5130-ad4d-0cfab0cc6a69",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第90号　動産購入契約の締結について（笠間市立学校タブレット端末（iPad）購入）",
    committee: "教育福祉委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "650bb6b5-63e0-5b01-9087-9b0324cb48ce",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第91号　動産購入契約の締結について（笠間市立学校タブレット端末（Chromebook）購入）",
    committee: "教育福祉委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ddc4f66e-008f-5ba5-ac71-e5ea90e544da",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第93号　令和２年度笠間市一般会計補正予算（第９号）",
    committee: "教育福祉委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ede98332-f807-5cf2-9136-5b4aa91e6498",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第94号　令和２年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "711bf61a-2625-533d-9666-a45067f8b77c",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第95号　令和２年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2747a979-282b-5aa4-86b6-4fb9ae663116",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第96号　令和２年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b0864c82-d668-504b-acf3-4c8e2eb90188",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第97号　令和２年度笠間市介護サービス事業特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8237568b-95a1-5dc2-8bc4-414619ca3d1b",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第99号　令和２年度笠間市立病院事業会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c638719d-f308-5dfd-94d5-fcc7e6669fda",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "陳情第2-3号　国の責任による「20人学級」を展望した少人数学級の前進を求める陳情",
    committee: "教育福祉委員会",
    source: "令和2年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "158dfc8b-9bc3-5f19-8eae-0000da7de919",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第83号　笠間芸術の森公園スケートパーク管理条例について",
    committee: "建設土木委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1d85dfdc-0749-586b-aa73-455e4464f50a",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第84号　市道路線の廃止及び認定について",
    committee: "建設土木委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3e03367c-a703-5c22-a4cf-bd7d2f3b11a1",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第89号　指定管理者の指定について（笠間芸術の森公園スケートパーク）",
    committee: "建設土木委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5b516fef-a729-51a7-a9ec-1b2c1e28994d",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第92号　汚泥焼却炉施設等の建設及び維持管理に関する事務の委託に関する規約の変更について",
    committee: "建設土木委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ddc4f66e-008f-5ba5-ac71-e5ea90e544da",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第93号　令和２年度笠間市一般会計補正予算（第９号）",
    committee: "建設土木委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "69544efa-3389-566d-85a2-f569b3b0c4c8",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第98号　令和２年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1d15fe06-cfaf-53c1-a461-32abe9c12020",
    sessionKey: "kasama-r2-4-teirei",
    billLabel: "議案第100号　令和２年度笠間市水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "747138e2-f3f6-5011-b2c2-ac7ffff596ce",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第101号　令和２年度笠間市工業用水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cc19f763-8716-50fc-9cda-f29964b845e7",
    sessionKey: "kasama-r2-4-teirei",
    billLabel:
      "議案第102号　令和２年度笠間市公共下水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和2年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc715bfc-14f3-573e-80c9-facf9970eb78",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第29号　令和２年度笠間市一般会計補正予算（第１２号）",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e59e3776-ed97-5a0f-9785-b212ddb7ae29",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第7号　笠間市行政組織条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc6ceb76-6c57-51a4-b461-3aa8418be7f1",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第8号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "237bce00-d915-55a0-b346-c3e0818bb0a8",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第9号　笠間市の特別職の職員で常勤のものの給与及び旅費に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9cce74cc-3879-5b59-9180-3d012ee18093",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第10号　笠間市職員の特殊勤務手当に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6d4ed7c9-e172-538d-8a81-68eb7891840c",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第11号　笠間市議会議員及び笠間市長の選挙における選挙運動用自動車の使用及び選挙運動用ポスターの作成の公費負担に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "956e6684-738f-5292-b823-847a436c73ac",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第12号　笠間市産業活動の活性化及び雇用機会の創出のための固定資産税の特別措置に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3b799df7-74ea-51cf-9dd1-4668bb3c6b5e",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第22号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a5468aae-3092-56cf-8ea4-89215b80633f",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第23号　笠間市復興まちづくり基金条例を廃止する条例について",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9da09940-439c-5e74-81a7-4dd687dab91e",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第24号　笠間市庁舎建設基金条例を廃止する条例について",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "98ddd449-647e-5ce4-8ea7-039fccd76189",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第28号　動産購入契約の締結について（新型コロナウイルス感染症対策高規格救急自動車購入）",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc6e2cbc-1753-5386-8400-7965d93182ee",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "請願第3-1号　「最低賃金の大幅引き上げと中小企業支援策の拡充を求める意見書」採択の請願書",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "2c003663-4267-5a1c-86f6-d338e97a070d",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "陳情第3-1号　トンネルじん肺根絶の抜本的な対策を求める意見書の提出に関する陳情",
    committee: "総務産業委員会",
    source: "令和3年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "fc715bfc-14f3-573e-80c9-facf9970eb78",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第29号　令和２年度笠間市一般会計補正予算（第１２号）",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3fc94af4-aaa7-5781-b5f0-f2e783f538d7",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第30号　令和２年度笠間市国民健康保険特別会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f03813de-6cd0-5fe2-82d7-d148ee70a9f7",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第31号　令和２年度笠間市後期高齢者医療特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d85dcce1-8615-5c2f-84fa-c0547f03c7c5",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第32号　令和２年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d22576dd-9f5a-51a2-bfb3-0abcff4d5e17",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第33号　令和２年度笠間市介護サービス事業特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e28163e2-a7ba-580c-8784-a632399b641d",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第35号　令和２年度笠間市立病院事業会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "da58140d-25ed-5379-98a1-7861d9fec8d8",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第13号　笠間市難病患者見舞金支給条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3315b027-d66b-5838-a36d-f2efb39c30f5",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第14号　笠間市放課後児童クラブの運営に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9ce14280-0534-50cd-bfb3-bc1f1bc586a9",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第15号　笠間市介護保険条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "74979cce-2b14-585e-ab64-b9afaf36f3af",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第16号　笠間市指定地域密着型サービスの事業の人員，設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "500cbf5d-99f8-5fb7-94e6-e7781e2bea92",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第17号　笠間市指定地域密着型介護予防サービスの事業の人員，設備及び運営並びに指定地域密着型介護予防サービスに係る介護予防のための効果的な支援の方法に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e5cd2f5a-cefa-588e-b870-7138d6e7c518",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第18号　笠間市指定介護予防支援等の事業の人員及び運営並びに指定介護予防支援等に係る介護予防のための効果的な支援の方法に関する基準等を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6db3d5fd-4879-5d83-8c5d-b8ee21958420",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第19号　笠間市指定居宅介護支援等の事業の人員及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1cde0e06-7870-5e26-b776-7da43c5204f4",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第20号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2b6edebe-01b9-5577-9a43-7bb606640dbd",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第21号　笠間市立学校の設置に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dcdc121a-4c90-51e2-a6c5-5b17f8eb0a44",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第25号　笠間市文化財保護基金条例を廃止する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0cda21d6-a8cb-50c8-95d2-e8ac49e5b161",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第27号　笠間市いじめ防止対策推進条例について",
    committee: "教育福祉委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc715bfc-14f3-573e-80c9-facf9970eb78",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第29号　令和２年度笠間市一般会計補正予算（第１２号）",
    committee: "建設土木委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "660201e2-3f0b-50e5-b85a-8430b0866df5",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第34号　令和２年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a29d6170-0266-5920-9af3-4fb624d0302a",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第36号　令和２年度笠間市水道事業会計補正予算（第４号）",
    committee: "建設土木委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "64e1f278-0eab-5212-aacb-ffba2911c022",
    sessionKey: "kasama-r3-1-teirei",
    billLabel:
      "議案第37号　令和２年度笠間市公共下水道事業会計補正予算（第４号）",
    committee: "建設土木委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4a2d95d9-82de-53b3-88b2-f561b08d2f2c",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第26号　笠間市景観条例について",
    committee: "建設土木委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "54e32ed0-2260-58b5-a765-6ecde9704dbd",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第38号　令和３年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dd1d04d4-e5eb-5389-9745-9ebd6a1e6dff",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第39号　令和３年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b8d89be9-297e-5888-80f2-341fdef8f584",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第40号　令和３年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a5891a70-4128-5447-9fa3-4ee49a288e11",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第41号　令和３年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "12227085-a723-50c2-9d9a-82c407f4011e",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第42号　令和３年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "39496945-4bf8-5d2e-8666-7f6eedabafc2",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第43号　令和３年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "137409c9-64c8-5c0d-b444-30c257ffa38a",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第44号　令和３年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c158ce1f-3e1f-566d-bf34-7d9f33b6bd6d",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第45号　令和３年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "edff95f0-45d5-5696-89b4-cc2abd76cebd",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第46号　令和３年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e78258c3-257b-5d97-971e-81ae5ddd4b7a",
    sessionKey: "kasama-r3-1-teirei",
    billLabel: "議案第47号　令和３年度笠間市公共下水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和3年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "78e536bd-131a-51fc-a9c3-e296fbe9cac4",
    sessionKey: "kasama-r3-2-teirei",
    billLabel:
      "議案第55号　押印を求める手続の見直し等に伴う関係条例の整備に関する条例について",
    committee: "総務産業委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e86572ee-c387-57c8-8610-851b3a762d44",
    sessionKey: "kasama-r3-2-teirei",
    billLabel:
      "議案第56号　笠間市ふるさとづくり寄附条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1b22d719-a39d-52c9-84f2-36bacbe2694d",
    sessionKey: "kasama-r3-2-teirei",
    billLabel:
      "議案第57号　笠間市地域交流センターの設置及び管理に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c170485a-9fac-520c-b690-c2a67086e335",
    sessionKey: "kasama-r3-2-teirei",
    billLabel:
      "議案第58号　笠間市農業委員会の委員及び農地利用最適化推進委員の定数に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "18805b64-a05e-5ee6-a592-109be4582310",
    sessionKey: "kasama-r3-2-teirei",
    billLabel:
      "議案第61号　動産購入契約の締結について（消防団消防ポンプ自動車購入）",
    committee: "総務産業委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "871d0636-49cf-5440-97fd-153b4735328a",
    sessionKey: "kasama-r3-2-teirei",
    billLabel: "議案第62号　財産の譲与について",
    committee: "総務産業委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "039e5021-98d3-5dda-b2c3-8862ac9eba3a",
    sessionKey: "kasama-r3-2-teirei",
    billLabel: "議案第63号　令和３年度笠間市一般会計補正予算（第３号）",
    committee: "総務産業委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "af970cad-4c45-503b-9cb3-fac94843a250",
    sessionKey: "kasama-r3-2-teirei",
    billLabel:
      "陳情第3-3号　第６次エネルギー基本計画の改定に向けて国へ意見書提出を求める陳情書",
    committee: "総務産業委員会",
    source: "令和3年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "dcca0878-9c0f-5d69-9454-44c22c4fd216",
    sessionKey: "kasama-r3-2-teirei",
    billLabel:
      "陳情第3-4号　日本政府に核兵器禁止条約の参加・調印・批准を求める意見書提出を求める陳情",
    committee: "総務産業委員会",
    source: "令和3年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "17464316-9d20-5b23-b1f3-4057c2d18533",
    sessionKey: "kasama-r3-2-teirei",
    billLabel:
      "議案第59号　笠間市立公民館の設置及び管理に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "039e5021-98d3-5dda-b2c3-8862ac9eba3a",
    sessionKey: "kasama-r3-2-teirei",
    billLabel: "議案第63号　令和３年度笠間市一般会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1057a6ce-870d-5d91-8c8d-c9ca7e3fd6db",
    sessionKey: "kasama-r3-2-teirei",
    billLabel: "議案第64号　令和３年度笠間市立病院事業会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d5b53bf6-8950-5146-be89-be649b9e66c1",
    sessionKey: "kasama-r3-2-teirei",
    billLabel:
      "陳情第3-2号　安全・安心の医療・介護の実現と国民のいのちと健康を守るための陳情",
    committee: "教育福祉委員会",
    source: "令和3年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "3dd8dd5d-889e-5631-b19a-2907d58d9414",
    sessionKey: "kasama-r3-2-teirei",
    billLabel: "陳情第3-5号　新型コロナワクチン接種の安全性確保を求める陳情",
    committee: "教育福祉委員会",
    source: "令和3年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "d92b69ad-6cc5-5900-9781-a53a011800f8",
    sessionKey: "kasama-r3-2-teirei",
    billLabel: "議案第60号　市道路線の廃止及び認定について",
    committee: "建設土木委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "039e5021-98d3-5dda-b2c3-8862ac9eba3a",
    sessionKey: "kasama-r3-2-teirei",
    billLabel: "議案第63号　令和３年度笠間市一般会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6ff45a1e-1640-5726-a38a-1dcd2bd6eee2",
    sessionKey: "kasama-r3-2-teirei",
    billLabel: "議案第65号　令和３年度笠間市水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和3年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f2a132c9-7ca4-5b55-9966-1dc28eb74d3d",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "議案第67号　笠間市税条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4ec80d06-a830-58b6-92ef-ae93ed2fba5b",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "議案第68号　笠間市手数料条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b4737cf6-cf52-5fd9-a0f9-9cc0d56112c7",
    sessionKey: "kasama-r3-3-teirei",
    billLabel:
      "議案第72号　工事請負契約の締結について（浸出水処理施設建設工事）",
    committee: "総務産業委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8353ccad-a627-59ac-8995-39b4fa3588a3",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "議案第73号　工事請負契約の締結について（最終処分場建設工事）",
    committee: "総務産業委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7dd9760c-5806-50a7-9be0-2df0a890f6df",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "議案第74号　令和３年度笠間市一般会計補正予算（第７号）",
    committee: "総務産業委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "946941c8-9d37-5ae1-b83d-5cbb047560ab",
    sessionKey: "kasama-r3-3-teirei",
    billLabel:
      "陳情第3-7号　コロナ禍による厳しい財政状況に対処し地方税財源の充実を求める意見書の提出について",
    committee: "総務産業委員会",
    source: "令和3年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "7dd9760c-5806-50a7-9be0-2df0a890f6df",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "議案第74号　令和３年度笠間市一般会計補正予算（第７号）",
    committee: "教育福祉委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "82e88445-929d-5d4f-95b0-04e5d7c0d302",
    sessionKey: "kasama-r3-3-teirei",
    billLabel:
      "議案第75号　令和３年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ac6d6709-fad6-5b3a-af86-3e569eac8e09",
    sessionKey: "kasama-r3-3-teirei",
    billLabel:
      "議案第76号　令和３年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "86d6eedc-d827-5d4d-99ff-7b2dc9e4dbf7",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "議案第77号　令和３年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dc1cfc3b-2d4c-5b67-9637-381107592646",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "議案第79号　令和３年度笠間市立病院事業会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2995c95f-e085-56cd-8007-f677f493a2e1",
    sessionKey: "kasama-r3-3-teirei",
    billLabel:
      "請願第3-2号　教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    committee: "教育福祉委員会",
    source: "令和3年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "6c321b18-129e-59aa-85b2-85fbb783d0cb",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "議案第69号　笠間市都市公園条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "51c987b5-059b-53d5-b794-0c8f0d07aceb",
    sessionKey: "kasama-r3-3-teirei",
    billLabel:
      "議案第70号　笠間市農業集落排水処理施設の設置及び管理に関する条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ef82c034-d635-5e83-934e-49d51e228c57",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "議案第71号　笠間市公共下水道条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7dd9760c-5806-50a7-9be0-2df0a890f6df",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "議案第74号　令和３年度笠間市一般会計補正予算（第７号）",
    committee: "建設土木委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "342b0f5f-f388-581d-813a-cefab9b56805",
    sessionKey: "kasama-r3-3-teirei",
    billLabel:
      "議案第78号　令和３年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4db8f760-edfb-56b4-ade2-4c89580e3cfe",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "議案第80号　令和３年度笠間市水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0b25a175-f590-526e-a71c-efb6835d081d",
    sessionKey: "kasama-r3-3-teirei",
    billLabel:
      "議案第81号　令和３年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b7895ce0-9c6d-5f39-9fa2-91b31b69a490",
    sessionKey: "kasama-r3-3-teirei",
    billLabel:
      "議案第82号　令和３年度笠間市公共下水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1c9a55f5-0b51-5868-b8c3-d799fa606cba",
    sessionKey: "kasama-r3-3-teirei",
    billLabel:
      "認定第1号　令和２年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "52feee8c-d293-5336-a6e2-ad9894b78efb",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "認定第2号　令和２年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "808fd409-d183-5bae-b1f1-e062cb418e42",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "認定第3号　令和２年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "275bf979-4740-5224-966c-64c9286375af",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "認定第4号　令和２年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0b9c806d-fe5c-517e-b3a6-ac924d555775",
    sessionKey: "kasama-r3-3-teirei",
    billLabel: "認定第5号　令和２年度笠間市公共下水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和3年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1a195ccd-73ff-5a92-9dd5-fc472f00583a",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第83号　笠間市の特別職の職員で常勤のものの給与及び旅費に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9e9c00ab-04b4-5b7a-a589-571f47ec0e77",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第86号　笠間市廃棄物の減量及び処理に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bc23af5b-7bfd-53eb-9997-468fd3badbe8",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第87号　笠間市観光駐車場の設置及び管理に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "97d50759-a7a7-5e05-9798-8a8b274cac7d",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第89号　水戸市との茨城県央地域定住自立圏の形成に関する協定の廃止について",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c63e1b3d-66e1-52df-bb00-cea32fc438ea",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第90号　笠間市定住自立圏形成協定の議決に関する条例を廃止する条例について",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3431a1d0-6c2a-59ac-907a-03e6ca5812e2",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第91号　水戸市との連携中枢都市圏形成に係る連携協約の締結に関する協議について",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4ba9d33a-7b79-5cab-8ed8-fdaaffbf21c4",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第93号　指定管理者の指定について（笠間クラインガルテン）",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "70843812-4552-575d-9a90-29292aebaf4b",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第94号　指定管理者の指定について（笠間市立つつじ公園）",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b7a6b443-62b1-5efb-9b87-c64548ff320e",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第95号　指定管理者の指定について（北山公園）",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0f0c6b46-b056-5652-be68-e3a588408d38",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第96号　指定管理者の指定について（あたごフォレストハウス）",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ce520144-899f-5afe-8895-d4d53a9386e7",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第97号　指定管理者の指定について（あたご天狗の森野外ステージ及びフレンドリーパーク野外ステージ）",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dbe82bae-2d83-5c10-ab23-0d5ac6f67769",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第98号　指定管理者の指定について（かさま歴史交流館井筒屋）",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8ae31857-37df-58ac-b0ac-47e88c3c4757",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第99号　令和３年度笠間市一般会計補正予算（第９号）",
    committee: "総務産業委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a0c19e53-01a3-5745-acf5-3198801a6bbd",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第84号　笠間市国民健康保険条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b3551abf-6f1a-5a3c-85fa-5e329b618f25",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第85号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9a2e6b6d-83aa-53f3-b422-3eb763c69895",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第88号　笠間市都市公園条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a95373c8-a198-5afc-9215-fa1585b34877",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第92号　指定管理者の指定について（笠間市いこいの家「はなさか」）",
    committee: "教育福祉委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8ae31857-37df-58ac-b0ac-47e88c3c4757",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第99号　令和３年度笠間市一般会計補正予算（第９号）",
    committee: "教育福祉委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "33bcef60-2aa8-58d0-914b-e3ea05ab31d7",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第100号　令和３年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "eb2a36f7-883b-5e5b-b0f1-4c50f7f78160",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第101号　令和３年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d17f9c2d-4712-5223-9702-b1c822fd4822",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第102号　令和３年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "13494cbc-4493-50b6-9a61-67c7bac8fc81",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第103号　令和３年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4af30f1e-5d2a-581b-885c-1487ff587b19",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第105号　令和３年度笠間市立病院事業会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8ae31857-37df-58ac-b0ac-47e88c3c4757",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第99号　令和３年度笠間市一般会計補正予算（第９号）",
    committee: "建設土木委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2b642230-aef2-55a4-938f-f44eb60d114c",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第104号　令和３年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8cb13109-dcaa-5722-9f6d-34a10faa186c",
    sessionKey: "kasama-r3-4-teirei",
    billLabel: "議案第106号　令和３年度笠間市水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "44bd4be6-a5cc-58e7-8701-a7c793f300c1",
    sessionKey: "kasama-r3-4-teirei",
    billLabel:
      "議案第107号　令和３年度笠間市公共下水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和3年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "67ef3e7d-e987-50dd-b40c-34104e988d75",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第30号　令和３年度笠間市一般会計補正予算（第１２号）",
    committee: "総務産業委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b01002c4-678c-5cf5-8cda-b2ce377fdbb6",
    sessionKey: "kasama-r4-1-teirei",
    billLabel:
      "議案第22号　笠間市職員の給与に関する条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a92682cd-77cc-504f-925b-965ac3f7fcb8",
    sessionKey: "kasama-r4-1-teirei",
    billLabel:
      "議案第23号　笠間市職員の育児休業等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2471216f-5293-542c-a385-02e4c9babdee",
    sessionKey: "kasama-r4-1-teirei",
    billLabel:
      "議案第24号　笠間市公の施設の広域利用に関する協定の実施のための特例条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "56e13e7b-78f3-51ac-b7f0-bedc18c00b43",
    sessionKey: "kasama-r4-1-teirei",
    billLabel:
      "議案第25号　笠間市消防団員の任免，定員，服務等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "21b01ddd-a982-5951-98ee-fc4840c3ca18",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第26号　笠間市行政区への加入及び参加を促進する条例について",
    committee: "総務産業委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2bd98ad7-bf4a-5a0b-be6c-7d243ccff104",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第28号　動産購入契約の締結について",
    committee: "総務産業委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5a80122a-15eb-585e-93ab-23d694e7e3ba",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第29号　公の施設の広域利用に関する協議について",
    committee: "総務産業委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2ee8dbde-ad6e-5f9d-9734-a6896dfbca9e",
    sessionKey: "kasama-r4-1-teirei",
    billLabel:
      "請願第4-1号　「最低賃金の大幅引き上げと中小企業支援策の拡充を求める意見書」採択の請願書",
    committee: "総務産業委員会",
    source: "令和4年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "67ef3e7d-e987-50dd-b40c-34104e988d75",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第30号　令和３年度笠間市一般会計補正予算（第１２号）",
    committee: "教育福祉委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "004b943c-d4f1-52d8-8c83-6d5cc923969c",
    sessionKey: "kasama-r4-1-teirei",
    billLabel:
      "議案第31号　令和３年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "619d0fc7-12b0-5da8-8f01-017d879a9a2e",
    sessionKey: "kasama-r4-1-teirei",
    billLabel:
      "議案第32号　令和３年度笠間市後期高齢者医療特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2d64c803-21ea-50d7-84e8-1f4e886af218",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第33号　令和３年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a6aa02bf-56f6-5613-be05-4b0cbcf848de",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第35号　令和３年度笠間市立病院事業会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "54f18fda-fbe6-595a-b981-ce262380adfe",
    sessionKey: "kasama-r4-1-teirei",
    billLabel:
      "議案第27号　笠間市障がい者等の情報取得及びコミュニケーション環境の向上に関する条例について",
    committee: "教育福祉委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "67ef3e7d-e987-50dd-b40c-34104e988d75",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第30号　令和３年度笠間市一般会計補正予算（第１２号）",
    committee: "建設土木委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5ee465f3-8efd-5e03-a370-07e509d5ce20",
    sessionKey: "kasama-r4-1-teirei",
    billLabel:
      "議案第34号　令和３年度笠間市農業集落排水事業特別会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1840028c-4bbe-5443-8a94-73819627a74d",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第36号　令和３年度笠間市水道事業会計補正予算（第４号）",
    committee: "建設土木委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2d924c9d-d25c-5d49-b400-2ff89710f727",
    sessionKey: "kasama-r4-1-teirei",
    billLabel:
      "議案第37号　令和３年度笠間市公共下水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "00c8cf46-46ed-5c2e-b31d-26df93c61e5e",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第38号　令和４年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bddf65f3-3936-5810-9b00-50c1e1fa05a3",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第39号　令和４年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1ec82ae7-17fe-55a4-a15e-d281cc3a303f",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第40号　令和４年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "420def48-f07f-5e8a-8feb-1884d4fe3810",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第41号　令和４年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dadbbdcd-971a-56f5-af1d-e4ed227116ca",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第42号　令和４年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8300905b-08e6-5087-8617-e972f8672abd",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第43号　令和４年度笠間市農業集落排水事業特別会計予算",
    committee: "予算特別委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5de70cd3-ce32-542d-b58d-a3d60c0451c7",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第44号　令和４年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5491d1f4-e9e8-54b8-9cc8-bc2a6b551797",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第45号　令和４年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d9059527-2a23-573e-ae9a-3a4be962aedc",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第46号　令和４年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "131fb98b-0b09-55c3-b70c-08609aab47d9",
    sessionKey: "kasama-r4-1-teirei",
    billLabel: "議案第47号　令和４年度笠間市公共下水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和4年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "063482fd-fc7d-512c-974a-c5255f57a96d",
    sessionKey: "kasama-r4-2-teirei",
    billLabel:
      "議案第52号　笠間市と茨城県信用保証協会との損失補償契約に基づく回収納付金を受け取る権利の放棄に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和4年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0a0e1544-36bf-50f3-9323-f63f8cb2a89a",
    sessionKey: "kasama-r4-2-teirei",
    billLabel: "議案第54号　工事請負契約の締結について",
    committee: "総務産業委員会",
    source: "令和4年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3b1dd2ef-d0d9-5ebc-a723-c3d08bed5acd",
    sessionKey: "kasama-r4-2-teirei",
    billLabel: "議案第55号　動産購入契約の締結について",
    committee: "総務産業委員会",
    source: "令和4年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "69c4637b-6ba5-5a0a-a27d-c0c2e9bc3b15",
    sessionKey: "kasama-r4-2-teirei",
    billLabel: "議案第56号　令和４年度笠間市一般会計補正予算（第５号）",
    committee: "総務産業委員会",
    source: "令和4年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1f552490-6266-579d-8a90-f088186892b4",
    sessionKey: "kasama-r4-2-teirei",
    billLabel:
      "議案第51号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和4年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "69c4637b-6ba5-5a0a-a27d-c0c2e9bc3b15",
    sessionKey: "kasama-r4-2-teirei",
    billLabel: "議案第56号　令和４年度笠間市一般会計補正予算（第５号）",
    committee: "教育福祉委員会",
    source: "令和4年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "01cb8fc1-cc89-5277-9605-d0503925913e",
    sessionKey: "kasama-r4-2-teirei",
    billLabel: "議案第57号　令和４年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和4年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8556b5a2-11fa-5dbb-b475-5a922a4282e8",
    sessionKey: "kasama-r4-2-teirei",
    billLabel: "議案第53号　市道路線の認定について",
    committee: "建設土木委員会",
    source: "令和4年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "69c4637b-6ba5-5a0a-a27d-c0c2e9bc3b15",
    sessionKey: "kasama-r4-2-teirei",
    billLabel: "議案第56号　令和４年度笠間市一般会計補正予算（第５号）",
    committee: "建設土木委員会",
    source: "令和4年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0dcd0054-64d8-5267-a4a8-e98849c73ce2",
    sessionKey: "kasama-r4-3-teirei",
    billLabel:
      "議案第58号　笠間市職員の育児休業等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b2db390d-269b-551b-a02a-3667d710978a",
    sessionKey: "kasama-r4-3-teirei",
    billLabel:
      "議案第59号　笠間市職員の特殊勤務手当に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "96281f95-bf05-5fad-bc95-4fdf90999621",
    sessionKey: "kasama-r4-3-teirei",
    billLabel:
      "議案第60号　笠間市議会議員及び笠間市長の選挙における選挙運動の公費負担に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0a217e64-44ce-5092-ac33-b3e243499505",
    sessionKey: "kasama-r4-3-teirei",
    billLabel: "議案第61号　笠間市税条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "36b91cc8-c8c1-5c24-affa-6aeb511a041d",
    sessionKey: "kasama-r4-3-teirei",
    billLabel: "議案第62号　令和４年度笠間市一般会計補正予算（第７号）",
    committee: "総務産業委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9e75fc30-dace-5737-abad-a97f075bf458",
    sessionKey: "kasama-r4-3-teirei",
    billLabel:
      "陳情第4-6号　「水田活用の直接支払交付金」の見直しを中止し、すべての農家経営への支援策強化を求める陳情",
    committee: "総務産業委員会",
    source: "令和4年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "36b91cc8-c8c1-5c24-affa-6aeb511a041d",
    sessionKey: "kasama-r4-3-teirei",
    billLabel: "議案第62号　令和４年度笠間市一般会計補正予算（第７号）",
    committee: "教育福祉委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6146f6c9-9736-55de-a92c-88d23a1c7cf0",
    sessionKey: "kasama-r4-3-teirei",
    billLabel:
      "議案第63号　令和４年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fdca00ab-8b66-53b4-aa68-1a01ea42ff14",
    sessionKey: "kasama-r4-3-teirei",
    billLabel:
      "議案第64号　令和４年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ab5504f3-b4e8-5820-a2ac-6d8631adcea7",
    sessionKey: "kasama-r4-3-teirei",
    billLabel: "議案第65号　令和４年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0082d991-da9c-5c0d-843c-2a3150daa219",
    sessionKey: "kasama-r4-3-teirei",
    billLabel: "議案第67号　令和４年度笠間市立病院事業会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b269ae89-88d4-58e0-a2a6-061ebf3cd05d",
    sessionKey: "kasama-r4-3-teirei",
    billLabel:
      "請願第4-2号　教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    committee: "教育福祉委員会",
    source: "令和4年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "36b91cc8-c8c1-5c24-affa-6aeb511a041d",
    sessionKey: "kasama-r4-3-teirei",
    billLabel: "議案第62号　令和４年度笠間市一般会計補正予算（第７号）",
    committee: "建設土木委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "73951d0e-891b-5213-a6db-417f1871c871",
    sessionKey: "kasama-r4-3-teirei",
    billLabel:
      "議案第66号　令和４年度笠間市農業集落排水事業特別会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "07c22067-da79-5a86-8473-583058206919",
    sessionKey: "kasama-r4-3-teirei",
    billLabel: "議案第68号　令和４年度笠間市水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2139fdd7-f94d-5802-b1ba-94a0074aae0d",
    sessionKey: "kasama-r4-3-teirei",
    billLabel:
      "議案第69号　令和４年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3356f5a8-2a71-50b0-93e9-57c822ed95d0",
    sessionKey: "kasama-r4-3-teirei",
    billLabel:
      "議案第70号　令和４年度笠間市公共下水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a19f91e6-55b0-52a6-8e5a-23877f8b38c6",
    sessionKey: "kasama-r4-3-teirei",
    billLabel:
      "認定第1号　令和３年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e43fced5-44ce-5bb3-8135-6755d99063ef",
    sessionKey: "kasama-r4-3-teirei",
    billLabel: "認定第2号　令和３年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fca4d81e-ef85-5250-a3f8-fd25202359df",
    sessionKey: "kasama-r4-3-teirei",
    billLabel: "認定第3号　令和３年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "52a400cf-e102-5e68-b780-b5746dd8da87",
    sessionKey: "kasama-r4-3-teirei",
    billLabel: "認定第4号　令和３年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bbf4fd13-ce37-5415-88f4-33a22cad8418",
    sessionKey: "kasama-r4-3-teirei",
    billLabel: "認定第5号　令和３年度笠間市公共下水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和4年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "362457b9-d29a-5375-9c1b-dfc56684c407",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第73号　工事請負契約の変更について",
    committee: "総務産業委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e7779768-51c0-541e-b9c8-28ecc0a81cb3",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第82号　令和４年度笠間市一般会計補正予算（第９号）",
    committee: "総務産業委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8a11db77-e5e0-5402-9895-5ae9c71a6bd9",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第74号　指定管理者の指定について（笠間市地域福祉センター）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "11138c98-ed5e-5c89-909a-6c9fcce1191c",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第75号　指定管理者の指定について（筑波海軍航空隊記念館）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b08c1ed9-7f86-5a27-b306-109c0618345e",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第76号　指定管理者の指定について（笠間市民体育館）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6bb3f04c-340b-522d-b245-7c42639ea4f3",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第77号　指定管理者の指定について（笠間市岩間総合運動公園）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "96dad9cc-69d4-5b17-837c-58ec90c57cc3",
    sessionKey: "kasama-r4-4-teirei",
    billLabel:
      "議案第78号　指定管理者の指定について（笠間市総合公園及び石井街区公園）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dee8a686-a19f-522d-9ee0-06530f21d37f",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第79号　指定管理者の指定について（笠間市笠間武道館）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f413f594-cc71-57d9-a97f-f9f2f1d5e977",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第80号　指定管理者の指定について（笠間市岩間海洋センター）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fa09acf4-ca2c-5a9f-8313-7d647cd19e2d",
    sessionKey: "kasama-r4-4-teirei",
    billLabel:
      "議案第81号　指定管理者の指定について（笠間市岩間工業団地テニスコート）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e7779768-51c0-541e-b9c8-28ecc0a81cb3",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第82号　令和４年度笠間市一般会計補正予算（第９号）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fab37c0b-735d-5829-8c57-53adb0094cc6",
    sessionKey: "kasama-r4-4-teirei",
    billLabel:
      "議案第83号　令和４年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6441cb77-b00e-50f7-abfa-75640d2181d3",
    sessionKey: "kasama-r4-4-teirei",
    billLabel:
      "議案第84号　令和４年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c0e62d5e-9077-5466-8001-c1ee4881795f",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第85号　令和４年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e9921774-4982-5c02-961c-6fc37fdbc2ba",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第87号　令和４年度笠間市立病院事業会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b6c8c200-8a69-57bf-9c0e-e79354d82ffb",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第71号　笠間市特別会計条例等の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "84f3f397-9eb3-59d3-a7a9-c6a2d7abf3ba",
    sessionKey: "kasama-r4-4-teirei",
    billLabel:
      "議案第72号　笠間市農業集落排水事業市債償還基金条例を廃止する条例について",
    committee: "建設土木委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e7779768-51c0-541e-b9c8-28ecc0a81cb3",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第82号　令和４年度笠間市一般会計補正予算（第９号）",
    committee: "建設土木委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1c6aa14a-c5c4-5125-a029-bb417b52b67d",
    sessionKey: "kasama-r4-4-teirei",
    billLabel:
      "議案第86号　令和４年度笠間市農業集落排水事業特別会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "81eb8538-3217-54db-bf2d-0183a600887c",
    sessionKey: "kasama-r4-4-teirei",
    billLabel: "議案第88号　令和４年度笠間市水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fe3f3937-abd4-5f6f-a58c-ea0d9d1ce008",
    sessionKey: "kasama-r4-4-teirei",
    billLabel:
      "議案第89号　令和４年度笠間市工業用水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fd0c5c4b-d8d5-5d2c-a2bf-5e056d65cb52",
    sessionKey: "kasama-r4-4-teirei",
    billLabel:
      "議案第90号　令和４年度笠間市公共下水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和4年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4a4eb2b6-4923-558b-be1c-fc6191f50a7b",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第28号　令和４年度笠間市一般会計補正予算（第１２号）",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "114880ed-4920-583e-8b03-e73b03078b60",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第7号　笠間市行政組織条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "36188371-eb5f-5149-9ed5-05c622c549b7",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第8号　笠間市職員の定年等に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4e450686-5eaa-5251-8811-3a1c1a60a6f9",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第9号　地方公務員法の一部を改正する法律の施行に伴う関係条例の整備に関する条例について",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3e3aa359-3037-569f-a2eb-1414acf6f9d2",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第10号　笠間市職員の高齢者部分休業に関する条例について",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "502e22b1-b466-5e81-a2c3-28effcb00039",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第11号　笠間市職員の給与に関する条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9a1396b8-d1b1-5f98-9e0b-304f3d8c2bb4",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第12号　笠間市職員の特殊勤務手当に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6a8930bd-1eec-51ef-94c4-89d0ce581433",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第13号　笠間市個人情報保護法施行条例について",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4b856c82-82a4-55ca-ba42-98ae836faea9",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第14号　笠間市情報公開条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c4574c09-e798-5e48-9f0d-6e1ae6f37925",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第15号　笠間市いこいの家の設置及び管理に関する条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f31d2a99-2483-5073-84ba-e1bf48c081b6",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第21号　笠間市自転車の安全利用に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e41074cb-01ed-577b-82cf-5d9e76fd5bbd",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第22号　笠間市地域交流センターの設置及び管理に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "007417f1-1f98-539d-9f80-af5a3c1c31f5",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第26号　指定管理者の指定について（北山公園）",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a4c51a07-9149-5cf2-a5be-fd8760e3a7c3",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第27号　指定管理者の指定について（笠間の家）",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4a4eb2b6-4923-558b-be1c-fc6191f50a7b",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第28号　令和４年度笠間市一般会計補正予算（第１２号）",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "b539b44a-201a-58cf-8c08-edd0ba3b715d",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第29号　令和４年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "9567decd-c10b-5e94-a278-d3089be5d991",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第30号　令和４年度笠間市後期高齢者医療特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "a51ef0bc-1d71-5500-a71e-c312a8d2c5a8",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第31号　令和４年度笠間市介護保険特別会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "75127a4d-8ea7-58d8-9ad7-4951549a4f95",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第33号　令和４年度笠間市立病院事業会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "5d5ff0b5-3689-5cc3-bf90-c811bd40fbbe",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第16号　笠間市家庭的保育事業等の設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c105f5a9-4874-5fac-9be1-c0f859d1e623",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第17号　笠間市特定教育・保育施設及び特定地域型保育事業の運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fb15735c-ccf9-5f8a-856a-84e5301eeb3a",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第18号　笠間市放課後児童健全育成事業の設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c254778a-10a9-570f-9d65-26f6b3583e2b",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第19号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9664601b-ec82-50d2-b019-2f06d6be269c",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第20号　笠間市国民健康保険条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0bfee561-ffce-5168-afc4-c8fee908e622",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "議案第23号　笠間市立公民館の設置及び管理に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0419a208-7825-50d1-8ef7-17d1217b6337",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第24号　笠間市教育振興基金条例について",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fe705b0d-729d-5f85-b22d-a863811f401c",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第25号　大日堂の設置及び管理に関する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2e248e16-3a70-5761-b665-4055fa10206f",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第37号　令和５年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "91ba5626-cecd-511c-9a7a-7dfd5b376f1c",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第38号　令和５年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "755f9338-86b5-52a1-bc02-4044c1d11367",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第39号　令和５年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c74c3455-ae0c-58b2-ac18-7da7f678fa1b",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第40号　令和５年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e2a63d2f-4485-51df-8d25-6427b696ca43",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第41号　令和５年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "85cfc4fa-a4ea-5cb4-b349-58f5fe6bff50",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第42号　令和５年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "32de359d-3de6-52f1-be9e-8ad8d3808fb8",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第43号　令和５年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8ebb2d11-b533-5b96-add3-30558233e695",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第44号　令和５年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "72c4f079-a8c3-5e78-99db-b6ccb55ee1e2",
    sessionKey: "kasama-r5-1-teirei",
    billLabel: "議案第45号　令和５年度笠間市下水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和5年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a88a92b8-54da-5cae-b2dc-ff7434bb9e27",
    sessionKey: "kasama-r5-1-teirei",
    billLabel:
      "陳情第5-1号　「最低賃金の大幅引き上げと中小企業支援策の拡充を求める意見書」採択の陳情書",
    committee: "総務産業委員会",
    source: "令和5年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "17f2324e-dee6-5c2e-8e85-5f48ca9dd886",
    sessionKey: "kasama-r5-2-rinji",
    billLabel: "議案第46号　令和５年度笠間市一般会計補正予算（第２号）",
    committee: "総務産業委員会",
    source: "令和5年第2回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "17f2324e-dee6-5c2e-8e85-5f48ca9dd886",
    sessionKey: "kasama-r5-2-rinji",
    billLabel: "議案第46号　令和５年度笠間市一般会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和5年第2回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "17f2324e-dee6-5c2e-8e85-5f48ca9dd886",
    sessionKey: "kasama-r5-2-rinji",
    billLabel: "議案第46号　令和５年度笠間市一般会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和5年第2回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "22770917-97ba-5837-bf94-001ce7a661ad",
    sessionKey: "kasama-r5-2-teirei",
    billLabel:
      "陳情第5-2号　笠間市議会に提出された請願書、陳情書の市議会ホームページ上での公開を求める陳情",
    committee: "議会運営委員会",
    source: "令和5年第2回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "b72b0be6-991b-52e3-aac2-8bddc1b7dea9",
    sessionKey: "kasama-r5-2-teirei",
    billLabel:
      "議案第48号　笠間市職員の特殊勤務手当に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5667d007-8dca-5ba1-be24-b6951ebb57d1",
    sessionKey: "kasama-r5-2-teirei",
    billLabel:
      "議案第49号　笠間市ふるさとづくり寄附条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3bcfd210-2700-534e-b6b4-4794126d89dd",
    sessionKey: "kasama-r5-2-teirei",
    billLabel:
      "議案第50号　笠間市新型コロナウイルス感染症対策基金条例を廃止する条例について",
    committee: "総務産業委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "55a617cf-ba6b-53d5-8e1a-1efbf6d7dfca",
    sessionKey: "kasama-r5-2-teirei",
    billLabel: "議案第55号　動産購入契約の締結について",
    committee: "総務産業委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5f552c10-9c02-53f3-8374-e492ecb3fbf6",
    sessionKey: "kasama-r5-2-teirei",
    billLabel: "議案第56号　令和５年度笠間市一般会計補正予算（第３号）",
    committee: "総務産業委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c5fc287e-58a7-56ef-9015-5f097d420f15",
    sessionKey: "kasama-r5-2-teirei",
    billLabel:
      "議案第51号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5f552c10-9c02-53f3-8374-e492ecb3fbf6",
    sessionKey: "kasama-r5-2-teirei",
    billLabel: "議案第56号　令和５年度笠間市一般会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f4146b40-f33e-53bc-8c86-100a9ab966c6",
    sessionKey: "kasama-r5-2-teirei",
    billLabel:
      "議案第57号　令和５年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "94b58a67-0c18-5326-82c7-3dcdd9aa46da",
    sessionKey: "kasama-r5-2-teirei",
    billLabel: "議案第58号　令和５年度笠間市立病院事業会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "05c7cfeb-3523-5b14-ad2d-810e5e537299",
    sessionKey: "kasama-r5-2-teirei",
    billLabel:
      "議案第52号　笠間市内における太陽光発電設備設置事業と住環境との調和に関する条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c56a91df-f004-59c1-a3f4-587a89ddbc9e",
    sessionKey: "kasama-r5-2-teirei",
    billLabel:
      "議案第53号　笠間芸術の森公園スケートパーク管理条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5ee981be-a4b3-56b1-81a4-84cff910b28c",
    sessionKey: "kasama-r5-2-teirei",
    billLabel: "議案第54号　市道路線の廃止及び認定について",
    committee: "建設土木委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5f552c10-9c02-53f3-8374-e492ecb3fbf6",
    sessionKey: "kasama-r5-2-teirei",
    billLabel: "議案第56号　令和５年度笠間市一般会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和5年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "44622c32-1a21-5983-b734-c0dd62235679",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "議案第59号　笠間市税条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c2757967-9ff9-5f41-99a6-4f52b54b9f01",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "議案第63号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "89c844e2-006d-5935-8124-91deec41cce8",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "議案第64号　工事請負契約の締結について",
    committee: "総務産業委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "feb42026-61b6-5217-8bf5-d5d00256111d",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "議案第65号　令和５年度笠間市一般会計補正予算（第４号）",
    committee: "総務産業委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "588f67f2-10c5-5634-9dbe-5ee5b704fa9e",
    sessionKey: "kasama-r5-3-teirei",
    billLabel:
      "議案第60号　笠間市子ども・子育て会議条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "1e1c3f6c-b18a-5dc0-b712-c72905bf65e8",
    sessionKey: "kasama-r5-3-teirei",
    billLabel:
      "議案第61号　笠間市特定教育・保育施設及び特定地域型保育事業の運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "70bebf48-fd89-53ae-9531-320db172b31e",
    sessionKey: "kasama-r5-3-teirei",
    billLabel:
      "議案第62号　笠間市家庭的保育事業等の設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "feb42026-61b6-5217-8bf5-d5d00256111d",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "議案第65号　令和５年度笠間市一般会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ffe0527c-a64c-5ec5-9fe5-f912a5009376",
    sessionKey: "kasama-r5-3-teirei",
    billLabel:
      "議案第66号　令和５年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6e25c48b-19e4-5ead-869b-b683d337abd7",
    sessionKey: "kasama-r5-3-teirei",
    billLabel:
      "議案第67号　令和５年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "51c8702b-b1b3-5684-9eef-8d9d4b1f8380",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "議案第68号　令和５年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "de9083e6-8c8d-5bab-ac39-40a540ffd31d",
    sessionKey: "kasama-r5-3-teirei",
    billLabel:
      "議案第69号　令和５年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1e18b85a-968f-5f9e-b922-495a1031e2ba",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "議案第70号　令和５年度笠間市立病院事業会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "496bd189-1bea-55e9-8dc4-ed06ccae4e2c",
    sessionKey: "kasama-r5-3-teirei",
    billLabel:
      "請願第5-1号　教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "611465b4-0386-5287-a303-8134980e5d1f",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "陳情第5-4号　児童生徒におけるマスク着用に関する陳情",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "75f66939-bd1d-5ff1-a6f9-7ff45a80a7cd",
    sessionKey: "kasama-r5-3-teirei",
    billLabel:
      "陳情第5-5号　新型コロナワクチン（ｍＲＮＡワクチン）接種履歴の保存期間延長を求める陳情",
    committee: "教育福祉委員会",
    source: "令和5年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "feb42026-61b6-5217-8bf5-d5d00256111d",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "議案第65号　令和５年度笠間市一般会計補正予算（第４号）",
    committee: "建設土木委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "430c6968-2036-558f-8687-53df07407a70",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "議案第71号　令和５年度笠間市水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0647b3e8-4d22-53cf-b3ea-ee7279b97d64",
    sessionKey: "kasama-r5-3-teirei",
    billLabel:
      "議案第72号　令和５年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "174c33f5-67a1-50aa-942f-77235813e492",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "議案第73号　令和５年度笠間市下水道事業会計補正予算（第１号）",
    committee: "建設土木委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9d8204b4-9974-5321-aaed-2e120961d185",
    sessionKey: "kasama-r5-3-teirei",
    billLabel:
      "認定第1号　令和４年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fdccd91e-5d81-5448-9a4a-cb77a4a8ac15",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "認定第2号　令和４年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6aaabb59-e944-5da0-9d16-67f79332a4a5",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "認定第3号　令和４年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8d897199-4cb4-535e-aebf-8e4aa13a6d03",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "認定第4号　令和４年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "21adb55d-0b39-5495-a9e9-69d6edf70561",
    sessionKey: "kasama-r5-3-teirei",
    billLabel: "認定第5号　令和４年度笠間市公共下水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和5年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0668f5fa-90fb-5f08-9304-0d0cb7dc70fe",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第74号　笠間市職員の給与に関する条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "14268a35-11d3-5517-b430-76736a0f5b8b",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第75号　笠間市職員の特殊勤務手当に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3e7042b4-d826-56a5-8b80-ead54678698a",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第76号　笠間市長等の損害賠償責任の一部免責に関する条例について",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b3735fab-75f4-5c6d-9124-d3800a0ef642",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第77号　笠間市印鑑条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "83d5b0b8-bb42-5816-98a5-8254075c5e87",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第78号　笠間市公民連携推進条例について",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6a4176ba-d191-5f88-817d-c24f66e0e4b3",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第79号　笠間市土砂等による土地の埋立て等の規制に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1472aa60-ae7f-5d90-954f-59cc9be95beb",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第83号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e07c3173-6e63-546f-af43-26fd6f931cc2",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第86号　指定管理者の指定について（笠間市地域交流センターともべ）",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5a26b307-e54b-5870-80bb-c652bb793b56",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第87号　指定管理者の指定について（笠間市営友部駅南口自転車駐車場）",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5af3d021-d5f7-52af-9b7c-a4903acd2de8",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第88号　指定管理者の指定について（笠間クラインガルテン）",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bc02c87f-4a44-531b-b9ad-bde3cee1607a",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第89号　工事請負契約の変更について",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ee0258d2-45e5-5797-8d31-b9301c0ca2b2",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第90号　茨城県央環境衛生組合の設立について",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "322442fb-ee87-5673-8edd-b9be7d26bba3",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第91号　令和５年度笠間市一般会計補正予算（第５号）",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "95ac20a2-e1f5-5e15-906d-3320934a0084",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第100号　令和５年度笠間市一般会計補正予算（第６号）",
    committee: "総務産業委員会",
    source: "令和5年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "03d31fb3-437c-58a0-bb8e-9204598fb792",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第80号　笠間市特定教育・保育施設及び特定地域型保育事業の運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "393e2a4d-4d18-55c0-a9a6-c0f25f474555",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第81号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a8f119ad-2802-50c5-96f6-a0b9b73791bd",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第84号　笠間市保育所の設置及び管理等に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7bf1a538-47f4-5953-a929-44cc6d77eaa3",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第85号　財産の譲与について",
    committee: "教育福祉委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "322442fb-ee87-5673-8edd-b9be7d26bba3",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第91号　令和５年度笠間市一般会計補正予算（第５号）",
    committee: "教育福祉委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3115c33a-235e-5992-a930-452549cee67b",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第92号　令和５年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "20f378dc-07f5-524a-a7ef-c79af6240491",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第93号　令和５年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "05055303-795c-5877-87af-430d87f643c3",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第94号　令和５年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1ff2318c-294e-5ea6-babc-1439faf91109",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第95号　令和５年度笠間市介護サービス事業特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ec0b9afc-c17f-50d1-a448-af4b4dc9df83",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第96号　令和５年度笠間市立病院事業会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "95ac20a2-e1f5-5e15-906d-3320934a0084",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第100号　令和５年度笠間市一般会計補正予算（第６号）",
    committee: "教育福祉委員会",
    source: "令和5年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "f9ca911d-abc2-5314-973b-e59140ac411d",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第82号　笠間市営住宅管理条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "322442fb-ee87-5673-8edd-b9be7d26bba3",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第91号　令和５年度笠間市一般会計補正予算（第５号）",
    committee: "建設土木委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c7787c27-bca6-58ec-bd9e-063a8a2e27a5",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第97号　令和５年度笠間市水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "db1c5c3c-4480-55a8-ac65-1e352b94ed73",
    sessionKey: "kasama-r5-4-teirei",
    billLabel:
      "議案第98号　令和５年度笠間市工業用水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d5eb531f-ad26-5ced-adba-d9ca6c38d3e8",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第99号　令和５年度笠間市下水道事業会計補正予算（第２号）",
    committee: "建設土木委員会",
    source: "令和5年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "95ac20a2-e1f5-5e15-906d-3320934a0084",
    sessionKey: "kasama-r5-4-teirei",
    billLabel: "議案第100号　令和５年度笠間市一般会計補正予算（第６号）",
    committee: "建設土木委員会",
    source: "令和5年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "79cb168d-7883-55a4-b6c7-d8f4046ff635",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第24号　令和５年度笠間市一般会計補正予算（第８号）",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6bca357a-9f08-588e-90cd-1ea3c7233c0c",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第1号　笠間市行政組織条例等の一部を改正する等の条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2694e36d-cdac-5b93-a449-6231c5e353c4",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第2号　笠間市の特別職の職員で常勤のものの給与及び旅費に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "28104ccf-5496-59e7-855f-0086a248212c",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第3号　笠間市職員の給与に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cc998fb1-6ac7-51f9-ad37-55c7eed2eeaf",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第4号　笠間市会計年度任用職員の給与及び費用弁償に関する条例等の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "92e03315-501e-59d6-ba27-37dfda327f2b",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第5号　笠間市公の施設の広域利用に関する協定の実施のための特例条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d0208b6f-e575-5fad-9375-0efbfdf2d7dd",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第6号　笠間市空家等対策の推進及び空家等の利活用の促進に関する条例及び笠間市空家等対策協議会設置条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7e78dcd2-84f1-528c-a268-664f0bb30906",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第7号　笠間市公告式条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6db899a0-4978-5546-a859-a201eafbb7bf",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第8号　笠間市産業活動の活性化及び雇用機会の創出のための固定資産税の特別措置に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1bc8667c-02c9-550f-bd48-708cca03a96f",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第13号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6f5f35af-692a-51a2-a55a-a05aa9acfd66",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第14号　あたごフォレストハウスの設置及び管理に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e77d2edf-fc19-5595-8f80-c7977eba666d",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第16号　笠間市手数料条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "344f5424-cf35-54cb-b5e6-e76c6b35e4c4",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第18号　地方自治法の一部を改正する法律等の施行に伴う関係条例の整理に関する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b7cbd45e-7c23-5b0e-889f-8301408f8c06",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第19号　笠間市条例の読点の表記を改める条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a391ec06-373b-57cc-8348-1c66d1c9c901",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第20号　指定管理者の指定について（あたごフォレストハウス）",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "64215296-011e-5bd5-bce0-066daba083ca",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第21号　指定管理者の指定について（あたご天狗の森野外ステージ及びフレンドリーパーク野外ステージ）",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "68b64d24-abf5-51bb-8956-e8d2e77ad299",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第22号　公の施設の広域利用に関する協議について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7195d2f6-fa46-522b-9637-9dd05cbac6e8",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第41号　行政手続における特定の個人を識別するための番号の利用等に関する法律に基づく個人番号の利用及び特定個人情報の提供に関する条例の一部を改正する条例について",
    committee: "総務産業委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "79cb168d-7883-55a4-b6c7-d8f4046ff635",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第24号　令和５年度笠間市一般会計補正予算（第８号）",
    committee: "教育福祉委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5922835f-0e24-5ee4-904d-86dfe6504c92",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第25号　令和５年度笠間市国民健康保険特別会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1e06f137-a41a-5727-8825-18d9346a23f5",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第26号　令和５年度笠間市後期高齢者医療特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4c685ebf-6706-5b7c-8a02-7e1d14db4bd2",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第27号　令和５年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "92aa4c92-7717-54f5-98c5-3a1ee22391b7",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第28号　令和５年度笠間市立病院事業会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "57bc7819-ddda-5740-8258-de0dc59d0e9b",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第9号　笠間市介護保険条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dd6cd5fe-0f70-5250-8ba3-0dee61120831",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第10号　笠間市指定地域密着型サービスの事業の人員、設備及び運営に関する基準を定める条例等の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "44d60c01-a157-5d8d-996b-a0bdee577058",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第11号　笠間市特定教育・保育施設及び特定地域型保育事業の運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3a6c894f-2fde-5594-b73a-1d91731ca265",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第12号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "244dc1bb-15aa-529e-ab17-ccce40717613",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第23号　令和５年度笠間市立病院事業会計資本金の額の減少について",
    committee: "教育福祉委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "79cb168d-7883-55a4-b6c7-d8f4046ff635",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第24号　令和５年度笠間市一般会計補正予算（第８号）",
    committee: "建設土木委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "37041532-c1fb-5442-acee-55e1b48f7fcf",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第29号　令和５年度笠間市水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f8aadbcf-97a0-5442-ba0e-8c2271a7fadb",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第30号　令和５年度笠間市工業用水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "62233799-4db8-5af1-9683-a37a4c488dd7",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第31号　令和５年度笠間市下水道事業会計補正予算（第３号）",
    committee: "建設土木委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d2322a07-a69f-5752-b75a-1df6c7aedc96",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第15号　笠間市水道事業給水条例及び笠間市布設工事監督者の配置基準及び資格基準並びに水道技術管理者の資格基準に関する条例の一部を改正する条例について",
    committee: "建設土木委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9ae701f2-f377-5ce8-a0ae-48609bff0273",
    sessionKey: "kasama-r6-1-teirei",
    billLabel:
      "議案第17号　笠間市友部都市計画友部駅前土地区画整理事業施行規程を定める条例を廃止する条例について",
    committee: "建設土木委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7f21e1c6-35dc-51f5-bf80-da9bf6b85ad4",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第32号　令和６年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e339dcf5-2130-55dd-9a1e-4aec19f36998",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第33号　令和６年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "63f172c8-661e-5114-9cfd-6bd72c6efd25",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第34号　令和６年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3715889e-d576-5f8e-b4ba-11c47ebf7798",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第35号　令和６年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5966537c-2f17-535a-b428-55ecba4f020e",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第36号　令和６年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e6e1d5cd-5e33-51bc-bead-189faf4437df",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第37号　令和６年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "85d9b535-921c-536b-bb9e-342130ff592c",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第38号　令和６年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "eb277a98-230a-589a-ac0a-dc8828c74976",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第39号　令和６年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "901d5ba5-503b-59ce-8958-74b88aa5955e",
    sessionKey: "kasama-r6-1-teirei",
    billLabel: "議案第40号　令和６年度笠間市下水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和6年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7eb1456b-d72e-5422-b47f-06869b4fd1c1",
    sessionKey: "kasama-r6-2-teirei",
    billLabel: "諮問第3号　審査請求に関する諮問について",
    committee: "総務企画委員会",
    source: "令和6年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6677166c-c258-51fe-918d-f077c7f4b5bf",
    sessionKey: "kasama-r6-2-teirei",
    billLabel: "議案第52号　動産購入契約の締結について",
    committee: "総務企画委員会",
    source: "令和6年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7cc99e3b-3be7-59c0-9eac-0ee062477cfb",
    sessionKey: "kasama-r6-2-teirei",
    billLabel: "議案第54号　令和６年度笠間市一般会計補正予算（第１号）",
    committee: "総務企画委員会",
    source: "令和6年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3f74ec94-777e-53cf-a672-a28e225f3335",
    sessionKey: "kasama-r6-2-teirei",
    billLabel:
      "議案第48号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和6年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9ade89be-7dfc-5144-8d49-6299ce277957",
    sessionKey: "kasama-r6-2-teirei",
    billLabel: "議案第50号　笠間市福祉更生事業基金条例を廃止する条例について",
    committee: "教育福祉委員会",
    source: "令和6年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7ffa0d73-8448-570a-bc09-0e310c0ae332",
    sessionKey: "kasama-r6-2-teirei",
    billLabel:
      "議案第53号　茨城県後期高齢者医療広域連合規約の一部変更に関する協議について",
    committee: "教育福祉委員会",
    source: "令和6年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7cc99e3b-3be7-59c0-9eac-0ee062477cfb",
    sessionKey: "kasama-r6-2-teirei",
    billLabel: "議案第54号　令和６年度笠間市一般会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和6年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "53b7b071-5432-50e4-8dfa-48c33addd19b",
    sessionKey: "kasama-r6-2-teirei",
    billLabel:
      "議案第55号　令和６年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和6年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e6f87c70-4f0c-5aae-8955-6b6a0cd4a579",
    sessionKey: "kasama-r6-2-teirei",
    billLabel:
      "議案第49号　笠間市内における太陽光発電設備設置事業と住環境との調和に関する条例の一部を改正する条例について",
    committee: "建設産業委員会",
    source: "令和6年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "03ab5328-0fa4-5031-8e2d-ca662264c41c",
    sessionKey: "kasama-r6-2-teirei",
    billLabel: "議案第51号　市道路線の認定について",
    committee: "建設産業委員会",
    source: "令和6年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7cc99e3b-3be7-59c0-9eac-0ee062477cfb",
    sessionKey: "kasama-r6-2-teirei",
    billLabel: "議案第54号　令和６年度笠間市一般会計補正予算（第１号）",
    committee: "建設産業委員会",
    source: "令和6年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b21488d2-53ec-51fb-8ee2-a67d6e5154f6",
    sessionKey: "kasama-r6-3-teirei",
    billLabel:
      "議案第56号　笠間市営有料自転車駐車場の設置及び管理に関する条例等の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "66265d6d-c79c-5d7a-9186-a8ac4325c43f",
    sessionKey: "kasama-r6-3-teirei",
    billLabel:
      "議案第60号　茨城租税債権管理機構規約の一部変更に関する協議について",
    committee: "総務企画委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e2ff4bb3-515e-519d-9831-681218dc5768",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "議案第61号　令和６年度笠間市一般会計補正予算（第３号）",
    committee: "総務企画委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e6f77aa1-da08-5f25-8058-baedf504967a",
    sessionKey: "kasama-r6-3-teirei",
    billLabel:
      "陳情第6-4号　国に対し、「刑事訴訟法の再審規定（再審法）の改正を求める意見書」の提出を求める陳情",
    committee: "総務企画委員会",
    source: "令和6年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "c97ab478-af02-51b4-b8bd-8ee439b995fd",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "議案第57号　笠間市国民健康保険条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7d81e726-c4bb-5e46-a553-0a6261330821",
    sessionKey: "kasama-r6-3-teirei",
    billLabel:
      "議案第58号　笠間市家庭的保育事業等の設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ddc65576-a69e-521f-aa0b-7267508cea62",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "議案第59号　工事請負契約の締結について",
    committee: "教育福祉委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e2ff4bb3-515e-519d-9831-681218dc5768",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "議案第61号　令和６年度笠間市一般会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8beb51d1-e0b0-5b33-8f13-230661b80207",
    sessionKey: "kasama-r6-3-teirei",
    billLabel:
      "議案第62号　令和６年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d3c4e33c-7b43-5cab-ba61-793132883a9f",
    sessionKey: "kasama-r6-3-teirei",
    billLabel:
      "議案第63号　令和６年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "10b90f84-8264-536b-ba90-90c66dd2b79a",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "議案第64号　令和６年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4f5a2f5a-548d-51e2-b048-87ce89ee7ac3",
    sessionKey: "kasama-r6-3-teirei",
    billLabel:
      "議案第65号　令和６年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c2ff64f8-e72b-5e3a-bae5-80c55666a8b3",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "議案第66号　令和６年度笠間市立病院事業会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "620724e3-d399-56a1-8750-f3b02117cddc",
    sessionKey: "kasama-r6-3-teirei",
    billLabel:
      "請願第6-1号　脳脊髄液減少（漏出）症医療改善を求める意見書を国及び茨城県に提出することを求める請願",
    committee: "教育福祉委員会",
    source: "令和6年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "e6150f2e-4b00-5ec2-901f-f9d438d2da7c",
    sessionKey: "kasama-r6-3-teirei",
    billLabel:
      "請願第6-2号　教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    committee: "教育福祉委員会",
    source: "令和6年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "e2ff4bb3-515e-519d-9831-681218dc5768",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "議案第61号　令和６年度笠間市一般会計補正予算（第３号）",
    committee: "建設産業委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ebb376be-28ff-5249-b7e9-b55358b1809f",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "議案第67号　令和６年度笠間市水道事業会計補正予算（第１号）",
    committee: "建設産業委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "cdb37ac5-b539-5f8f-8060-2e81163a3034",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "議案第68号　令和６年度笠間市下水道事業会計補正予算（第１号）",
    committee: "建設産業委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f2523e36-3d3d-5de6-b7b2-acacec95870b",
    sessionKey: "kasama-r6-3-teirei",
    billLabel:
      "認定第1号　令和５年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "559391ec-d890-520e-a9c5-f2e4e403d4a2",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "認定第2号　令和５年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "654bdadb-e519-55d5-b6ce-92f7c83279d0",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "認定第3号　令和５年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e7a1f2b2-9361-5abf-bb27-aa1f64eecaa4",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "認定第4号　令和５年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dac9a094-2790-5f27-8a05-320e10a1e24a",
    sessionKey: "kasama-r6-3-teirei",
    billLabel: "認定第5号　令和５年度笠間市下水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和6年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "242192bf-f75e-52a0-a151-a9bc4318401b",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "議案第70号　行政手続における特定の個人を識別するための番号の利用等に関する法律に基づく個人番号の利用及び特定個人情報の提供に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dcd10e99-3fdc-5ec9-814d-b296ea5d1635",
    sessionKey: "kasama-r6-4-teirei",
    billLabel: "議案第71号　笠間市税条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f772fe7e-bf26-5281-aa69-e05b355448c6",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "議案第76号　刑法等の一部を改正する法律の施行に伴う関係条例の整理に関する条例について",
    committee: "総務企画委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b4203786-0c6e-5d49-9439-c763ee2c7684",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "議案第77号　指定管理者の指定について（笠間市地域交流センターいわま）",
    committee: "総務企画委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dade129d-270f-529a-820e-a24e868fbd08",
    sessionKey: "kasama-r6-4-teirei",
    billLabel: "議案第81号　令和６年度笠間市一般会計補正予算（第５号）",
    committee: "総務企画委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0b97f57f-19d0-59f2-b392-dea8a21b77f4",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "議案第72号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "49e64a88-71d2-5eb7-9a3a-819016c3538a",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "議案第78号　指定管理者の指定について（笠間市いこいの家「はなさか」）",
    committee: "教育福祉委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dd1aeccd-ca3f-5be7-a55c-101546b72adf",
    sessionKey: "kasama-r6-4-teirei",
    billLabel: "議案第79号　指定管理者の指定について（笠間市児童館）",
    committee: "教育福祉委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dade129d-270f-529a-820e-a24e868fbd08",
    sessionKey: "kasama-r6-4-teirei",
    billLabel: "議案第81号　令和６年度笠間市一般会計補正予算（第５号）",
    committee: "教育福祉委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bbe8fc5a-e3e6-5922-8e48-2f34dd13d5a5",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "議案第82号　令和６年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "88e4e4c2-e8ea-54be-b386-9ea3dd219523",
    sessionKey: "kasama-r6-4-teirei",
    billLabel: "議案第83号　令和６年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f3fcbac4-ed89-59d2-9c8c-8b1ccf798607",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "議案第84号　令和６年度笠間市介護サービス事業特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "431944ac-e158-52fc-9320-214685f6d213",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "請願第6-3号　笠間市民球場・ニーズ（客席増設・安全対策屋根設置）対応への整備について",
    committee: "教育福祉委員会",
    source: "令和6年第4回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "62b71e2e-b5f8-5443-9666-7471ae74aa5e",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "議案第73号　笠間クラインガルテンの設置及び管理に関する条例を廃止する条例について",
    committee: "建設産業委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "90b3554e-cd5e-5298-949e-266ddb44768c",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "議案第74号　笠間市と茨城県信用保証協会との損失補償契約に基づく回収納付金を受け取る権利の放棄に関する条例の一部を改正する条例について",
    committee: "建設産業委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d79191f3-9996-51da-9776-d326d2fcafc2",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "議案第75号　笠間工芸の丘の設置、管理及び運営に関する条例の一部を改正する条例について",
    committee: "建設産業委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9c4a5a1b-66f0-524a-81ac-e4b06355f4c9",
    sessionKey: "kasama-r6-4-teirei",
    billLabel: "議案第80号　損害賠償の額を定め和解することについて",
    committee: "建設産業委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dade129d-270f-529a-820e-a24e868fbd08",
    sessionKey: "kasama-r6-4-teirei",
    billLabel: "議案第81号　令和６年度笠間市一般会計補正予算（第５号）",
    committee: "建設産業委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e3e85559-1671-5146-aaf5-413ce95510f3",
    sessionKey: "kasama-r6-4-teirei",
    billLabel: "議案第85号　令和６年度笠間市水道事業会計補正予算（第２号）",
    committee: "建設産業委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f05de2e0-4b6f-5437-a82d-746afb0f0f02",
    sessionKey: "kasama-r6-4-teirei",
    billLabel:
      "議案第86号　令和６年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "建設産業委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5109f121-b0ea-5fd5-ab19-4ac8eaff4a69",
    sessionKey: "kasama-r6-4-teirei",
    billLabel: "議案第87号　令和６年度笠間市下水道事業会計補正予算（第２号）",
    committee: "建設産業委員会",
    source: "令和6年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "55f5555b-bf1a-5496-9484-10815fa6736b",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "陳情第6-7号　香害、有害な化学物質の被害防止に関する陳情",
    committee: "教育福祉委員会",
    source: "令和6年第4回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "353e1a3c-cad0-5d45-b2eb-0932dfd4b4cb",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "陳情第6-8号　医療が受けられない問題の解決を求める陳情「環境負荷と環境過敏症」",
    committee: "教育福祉委員会",
    source: "令和6年第4回定例会 会議録資料（閉会中の継続審査申出書）",
  },
  {
    billId: "7e5f26d7-cd10-5fb5-bafe-a405e0b65c6d",
    sessionKey: "kasama-r7-1-rinji",
    billLabel: "議案第1号　令和６年度笠間市一般会計補正予算（第７号）",
    committee: "総務企画委員会",
    source: "令和7年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7e5f26d7-cd10-5fb5-bafe-a405e0b65c6d",
    sessionKey: "kasama-r7-1-rinji",
    billLabel: "議案第1号　令和６年度笠間市一般会計補正予算（第７号）",
    committee: "教育福祉委員会",
    source: "令和7年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7e5f26d7-cd10-5fb5-bafe-a405e0b65c6d",
    sessionKey: "kasama-r7-1-rinji",
    billLabel: "議案第1号　令和６年度笠間市一般会計補正予算（第７号）",
    committee: "建設産業委員会",
    source: "令和7年第1回臨時会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d3f68952-60a4-5385-b938-0e1afac0673b",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第44号　令和６年度笠間市一般会計補正予算（第８号）",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "d2b37b0c-a954-5003-8a00-2db5a52c7012",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第27号　笠間市職員の給与に関する条例等の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c7ef6df1-c2e5-52e1-8038-5226795d5632",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第28号　笠間市職員の特殊勤務手当に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3e2502b8-f650-5868-940e-f3e1ae0e0e7e",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第29号　笠間市職員の勤務時間、休暇等に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a1e60b1a-fab5-5c82-8eb7-0f54e5ea2681",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第30号　行政手続における特定の個人を識別するための番号の利用等に関する法律に基づく個人番号の利用及び特定個人情報の提供に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "56821486-1c80-51ce-8e67-8e9f19e50f7d",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第31号　笠間市土砂等による土地の埋立て等の規制に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "56721d3a-4782-55f7-8ee9-0561d01296f8",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第35号　笠間市非常勤消防団員に係る退職報償金の支給に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "71725705-b05d-5839-81c4-9ca1b7fde223",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第37号　笠間市手数料条例の特例に関する条例について",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1f522d2f-8c96-5ab5-860f-58cb43b00eac",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第39号　指定管理者の指定について（笠間駅北口駐車場）",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ecb333a8-8899-556c-b6a8-ceda1eb1ba9b",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第40号　指定管理者の指定について（笠間市営笠間駅北口自転車駐車場）",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e01b3073-16bb-5d34-8633-756af61354bf",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第42号　新市建設計画（第二回変更）について",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3a2a2cb6-be19-583e-a023-6964a61952ac",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第43号　茨城消防救急無線・指令センター運営協議会規約の一部変更に関する協議について",
    committee: "総務企画委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d3f68952-60a4-5385-b938-0e1afac0673b",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第44号　令和６年度笠間市一般会計補正予算（第８号）",
    committee: "教育福祉委員会",
    source: "令和7年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "237f1791-17d5-5db2-8d41-98de9d88f903",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第45号　令和６年度笠間市国民健康保険特別会計補正予算（第４号）",
    committee: "教育福祉委員会",
    source: "令和7年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "43d52555-fef3-5221-a927-3e0683e48f0b",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第46号　令和６年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和7年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "ead61576-433c-592f-be3c-72bfdcee90d2",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第47号　令和６年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和7年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "402df521-45c3-5fb4-8d0e-481170973edf",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第48号　令和６年度笠間市介護サービス事業特別会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和7年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "439b4ccd-6c95-5765-8f62-7cd688f1cdef",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第49号　令和６年度笠間市立病院事業会計補正予算（第２号）",
    committee: "教育福祉委員会",
    source: "令和7年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "08328dde-0568-58de-b87d-a855b4a309c4",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第32号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1876f795-47fe-5d2e-83dc-02582a1c9ae5",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第33号　笠間市家庭的保育事業等の設備及び運営に関する基準を定める条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d3f68952-60a4-5385-b938-0e1afac0673b",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第44号　令和６年度笠間市一般会計補正予算（第８号）",
    committee: "建設産業委員会",
    source: "令和7年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "848fd31c-1971-5021-8308-a308e22592f6",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第50号　令和６年度笠間市水道事業会計補正予算（第３号）",
    committee: "建設産業委員会",
    source: "令和7年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "cd84e02c-2492-53d3-8c84-73d5d68186e5",
    sessionKey: "kasama-r7-1-teirei",
    billLabel:
      "議案第51号　令和６年度笠間市工業用水道事業会計補正予算（第２号）",
    committee: "建設産業委員会",
    source: "令和7年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "53f3249c-4b3e-5939-88f5-84dded047907",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第52号　令和６年度笠間市下水道事業会計補正予算（第３号）",
    committee: "建設産業委員会",
    source: "令和7年第1回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "c6ef60d1-d3e9-56ad-90a1-8c19783134bc",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第34号　笠間市手数料条例の一部を改正する条例について",
    committee: "建設産業委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8a838883-33c5-5222-87ad-66555583e3d9",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第36号　笠間駅北区画整理整備基金条例を廃止する条例について",
    committee: "建設産業委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "89242721-6bda-5780-b001-9f0de6832c2e",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第38号　指定管理者の指定について（笠間市立つつじ公園）",
    committee: "建設産業委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c27b3276-a958-5fc3-a4e9-775672310c23",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第41号　工事請負契約の締結について",
    committee: "建設産業委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "72279bf0-c1b5-5437-b3cd-cc1a4e510023",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第53号　令和７年度笠間市一般会計予算",
    committee: "予算特別委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d02edf5a-332d-56a9-b671-d4bb74139417",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第54号　令和７年度笠間市国民健康保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c04581fe-269b-571e-80c9-a7857728802c",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第55号　令和７年度笠間市後期高齢者医療特別会計予算",
    committee: "予算特別委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "77336b3d-c592-5f12-98d1-41a319d59dfa",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第56号　令和７年度笠間市介護保険特別会計予算",
    committee: "予算特別委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6548a202-3bc5-5635-af81-2330fb45c46b",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第57号　令和７年度笠間市介護サービス事業特別会計予算",
    committee: "予算特別委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "fc5e7d59-2e8c-598f-a972-e0c29a80ac8c",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第58号　令和７年度笠間市立病院事業会計予算",
    committee: "予算特別委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "82e0d2b4-f917-50ca-a194-a27d11f09a75",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第59号　令和７年度笠間市水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c7121e30-6237-595f-b3fc-ff6a8b400a7a",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第60号　令和７年度笠間市工業用水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e0017799-04a2-50b0-af5f-69e7df060092",
    sessionKey: "kasama-r7-1-teirei",
    billLabel: "議案第61号　令和７年度笠間市下水道事業会計予算",
    committee: "予算特別委員会",
    source: "令和7年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c970ff7f-07ac-5e26-9334-de284589953d",
    sessionKey: "kasama-r7-2-teirei",
    billLabel: "諮問第1号　審査請求に関する諮問について",
    committee: "総務企画委員会",
    source: "令和7年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1dbf0009-039f-50fd-8ee7-3b48d5d7974b",
    sessionKey: "kasama-r7-2-teirei",
    billLabel: "議案第66号　動産購入契約の締結について（基幹系パソコン購入）",
    committee: "総務企画委員会",
    source: "令和7年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d3aa1e9d-939e-5888-a74f-4938e243eabc",
    sessionKey: "kasama-r7-2-teirei",
    billLabel: "議案第67号　動産購入契約の締結について（基幹系プリンター購入）",
    committee: "総務企画委員会",
    source: "令和7年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "98400f55-2b84-54bb-884b-671d6c5d306a",
    sessionKey: "kasama-r7-2-teirei",
    billLabel: "議案第68号　令和７年度笠間市一般会計補正予算（第１号）",
    committee: "総務企画委員会",
    source: "令和7年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "03be7d76-0584-58f6-a388-ab54df79e76c",
    sessionKey: "kasama-r7-2-teirei",
    billLabel:
      "議案第64号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和7年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "98400f55-2b84-54bb-884b-671d6c5d306a",
    sessionKey: "kasama-r7-2-teirei",
    billLabel: "議案第68号　令和７年度笠間市一般会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和7年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "45a6c37a-048f-59d4-bb3f-8b42fbe3ffa7",
    sessionKey: "kasama-r7-2-teirei",
    billLabel: "議案第65号　市道路線の廃止及び認定について",
    committee: "建設産業委員会",
    source: "令和7年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "98400f55-2b84-54bb-884b-671d6c5d306a",
    sessionKey: "kasama-r7-2-teirei",
    billLabel: "議案第68号　令和７年度笠間市一般会計補正予算（第１号）",
    committee: "建設産業委員会",
    source: "令和7年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5be47781-3841-583e-b026-b3ada0fbd375",
    sessionKey: "kasama-r7-3-teirei",
    billLabel:
      "請願第7-1号　教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    committee: "教育福祉委員会",
    source: "令和7年第3回定例会 会議録資料（委員会審査報告書）",
  },
  {
    billId: "5ac25f11-1750-5527-9ffb-f31d8ec81129",
    sessionKey: "kasama-r7-3-teirei",
    billLabel:
      "認定第1号　令和６年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "決算特別委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "83045c2f-52aa-5ef7-ad58-956505f84525",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "認定第2号　令和６年度笠間市立病院事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2c47e4a7-915c-5b18-b1ec-4fd56a8bf3ae",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "認定第3号　令和６年度笠間市水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "07071b8c-307f-56db-a747-bb80de7368f2",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "認定第4号　令和６年度笠間市工業用水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "89aee920-f63b-5b98-8f86-ba5fae7082d5",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "認定第5号　令和６年度笠間市下水道事業会計決算認定について",
    committee: "決算特別委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "381315d0-bc93-5d3c-8dc4-2c19eff7a76b",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第78号　令和７年度笠間市一般会計補正予算（第３号）",
    committee: "清掃施設整備等調査特別委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6ab9894f-b9b8-502c-bd59-ffd1994e1ab9",
    sessionKey: "kasama-r7-3-teirei",
    billLabel:
      "議案第70号　笠間市職員の勤務時間、休暇等に関する条例及び笠間市職員の育児休業等に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0ab0682e-6b85-54df-9504-7fd013424bb6",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第71号　笠間市手数料条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "48da8265-8634-55b4-8d46-a6cc9c7e12bc",
    sessionKey: "kasama-r7-3-teirei",
    billLabel:
      "議案第72号　行政手続における特定の個人を識別するための番号の利用等に関する法律に基づく個人番号の利用及び特定個人情報の提供に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "26bf440c-5811-5aa2-9e9e-e7ba04a2cd40",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第73号　笠間市税条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "381315d0-bc93-5d3c-8dc4-2c19eff7a76b",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第78号　令和７年度笠間市一般会計補正予算（第３号）",
    committee: "総務企画委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d4554823-9b5c-548b-b300-5062fbeaf89e",
    sessionKey: "kasama-r7-3-teirei",
    billLabel:
      "議案第74号　笠間市乳児等通園支援事業の設備及び運営に関する基準を定める条例について",
    committee: "教育福祉委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "13b5fdaa-8f72-509c-a046-6f25fc08b748",
    sessionKey: "kasama-r7-3-teirei",
    billLabel:
      "議案第77号　動産購入契約の締結について（笠間市立学校タブレット端末（Ｃｈｒｏｍｅｂｏｏｋ）購入）",
    committee: "教育福祉委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "381315d0-bc93-5d3c-8dc4-2c19eff7a76b",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第78号　令和７年度笠間市一般会計補正予算（第３号）",
    committee: "教育福祉委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "19bcf469-dce5-5a5f-b193-68892db94c69",
    sessionKey: "kasama-r7-3-teirei",
    billLabel:
      "議案第79号　令和７年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d5704e11-9508-5d89-bd5e-0492e5cf2461",
    sessionKey: "kasama-r7-3-teirei",
    billLabel:
      "議案第80号　令和７年度笠間市後期高齢者医療特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c00877fa-c1fc-5fe3-ad31-30db648c3967",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第81号　令和７年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ac4a9844-e056-5468-ba60-63c081f496bf",
    sessionKey: "kasama-r7-3-teirei",
    billLabel:
      "議案第82号　令和７年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d899130f-067e-5be6-9e4d-c5fe17d8a8e3",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第83号　令和７年度笠間市立病院事業会計補正予算（第１号）",
    committee: "教育福祉委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9c4f3e80-af38-5f57-ad13-2d003d14e5d7",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第75号　市道路線の認定について",
    committee: "建設産業委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f7ca7453-941d-5966-8828-f3cdf5cf8917",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第76号　工事請負契約の締結について（橋梁修繕工事）",
    committee: "建設産業委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "381315d0-bc93-5d3c-8dc4-2c19eff7a76b",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第78号　令和７年度笠間市一般会計補正予算（第３号）",
    committee: "建設産業委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "47767418-ead7-582f-8315-ee268371176e",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第84号　令和７年度笠間市水道事業会計補正予算（第１号）",
    committee: "建設産業委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "bbac5067-c8a5-5325-b3b5-2ae515a8ac7b",
    sessionKey: "kasama-r7-3-teirei",
    billLabel: "議案第85号　令和７年度笠間市下水道事業会計補正予算（第１号）",
    committee: "建設産業委員会",
    source: "令和7年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "738010dd-10d9-5bfc-a38f-1acdc598af86",
    sessionKey: "kasama-r7-4-teirei",
    billLabel: "議案第86号　笠間市職員の旅費に関する条例について",
    committee: "総務企画委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "79151763-1f08-5928-a266-5606b6f6cdb5",
    sessionKey: "kasama-r7-4-teirei",
    billLabel:
      "議案第87号　笠間市の特別職の職員で常勤のものの給与及び旅費に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6fb90ef8-1b7d-52ba-8eb0-5118630b9b2b",
    sessionKey: "kasama-r7-4-teirei",
    billLabel: "議案第89号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0033df4b-73c7-5f51-a879-b25e0cc897ac",
    sessionKey: "kasama-r7-4-teirei",
    billLabel: "議案第90号　笠間市犯罪被害者等支援条例について",
    committee: "総務企画委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "8c893a2a-0a02-544b-b69c-734d46c0e8b2",
    sessionKey: "kasama-r7-4-teirei",
    billLabel: "議案第91号　指定管理者の指定について（笠間駅北口駐車場）",
    committee: "総務企画委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "587f6bcd-93b0-5222-999d-a9135bd65f4d",
    sessionKey: "kasama-r7-4-teirei",
    billLabel:
      "議案第92号　指定管理者の指定について（笠間市営笠間駅北口自転車駐車場）",
    committee: "総務企画委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c45eee87-cad8-5c95-8142-8d69e0dc9cff",
    sessionKey: "kasama-r7-4-teirei",
    billLabel:
      "議案第93号　指定管理者の指定について（笠間市ゆかいふれあいセンター）",
    committee: "総務企画委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a4498ac9-7a2f-5256-8e7f-734a981bbf0f",
    sessionKey: "kasama-r7-4-teirei",
    billLabel:
      "議案第88号　笠間市家庭的保育事業等の設備及び運営に関する基準を定める条例等の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5ccd8cb5-4bb1-58dc-bf2b-067351012fcd",
    sessionKey: "kasama-r7-4-teirei",
    billLabel: "議案第94号　指定管理者の指定について（北山公園）",
    committee: "建設産業委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c1251549-8c41-5e01-8ac5-d7e91b43c733",
    sessionKey: "kasama-r7-4-teirei",
    billLabel: "議案第95号　指定管理者の指定について（笠間工芸の丘）",
    committee: "建設産業委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "64e9d9e8-2644-5cb2-b145-484a2046e9ea",
    sessionKey: "kasama-r7-4-teirei",
    billLabel: "議案第96号　指定管理者の指定について（笠間の家）",
    committee: "建設産業委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f01b758d-9497-5a59-b4d8-b48dfd51c758",
    sessionKey: "kasama-r7-4-teirei",
    billLabel: "議案第97号　指定管理者の指定について（道の駅かさま）",
    committee: "建設産業委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d6e457d7-8365-50c7-8a2d-31e71e8cef9c",
    sessionKey: "kasama-r7-4-teirei",
    billLabel: "議案第98号　令和７年度笠間市一般会計補正予算（第５号）",
    committee: "予算決算委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "321530ae-c73f-59f1-b6ff-65bc2f30cd37",
    sessionKey: "kasama-r7-4-teirei",
    billLabel:
      "議案第99号　令和７年度笠間市国民健康保険特別会計補正予算（第２号）",
    committee: "予算決算委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "885c20a3-cffb-55e3-9dae-35612c5ae6c5",
    sessionKey: "kasama-r7-4-teirei",
    billLabel:
      "議案第100号　令和７年度笠間市介護保険特別会計補正予算（第２号）",
    committee: "予算決算委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b4acf019-94e5-53d4-b492-f50489478e91",
    sessionKey: "kasama-r7-4-teirei",
    billLabel: "議案第101号　令和７年度笠間市水道事業会計補正予算（第２号）",
    committee: "予算決算委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2fedbcfc-1262-5473-9858-eff0773870d0",
    sessionKey: "kasama-r7-4-teirei",
    billLabel: "議案第102号　令和７年度笠間市下水道事業会計補正予算（第２号）",
    committee: "予算決算委員会",
    source: "令和7年第4回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6085907b-0f9c-5b8c-b8ee-d529c8d286e4",
    sessionKey: "kasama-r8-1-teirei",
    billLabel:
      "議案第2号　笠間市職員の給与に関する条例等の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3c057c08-36ad-598a-b65b-522e55d64c65",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第11号　令和７年度笠間市一般会計補正予算（第１０号）",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "6e5f1e8b-3825-5cf8-8c0b-32579f08dcce",
    sessionKey: "kasama-r8-1-teirei",
    billLabel:
      "議案第12号　令和７年度笠間市国民健康保険特別会計補正予算（第３号）",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c89cd74c-3f0e-5e36-a00c-aa127f46b1b5",
    sessionKey: "kasama-r8-1-teirei",
    billLabel:
      "議案第13号　令和７年度笠間市後期高齢者医療特別会計補正予算（第２号）",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "0314e9f0-75c3-5411-bf22-92b2bfa79945",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第14号　令和７年度笠間市介護保険特別会計補正予算（第３号）",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2ee44f4c-e29e-55c4-9947-f836d014a3ff",
    sessionKey: "kasama-r8-1-teirei",
    billLabel:
      "議案第15号　令和７年度笠間市介護サービス事業特別会計補正予算（第２号）",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "dcec7b8d-bafd-5885-87e1-3cbcc7ae17e4",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第16号　令和７年度笠間市立病院事業会計補正予算（第２号）",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2c17b3af-2a9c-5067-9b95-67ed95a5c1e4",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第17号　令和７年度笠間市水道事業会計補正予算（第３号）",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5fdca89d-80b6-53e0-a245-ce1288ad7e50",
    sessionKey: "kasama-r8-1-teirei",
    billLabel:
      "議案第18号　令和７年度笠間市工業用水道事業会計補正予算（第１号）",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c87bdff1-ac59-5420-9105-313c5dc9a9a7",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第19号　令和７年度笠間市下水道事業会計補正予算（第３号）",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "eb9ef538-1c62-5dac-b81e-fcf60d04aa5a",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "諮問第1号　審査請求に関する諮問について",
    committee: "総務企画委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "284ff165-dee5-5672-82cb-89af3963b126",
    sessionKey: "kasama-r8-1-teirei",
    billLabel:
      "議案第3号　笠間市の特別職の職員で非常勤のものの報酬及び費用弁償に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "83bf4bbc-bd23-5f73-889a-90a5ed040570",
    sessionKey: "kasama-r8-1-teirei",
    billLabel:
      "議案第9号　笠間市消防団員の任免、定員、服務等に関する条例及び笠間市非常勤消防団員に係る退職報償金の支給に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e7ebf77e-0612-51b5-be57-2d1d149fae66",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第10号　笠間市火災予防条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1a5593ce-c50a-5da0-aaa6-906ec26eb7ff",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第4号　笠間市介護保険条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "1ee56992-d2ed-5d79-8365-455d723508df",
    sessionKey: "kasama-r8-1-teirei",
    billLabel:
      "議案第5号　笠間市医療福祉費支給に関する条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9ff6c9ae-4761-5a5e-adb0-f57ca7d9d1b4",
    sessionKey: "kasama-r8-1-teirei",
    billLabel:
      "議案第6号　石の百年館の設置及び管理に関する条例の一部を改正する条例について",
    committee: "建設産業委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "58748bc1-5d55-50ce-ad46-528445f68c10",
    sessionKey: "kasama-r8-1-teirei",
    billLabel:
      "議案第7号　北山公園の設置及び管理に関する条例の一部を改正する条例について",
    committee: "建設産業委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d0f430d3-b847-5386-afda-612210bd6c60",
    sessionKey: "kasama-r8-1-teirei",
    billLabel:
      "議案第8号　笠間市水道事業給水条例等の一部を改正する条例について",
    committee: "建設産業委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2d9ca59f-efc3-5eed-a609-886d9d01fea0",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第20号　令和８年度笠間市一般会計予算",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "aeb71fa7-63e3-51ba-9705-2c12ddb0f334",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第21号　令和８年度笠間市国民健康保険特別会計予算",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "e487e1f3-8d3d-54c6-918c-e11d34d794a7",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第22号　令和８年度笠間市後期高齢者医療特別会計予算",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "15fd4320-df13-5a60-b558-e0f21f180ea5",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第23号　令和８年度笠間市介護保険特別会計予算",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "4048e20d-3919-56e7-b928-1035c56b0956",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第24号　令和８年度笠間市介護サービス事業特別会計予算",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "96eb900a-f6a8-5f49-8a24-c0aabeb7a697",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第25号　令和８年度笠間市立病院事業会計予算",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "046d2670-5c1a-56f0-9ddc-5214a635d03a",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第26号　令和８年度笠間市水道事業会計予算",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "7c98f451-0abe-594c-9f4a-e7a91aff9243",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第27号　令和８年度笠間市工業用水道事業会計予算",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "c015b5d2-1ed3-59b5-9731-9c01885c3d86",
    sessionKey: "kasama-r8-1-teirei",
    billLabel: "議案第28号　令和８年度笠間市下水道事業会計予算",
    committee: "予算決算委員会",
    source: "令和8年第1回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "431c6705-4042-5755-9aac-814974aa1bc5",
    sessionKey: "kasama-r8-2-teirei",
    billLabel:
      "議案第33号　笠間市職員の特殊勤務手当に関する条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和8年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "2e80fcbc-57e7-5302-9742-4ec51a852883",
    sessionKey: "kasama-r8-2-teirei",
    billLabel: "議案第36号　動産購入契約の締結について（高規格救急自動車購入）",
    committee: "総務企画委員会",
    source: "令和8年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "755bb1b8-3871-5975-b4d3-0de781012f2f",
    sessionKey: "kasama-r8-2-teirei",
    billLabel:
      "議案第34号　笠間市国民健康保険税条例の一部を改正する条例について",
    committee: "教育福祉委員会",
    source: "令和8年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "701674b4-246f-56cc-b166-368939bd2aa6",
    sessionKey: "kasama-r8-2-teirei",
    billLabel: "議案第35号　市道路線の認定について",
    committee: "建設産業委員会",
    source: "令和8年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ca3f7cf4-35f6-5474-8e71-9ed9941769b4",
    sessionKey: "kasama-r8-2-teirei",
    billLabel: "議案第37号　令和８年度笠間市一般会計補正予算（第１号）",
    committee: "予算決算委員会",
    source: "令和8年第2回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f426f375-b822-5427-b233-62350ec8eca1",
    sessionKey: "kasama-r8-3-teirei",
    billLabel:
      "請願第8-1号　教職員定数改善と義務教育費国庫負担制度堅持のための政府予算に係る意見書採択を求める請願",
    committee: "教育福祉委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "ec6a189f-fadf-50fd-902f-8ea0d6708d5a",
    sessionKey: "kasama-r8-3-teirei",
    billLabel:
      "認定第1号　令和７年度笠間市一般会計及び同特別会計歳入歳出決算認定について",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "19cb0eb5-31f0-5eb7-9460-c454c6be6bc6",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "認定第2号　令和７年度笠間市立病院事業会計決算認定について",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9ac255ef-8abd-5c88-a824-711fff5be88f",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "認定第3号　令和７年度笠間市水道事業会計決算認定について",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "3baf66aa-4247-5ad9-88cc-027495180159",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "認定第4号　令和７年度笠間市工業用水道事業会計決算認定について",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a9c827f2-fb3d-5f8d-af0c-390690107d52",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "認定第5号　令和７年度笠間市下水道事業会計決算認定について",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "792b577a-6bd5-55e9-a76c-f4d90aa7cf61",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "議案第46号　令和８年度笠間市一般会計補正予算（第３号）",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "a6fe11f9-89e2-5b35-a732-d08709d667a5",
    sessionKey: "kasama-r8-3-teirei",
    billLabel:
      "議案第47号　令和８年度笠間市国民健康保険特別会計補正予算（第１号）",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "092131f9-35b7-5fe4-95e7-99b37c43c336",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "議案第48号　令和８年度笠間市介護保険特別会計補正予算（第１号）",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "427dbbe6-7cc5-5b3e-982d-ed2a766889d0",
    sessionKey: "kasama-r8-3-teirei",
    billLabel:
      "議案第49号　令和８年度笠間市介護サービス事業特別会計補正予算（第１号）",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "264d58c5-f2e1-54d4-b136-034c3247d80d",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "議案第50号　令和８年度笠間市立病院事業会計補正予算（第１号）",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5fd849b8-c941-567e-89de-3e856ab64bcb",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "議案第51号　令和８年度笠間市水道事業会計補正予算（第１号）",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "31f3ace8-5fae-54ba-8aa4-ba92933c47ed",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "議案第52号　令和８年度笠間市下水道事業会計補正予算（第１号）",
    committee: "予算決算委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "9a4a1261-d132-5f6b-a9fb-e5446c8db5fb",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "議案第39号　笠間市税条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "23cf02d2-7a69-50b0-8953-30854c4fdd1c",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "議案第40号　笠間市印鑑条例の一部を改正する条例について",
    committee: "総務企画委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "f2e51eed-cccb-5760-983c-c5372069c972",
    sessionKey: "kasama-r8-3-teirei",
    billLabel:
      "議案第41号　地方自治法の一部を改正する法律等の施行に伴う関係条例の整理に関する条例について",
    committee: "総務企画委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "93f9e79d-b5cb-51f6-8e89-61191339ca44",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "議案第45号　和解について",
    committee: "総務企画委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "d07861b9-d058-558d-8a01-d647323ae55f",
    sessionKey: "kasama-r8-3-teirei",
    billLabel: "議案第43号　工事請負契約の締結について（空調整備工事）",
    committee: "教育福祉委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "b1dee674-e5ce-5ad9-9ceb-9d2b59a091e5",
    sessionKey: "kasama-r8-3-teirei",
    billLabel:
      "議案第44号　動産購入契約の締結について（笠間市立学校タブレット端末（Chromebook）購入）",
    committee: "教育福祉委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
  {
    billId: "5ab7e433-8bd0-5874-9c96-ee244c9511d4",
    sessionKey: "kasama-r8-3-teirei",
    billLabel:
      "議案第42号　笠間市都市計画法に基づく開発行為に関する制限の強化及び緩和に関する条例について",
    committee: "建設産業委員会",
    source: "令和8年第3回定例会 会議録資料（議案付託区分表・委員会審査報告書）",
  },
];
