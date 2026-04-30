window.STUDY_APP_DATA = {
  ranges: [
    {
      id: "5-1",
      title: "5-1 範囲",
      description: "現在使えるテキストと演習です。",
      items: [
        {
          id: "kokugo-5-1",
          type: "app",
          title: "国語 5-1",
          subtitle: "助動詞・助詞・意見文・文と文の関係・要約・和語を単元別に練習できます。",
          topic: "国語",
          status: "ready",
          minutes: "テスト対策",
          href: "kokugo-5-1.html"
        },
        {
          id: "sansu-5-1",
          type: "app",
          title: "算数 5-1",
          subtitle: "濃さ、食塩水、混ぜる問題、蒸発、逆算、容器問題を単元別に練習できます。",
          topic: "算数",
          status: "ready",
          minutes: "濃さ",
          href: "sansu-5-1.html"
        },
        {
          id: "rika-5-1",
          type: "app",
          title: "理科 5-1",
          subtitle: "電流と抵抗、直列・並列、電池、スイッチ、回路図問題を単元別に練習できます。",
          topic: "理科",
          status: "ready",
          minutes: "電流と抵抗",
          href: "rika-5-1.html"
        },
        {
          id: "shakai-5-1",
          type: "app",
          title: "社会 5-1",
          subtitle: "旧石器時代から奈良時代まで、年表・人物・文化を単元別に練習できます。",
          topic: "社会",
          status: "ready",
          minutes: "歴史",
          href: "shakai-5-1.html"
        },
        {
          id: "5-1-text",
          type: "text",
          title: "5-1 テキスト",
          subtitle: "説明を読みながら、大事な言葉を整理します。",
          topic: "5-1",
          status: "ready",
          minutes: "10分",
          sections: [
            {
              heading: "学習のポイント",
              body: "ここに5-1の本文を入れます。短い段落に分けると、スマホでも読みやすくなります。",
              points: ["大事な言葉を声に出して読む", "例と説明をセットで覚える", "最後に演習で確認する"]
            },
            {
              heading: "覚えること",
              body: "用語や公式、人物名などをここにまとめます。必要に応じて項目を増やせます。",
              points: ["言葉の意味", "使い方や例", "間違えやすいところ"]
            },
            {
              heading: "確認",
              body: "読み終わったら、5-1演習で理解できたか確認しましょう。",
              points: ["自信がない項目に印をつける", "間違えた問題はテキストに戻る"]
            }
          ],
          checklist: ["本文を読んだ", "大事な言葉を確認した", "演習に進む準備ができた"]
        },
        {
          id: "5-1-practice",
          type: "practice",
          title: "5-1 演習",
          subtitle: "選択問題で理解度をチェックします。",
          topic: "5-1",
          status: "ready",
          minutes: "5分",
          questions: [
            {
              question: "5-1テキストを読んだあと、最初に確認するとよいことはどれですか。",
              choices: ["大事な言葉の意味", "ページの色", "ファイル名だけ"],
              answer: 0,
              explanation: "テキストの内容を定着させるには、まず重要語句の意味を確認します。"
            },
            {
              question: "演習で間違えた時のおすすめの動きはどれですか。",
              choices: ["すぐ別の範囲へ進む", "テキストに戻って確認する", "答えを見ないまま終わる"],
              answer: 1,
              explanation: "間違えた問題は、対応するテキストに戻ると理解が深まります。"
            },
            {
              question: "スマホでも読みやすくするために、本文はどう入れるとよいですか。",
              choices: ["短い段落に分ける", "すべて1行にする", "画像だけにする"],
              answer: 0,
              explanation: "短い段落にすると、画面幅が狭い時も読みやすくなります。"
            }
          ]
        }
      ]
    },
    {
      id: "5-2",
      title: "5-2 範囲",
      description: "次に追加する予定の教材です。",
      items: [
        {
          id: "5-2-text",
          type: "text",
          title: "5-2 テキスト",
          subtitle: "内容を追加すると開けるようになります。",
          topic: "5-2",
          status: "soon",
          minutes: "準備中"
        },
        {
          id: "5-2-practice",
          type: "practice",
          title: "5-2 演習",
          subtitle: "問題を追加すると開けるようになります。",
          topic: "5-2",
          status: "soon",
          minutes: "準備中"
        }
      ]
    },
    {
      id: "5-3",
      title: "5-3 範囲",
      description: "あとから同じ形で増やせます。",
      items: [
        {
          id: "5-3-text",
          type: "text",
          title: "5-3 テキスト",
          subtitle: "内容を追加すると開けるようになります。",
          topic: "5-3",
          status: "soon",
          minutes: "準備中"
        },
        {
          id: "5-3-practice",
          type: "practice",
          title: "5-3 演習",
          subtitle: "問題を追加すると開けるようになります。",
          topic: "5-3",
          status: "soon",
          minutes: "準備中"
        }
      ]
    }
  ]
};
