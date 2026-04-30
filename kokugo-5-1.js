const UNITS = ["2回目演習", "助動詞", "助詞", "意見文", "文と文の関係", "要約", "和語"];
const QUESTIONS = [
  { id: 1, unit: "助動詞", q: "助動詞は活用する言葉ですか、活用しない言葉ですか。", a: "活用する" },
  { id: 2, unit: "助詞", q: "助詞は活用する言葉ですか、活用しない言葉ですか。", a: "活用しない" },
  { id: 3, unit: "助動詞", q: "「人に笑われる」の「れる」の意味は何ですか。", a: "受け身" },
  { id: 4, unit: "助動詞", q: "「自然と思い出される」の「れる」の意味は何ですか。", a: "自発" },
  { id: 5, unit: "助動詞", q: "「先生が話される」の「れる」の意味は何ですか。", a: "尊敬" },
  { id: 6, unit: "助動詞", q: "「なかなか覚えられない」の「られる」の意味は何ですか。", a: "可能" },
  { id: 7, unit: "助動詞", q: "「弟に勉強させる」の「させる」の意味は何ですか。", a: "使役" },
  { id: 8, unit: "助動詞", q: "「少し寒かった」の「た」の意味は何ですか。", a: "過去" },
  { id: 9, unit: "助動詞", q: "「風がおさまった」の「た」の意味は何ですか。", a: "完了" },
  { id: 10, unit: "助動詞", q: "「風が強いようだ」の「ようだ」の意味は何ですか。", a: "推定" },
  { id: 11, unit: "助動詞", q: "「彼のように優しい人」の「ようだ」の意味は何ですか。", a: "例示" },
  { id: 12, unit: "助動詞", q: "「まるで鬼のようだ」の「ようだ」の意味は何ですか。", a: "たとえ" },
  { id: 13, unit: "助動詞", q: "「晴れるだろう」の意味は、推量・意志・勧誘のどれですか。", a: "推量" },
  { id: 14, unit: "助動詞", q: "「日記を書こう」の意味は、推量・意志・勧誘のどれですか。", a: "意志" },
  { id: 15, unit: "助動詞", q: "「みんなで勉強しよう」の意味は、推量・意志・勧誘のどれですか。", a: "勧誘" },
  { id: 16, unit: "助動詞", q: "「今日はおやつを食べない」の「ない」は何ですか。", a: "打ち消しの助動詞" },
  { id: 17, unit: "助動詞", q: "「ペンがない」の「ない」は何ですか。", a: "形容詞" },
  { id: 18, unit: "助動詞", q: "「古くない」の「ない」は何ですか。", a: "補助形容詞" },
  { id: 19, unit: "助動詞", q: "「この映画はおもしろいらしい」の「らしい」の意味は何ですか。", a: "推定" },
  { id: 20, unit: "助動詞", q: "「あの人は先生だ」の「だ」の意味は何ですか。", a: "断定" },
  { id: 21, unit: "助詞", q: "「足のはやい人」の「の」は「が」に置きかえられますか。", a: "置きかえられる" },
  { id: 22, unit: "助詞", q: "「友達の本」の「の」は何をしていますか。", a: "下の名詞を修飾している" },
  { id: 23, unit: "助詞", q: "「自分のを使う」の「の」は何の意味ですか。", a: "もの" },
  { id: 24, unit: "助詞", q: "「もし晴れれば」の「ば」は何の意味ですか。", a: "仮定の順接" },
  { id: 25, unit: "助詞", q: "「イヌもいれば、ネコもいる」の「ば」は何の意味ですか。", a: "並立" },
  { id: 26, unit: "助詞", q: "「妹でさえ知っている」の「さえ」は何の意味ですか。", a: "類推" },
  { id: 27, unit: "助詞", q: "「伝えさえすればよい」の「さえ」は何の意味ですか。", a: "限定" },
  { id: 28, unit: "助詞", q: "「雨さえふってきた」の「さえ」は何の意味ですか。", a: "添加" },
  { id: 29, unit: "助詞", q: "「あの白いバスですか」の「か」は何の意味ですか。", a: "疑問" },
  { id: 30, unit: "助詞", q: "「歩いて行くか、バスに乗るか」の「か」は何の意味ですか。", a: "並立・選択" },
  { id: 31, unit: "助詞", q: "「いっしょに帰ってくれませんか」の「か」は何の意味ですか。", a: "依頼・勧誘" },
  { id: 32, unit: "助詞", q: "「ついに、ここまで来たか」の「か」は何の意味ですか。", a: "感動・詠嘆" },
  { id: 33, unit: "助詞", q: "「負けることがあるだろうか」の「か」は何の意味ですか。", a: "反語" },
  { id: 34, unit: "意見文", q: "「りこ型」は、意見・理由・何のチェックで作りますか。", a: "誤字脱字チェック" },
  { id: 35, unit: "意見文", q: "「たまご型」は、体験・まとめ・何のチェックで作りますか。", a: "誤字脱字チェック" },
  { id: 36, unit: "意見文", q: "「いりたまご型」は、意見・理由・体験・まとめ・何のチェックで作りますか。", a: "誤字脱字チェック" },
  { id: 37, unit: "意見文", q: "意見文で理由を書くとき、自分だけに当てはまる理由と、多くの人に当てはまる理由では、どちらがよいですか。", a: "多くの人に当てはまる理由" },
  { id: 38, unit: "意見文", q: "「なぜなら」は、意見・理由・体験のうち、どれを示す言葉ですか。", a: "理由" },
  { id: 39, unit: "意見文", q: "「このことから」は、意見・理由・まとめのうち、どれを示す言葉ですか。", a: "まとめ" },
  { id: 40, unit: "意見文", q: "字数が少ないときに使いやすい型は、りこ型・たまご型・いりたまご型のどれですか。", a: "りこ型" },
  { id: 41, unit: "意見文", q: "字数が多いときに使いやすい型は、りこ型・たまご型・いりたまご型のどれですか。", a: "いりたまご型" },
  { id: 42, unit: "文と文の関係", q: "前と後の内容が反対・食い違いになる関係を何といいますか。", a: "逆接" },
  { id: 43, unit: "文と文の関係", q: "前と後の内容が対等に並ぶ関係を何といいますか。", a: "並立" },
  { id: 44, unit: "文と文の関係", q: "前の内容に後の内容を付け加える関係を何といいますか。", a: "添加" },
  { id: 45, unit: "文と文の関係", q: "どちらかを選ぶ関係を何といいますか。", a: "選択" },
  { id: 46, unit: "文と文の関係", q: "話題を変える関係を何といいますか。", a: "転換" },
  { id: 47, unit: "文と文の関係", q: "「しかし」は、逆接・添加・選択のどれですか。", a: "逆接" },
  { id: 48, unit: "文と文の関係", q: "「また」は、逆接・並立・転換のどれですか。", a: "並立" },
  { id: 49, unit: "文と文の関係", q: "「さらに」は、添加・選択・転換のどれですか。", a: "添加" },
  { id: 50, unit: "文と文の関係", q: "「それとも」は、選択・逆接・理由説明のどれですか。", a: "選択" },
  { id: 51, unit: "文と文の関係", q: "「ところで」は、転換・並立・順接のどれですか。", a: "転換" },
  { id: 52, unit: "文と文の関係", q: "前の内容が理由で、後に結果が来る関係を何といいますか。", a: "順接" },
  { id: 53, unit: "文と文の関係", q: "前の内容の理由を後で説明する関係を何といいますか。", a: "理由説明" },
  { id: 54, unit: "文と文の関係", q: "「だから」は、順接・逆接・換言のどれですか。", a: "順接" },
  { id: 55, unit: "文と文の関係", q: "「なぜなら」は、理由説明・転換・並立のどれですか。", a: "理由説明" },
  { id: 56, unit: "文と文の関係", q: "具体例を出すときに使う言葉は「たとえば」「ところで」のどちらですか。", a: "たとえば" },
  { id: 57, unit: "文と文の関係", q: "別の言葉で言いかえるときに使う言葉は「つまり」「しかし」のどちらですか。", a: "つまり" },
  { id: 58, unit: "文と文の関係", q: "「つまり」「すなわち」は、例示・換言・逆接のどれですか。", a: "換言" },
  { id: 59, unit: "要約", q: "要約とは、何を短くまとめることですか。", a: "筆者の主張" },
  { id: 60, unit: "要約", q: "要約では、具体例を中心に残しますか、省きますか。", a: "省く" },
  { id: 61, unit: "要約", q: "「～と思う」は、筆者の主張を見つける手がかりになりますか。", a: "なる" },
  { id: 62, unit: "要約", q: "「～べきだ」は、筆者の主張を見つける手がかりになりますか。", a: "なる" },
  { id: 63, unit: "要約", q: "「～なければならない」は、筆者の主張を見つける手がかりになりますか。", a: "なる" },
  { id: 64, unit: "要約", q: "要約を書くとき、まず探すべきものは具体例ですか、筆者の主張ですか。", a: "筆者の主張" },
  { id: 65, unit: "要約", q: "具体例は、主張をわかりやすくするための説明ですか、要約の中心ですか。", a: "主張をわかりやすくするための説明" },
  { id: 66, unit: "和語", q: "昔から日本で使われてきた言葉を何といいますか。", a: "和語" },
  { id: 67, unit: "和語", q: "和語は「やまとことば」とも呼ばれますか。", a: "呼ばれる" },
  { id: 68, unit: "和語", q: "「みすみす」の意味は何ですか。", a: "わかっていながら、ふさわしい対応をしないさま" },
  { id: 69, unit: "和語", q: "「さしあたり」の意味は何ですか。", a: "ひとまず。今のところ" },
  { id: 70, unit: "和語", q: "「うやうやしい」の意味は何ですか。", a: "礼儀正しく丁寧である" },
  { id: 71, unit: "和語", q: "「おぼつかない」の意味は何ですか。", a: "確実でない。頼りにならない" },
  { id: 72, unit: "和語", q: "「やるせない」の意味は何ですか。", a: "心が晴れない。どうしようもない" },
  { id: 73, unit: "和語", q: "「つぶさに」の意味は何ですか。", a: "細かいところまで詳しく" },
  { id: 74, unit: "和語", q: "「いわく」の意味は何ですか。", a: "隠れた事情" },
  { id: 75, unit: "和語", q: "「ちまた」の意味は何ですか。", a: "世間。人々が住む町や通り" },
  { id: 76, unit: "和語", q: "「ひたむき」の意味は何ですか。", a: "一つのことに一生懸命になるさま" },
  { id: 77, unit: "和語", q: "「いささか」の意味は何ですか。", a: "ほんの少し" },
  { id: 78, unit: "和語", q: "「すこぶる」の意味は何ですか。", a: "とても。非常に" },
  { id: 79, unit: "和語", q: "「おびただしい」の意味は何ですか。", a: "数や量が非常に多い" },
  { id: 80, unit: "和語", q: "「ゆだねる」の意味は何ですか。", a: "人に任せる" },
  { id: 81, unit: "和語", q: "「わきまえる」の意味は何ですか。", a: "正しいことや適切な行動を理解する" },
  { id: 82, unit: "和語", q: "「むさぼる」の意味は何ですか。", a: "あきることなくほしがる。がつがつ食べる" }
];

QUESTIONS.push(
  {
    id: 201,
    unit: "2回目演習",
    kind: "choice",
    q: "「なくしてしまったものは、なかなか見つからない。」の「ない」と同じ使い方はどれですか。",
    choices: ["ぼくの分のアイスがない。", "それほど元気ではない。", "彼とはあまり話さない。", "私はあの日のうらないを信じている。"],
    a: "彼とはあまり話さない。",
    explanation: "「見つからない」は動詞を打ち消す助動詞です。「話さない」も動詞につく打ち消しの助動詞です。"
  },
  {
    id: 202,
    unit: "2回目演習",
    kind: "choice",
    q: "「あの子のように才能のある人は、なかなかいない。」の「ように」と同じ使い方はどれですか。",
    choices: ["鬼のように赤くなって怒っている。", "彼のように優しい人と友達になりたい。", "寄り道をせず、まっすぐ帰るように。", "君の笑顔は、まるで太陽のようにまぶしい。"],
    a: "彼のように優しい人と友達になりたい。",
    explanation: "どちらも、例として人をあげる使い方です。"
  },
  {
    id: 203,
    unit: "2回目演習",
    kind: "choice",
    q: "「この雨は、夜の間に雪にかわるらしい。」の「らしい」と同じ使い方はどれですか。",
    choices: ["来週公開される映画は面白いらしい。", "この作文の書きぶりはとても彼らしい。", "弟の仕草がとてもかわいらしい。", "君の描いた絵は、すばらしい出来栄えだ。"],
    a: "来週公開される映画は面白いらしい。",
    explanation: "どちらも「そう聞いた」「そう思われる」という推定の助動詞です。"
  },
  {
    id: 204,
    unit: "2回目演習",
    kind: "choice",
    q: "「これは私の本です。」の「の」と同じ使い方はどれですか。",
    choices: ["きれいなのを買った。", "走るのが好きだ。", "彼の家は大きい。", "静かなので、よく眠れた。"],
    a: "彼の家は大きい。",
    explanation: "「私の本」「彼の家」は、後ろの名詞を説明する使い方です。"
  },
  {
    id: 205,
    unit: "2回目演習",
    kind: "choice",
    q: "「時間があれば、映画を見ます。」の「ば」と同じ使い方はどれですか。",
    choices: ["安ければ、それを買います。", "つらいこともあれば、うれしいこともある。", "聞けば聞くほどわからなくなる。", "風の日もあれば、雪の日もある。"],
    a: "安ければ、それを買います。",
    explanation: "どちらも「もし～なら」という仮定の順接です。"
  },
  {
    id: 206,
    unit: "2回目演習",
    kind: "choice",
    q: "「子どもでさえその問題を解けた。」の「さえ」と同じ使い方はどれですか。",
    choices: ["彼は努力さえすれば成功するだろう。", "水さえあれば生きられる。", "君さえいればいい。", "ひらがなさえ読めない。"],
    a: "ひらがなさえ読めない。",
    explanation: "「子どもでさえ」「ひらがなさえ」は、どちらも「～すら」の意味です。限定の「さえ」と区別しましょう。"
  },
  {
    id: 207,
    unit: "2回目演習",
    kind: "choice",
    q: "「これは何ですか。」の「か」と同じ使い方はどれですか。",
    choices: ["いっしょに走りませんか。", "明日は晴れますか。", "行くか行かないか、まだ決めていない。", "サッカーをしましょうか。"],
    a: "明日は晴れますか。",
    explanation: "どちらも疑問を表す「か」です。"
  },
  {
    id: 208,
    unit: "2回目演習",
    kind: "choice",
    q: "「雨が降っています。」の「が」と同じ使い方はどれですか。",
    choices: ["この薬は苦いが、とても効き目がある。", "私は犬が好きです。", "この本は、彼が書いています。", "頭が痛いが、学校へ行きます。"],
    a: "この本は、彼が書いています。",
    explanation: "「雨が」「彼が」は主語を表します。対象を表す「犬が好き」や逆接の「苦いが」と区別しましょう。"
  },
  {
    id: 209,
    unit: "2回目演習",
    kind: "classify",
    q: "都合があり、時間通りには来られない。下線部の「られる」の意味はどれですか。",
    choices: ["受け身", "可能", "自発", "尊敬"],
    a: "可能",
    explanation: "「来ることができない」という意味なので可能です。"
  },
  {
    id: 210,
    unit: "2回目演習",
    kind: "classify",
    q: "春の訪れが感じられる。下線部の「られる」の意味はどれですか。",
    choices: ["受け身", "可能", "自発", "尊敬"],
    a: "自発",
    explanation: "自然にそう感じる意味なので自発です。"
  },
  {
    id: 211,
    unit: "2回目演習",
    kind: "classify",
    q: "先生はあの絵をもう見られましたか。下線部の「られる」の意味はどれですか。",
    choices: ["受け身", "可能", "自発", "尊敬"],
    a: "尊敬",
    explanation: "先生の動作を高めているので尊敬です。"
  },
  {
    id: 212,
    unit: "2回目演習",
    kind: "classify",
    q: "この建物は、有名な建築家によって建てられた。下線部の「られる」の意味はどれですか。",
    choices: ["受け身", "可能", "自発", "尊敬"],
    a: "受け身",
    explanation: "建物が建築家に建てられた、という受け身の意味です。"
  },
  {
    id: 213,
    unit: "2回目演習",
    kind: "wordbank",
    q: "二重とび（　）できるようになれば満足だ。語群から選びましょう。",
    choices: ["さえ", "が", "も", "しか", "ばかり"],
    a: "さえ",
    explanation: "「せめて二重とびだけでもできれば」という限定に近い意味です。"
  },
  {
    id: 214,
    unit: "2回目演習",
    kind: "wordbank",
    q: "昨日は一日中雨だった。（　）、予定していた遠足は中止になった。",
    choices: ["しかし", "だから", "たとえば", "それとも", "さらに"],
    a: "だから",
    explanation: "雨だったことが理由で、遠足が中止になった結果へつながります。"
  },
  {
    id: 215,
    unit: "2回目演習",
    kind: "wordbank",
    q: "彼は一生懸命勉強した。（　）、テストの点数はよくなかった。",
    choices: ["しかし", "だから", "たとえば", "それとも", "さらに"],
    a: "しかし",
    explanation: "努力したのに結果がよくないので、逆接の接続表現を使います。"
  },
  {
    id: 216,
    unit: "2回目演習",
    kind: "wordbank",
    q: "この公園は景色が美しい。（　）、遊具も充実している。",
    choices: ["しかし", "だから", "たとえば", "それとも", "さらに"],
    a: "さらに",
    explanation: "よい点を付け加えているので「さらに」が合います。"
  },
  {
    id: 217,
    unit: "2回目演習",
    kind: "wordbank",
    q: "日本には多くの伝統文化がある。（　）、茶道や華道が有名だ。",
    choices: ["しかし", "だから", "たとえば", "それとも", "さらに"],
    a: "たとえば",
    explanation: "茶道や華道を具体例として出しています。"
  },
  {
    id: 218,
    unit: "2回目演習",
    kind: "wordbank",
    q: "旅行に行くなら、海にしますか。（　）、山にしますか。",
    choices: ["しかし", "だから", "たとえば", "それとも", "さらに"],
    a: "それとも",
    explanation: "海か山か、二つの選択肢を示しています。"
  },
  { id: 219, unit: "2回目演習", kind: "classify", q: "「今日は宿題をしない」の「ない」は何ですか。", choices: ["打ち消しの助動詞", "形容詞", "補助形容詞", "形容詞の一部"], a: "打ち消しの助動詞", explanation: "「しない」は動詞「する」を打ち消しているので、打ち消しの助動詞です。" },
  { id: 220, unit: "2回目演習", kind: "classify", q: "「机の上にノートがない」の「ない」は何ですか。", choices: ["打ち消しの助動詞", "形容詞", "補助形容詞", "形容詞の一部"], a: "形容詞", explanation: "「存在しない」という意味なので形容詞です。" },
  { id: 221, unit: "2回目演習", kind: "classify", q: "「この話は本当ではない」の「ない」は何ですか。", choices: ["打ち消しの助動詞", "形容詞", "補助形容詞", "形容詞の一部"], a: "補助形容詞", explanation: "「本当だ」を打ち消す補助的な形容詞です。" },
  { id: 222, unit: "2回目演習", kind: "classify", q: "「はかない夢」の「ない」は何ですか。", choices: ["打ち消しの助動詞", "形容詞", "補助形容詞", "形容詞の一部"], a: "形容詞の一部", explanation: "「はかない」は一つの言葉なので、「ない」だけに分けません。" },
  { id: 223, unit: "2回目演習", kind: "classify", q: "「雲のように白い」の「ように」は何を表しますか。", choices: ["たとえ・比喩", "例示", "目的・命令に近い言い方", "推定"], a: "たとえ・比喩", explanation: "雲にたとえて白さを表しています。" },
  { id: 224, unit: "2回目演習", kind: "classify", q: "「兄のように背が高い人」の「ように」は何を表しますか。", choices: ["たとえ・比喩", "例示", "目的・命令に近い言い方", "推定"], a: "例示", explanation: "兄を例としてあげています。" },
  { id: 225, unit: "2回目演習", kind: "choice", q: "「忘れ物をしないように」の「ように」は、たとえですか。", choices: ["たとえである", "たとえではない", "推定である", "形容詞の一部である"], a: "たとえではない", explanation: "忘れ物をしないことを目的として示す言い方です。" },
  { id: 226, unit: "2回目演習", kind: "classify", q: "「明日は雨らしい」の「らしい」は何を表しますか。", choices: ["推定", "その人・ものらしい性質", "形容詞の一部", "受け身"], a: "推定", explanation: "「そう思われる」「そう聞いた」という推定です。" },
  { id: 227, unit: "2回目演習", kind: "choice", q: "「子どもらしい考え」の「らしい」は推定ですか。", choices: ["推定である", "推定ではない", "受け身である", "打ち消しである"], a: "推定ではない", explanation: "「子どもらしい」は、子どもにふさわしい性質を表します。" },
  { id: 228, unit: "2回目演習", kind: "choice", q: "「かわいらしい花」の「らしい」は助動詞ですか。", choices: ["助動詞である", "助動詞ではない", "尊敬である", "可能である"], a: "助動詞ではない", explanation: "「かわいらしい」は一つの形容詞です。" },
  { id: 229, unit: "2回目演習", kind: "classify", q: "「友達に笑われた」の「れ」は何の意味ですか。", choices: ["受け身", "可能", "自発", "尊敬"], a: "受け身", explanation: "友達から笑われた、という受け身の意味です。" },
  { id: 230, unit: "2回目演習", kind: "choice", q: "「この漢字は読められる」は正しい表現ですか。", choices: ["正しい", "正しくない", "尊敬で正しい", "受け身で正しい"], a: "正しくない", explanation: "「読める」で可能を表せるので、「読められる」は不自然です。" },
  { id: 231, unit: "2回目演習", kind: "classify", q: "「先生が話される」の「れる」は何の意味ですか。", choices: ["受け身", "可能", "自発", "尊敬"], a: "尊敬", explanation: "先生の動作を高めているので尊敬です。" },
  { id: 232, unit: "2回目演習", kind: "classify", q: "「昔のことが思い出される」の「れる」は何の意味ですか。", choices: ["受け身", "可能", "自発", "尊敬"], a: "自発", explanation: "自然に思い出す意味なので自発です。" },
  { id: 233, unit: "2回目演習", kind: "choice", q: "「この問題は一人で解けられる」は正しい表現ですか。", choices: ["正しい", "正しくない", "尊敬で正しい", "受け身で正しい"], a: "正しくない", explanation: "「解ける」で可能を表せるので、「解けられる」は不自然です。" }
);

const KOKUGO_TEXT_DATA = {
  title: "国語テキスト分",
  overview: [
    "今回の国語テキスト分では、助詞・助動詞、意見文、文と文の関係、要約、和語を学習します。",
    "助動詞は、ほかの語について意味を付け加え、活用する言葉です。助詞は、語と語の関係を示したり意味を付け加えたりする、活用しない言葉です。",
    "特に「れる・られる」「ない」「の」「ば」「さえ」「か」は、同じ形でも文の中での意味が変わるので注意が必要です。",
    "意見文では、意見・理由・体験・まとめの流れを意識します。理由は、自分だけでなく多くの人に当てはまる内容にすると説得力が出ます。",
    "文章を読むときは、逆接・並立・添加・選択・転換・順接・理由説明・例示・換言など、文と文の関係を考えます。",
    "要約では、筆者の主張を中心にまとめ、具体例は基本的に省きます。",
    "和語は、昔から日本で使われてきた言葉で、やまとことばとも呼ばれます。"
  ],
  cards: [
    { front: "助動詞とは？", back: "ほかの語について意味を付け加え、活用する言葉。" },
    { front: "助詞とは？", back: "語と語の関係を示したり、意味を付け加えたりする、活用しない言葉。" },
    { front: "「れる・られる」の4つの意味は？", back: "受け身・自発・尊敬・可能。" },
    { front: "「人に笑われる」の「れる」は？", back: "受け身。人から笑われるという意味。" },
    { front: "「自然と思い出される」の「れる」は？", back: "自発。自然にそうなるという意味。" },
    { front: "「先生が話される」の「れる」は？", back: "尊敬。先生の動作を高めている。" },
    { front: "「なかなか覚えられない」の「られる」は？", back: "可能。覚えることができないという意味。" },
    { front: "「せる・させる」の意味は？", back: "使役。人に何かをさせる意味。" },
    { front: "「た・だ」の意味は？", back: "過去・完了。" },
    { front: "「ようだ」の意味は？", back: "たとえ・推定・例示。" },
    { front: "「う・よう」の意味は？", back: "推量・意志・勧誘。" },
    { front: "「ない・ぬ」の意味は？", back: "打ち消し。" },
    { front: "「らしい」の意味は？", back: "推定。" },
    { front: "「だ」の意味は？", back: "断定。" },
    { front: "要約とは？", back: "筆者の主張を短くまとめること。" },
    { front: "要約で基本的に省くものは？", back: "具体例。" },
    { front: "和語とは？", back: "昔から日本で使われてきた言葉。やまとことばともいう。" },
    { front: "「みすみす」の意味は？", back: "わかっていながら、ふさわしい対応をしないさま。" },
    { front: "「さしあたり」の意味は？", back: "ひとまず。今のところ。" },
    { front: "「うやうやしい」の意味は？", back: "相手を敬って、礼儀正しく丁寧である。" },
    { front: "「おぼつかない」の意味は？", back: "確実でない。頼りにならない。" },
    { front: "「やるせない」の意味は？", back: "どうしようもなく、心が晴れない。" },
    { front: "「つぶさに」の意味は？", back: "細かいところまで詳しく。" },
    { front: "「ひたむき」の意味は？", back: "一つのことに一生懸命になるさま。" },
    { front: "「おびただしい」の意味は？", back: "数や量が非常に多い。" },
    { front: "「ゆだねる」の意味は？", back: "人に任せる。" },
    { front: "「わきまえる」の意味は？", back: "正しいことや適切な行動を理解する。" },
    { front: "「むさぼる」の意味は？", back: "あきることなくほしがる。がつがつ食べる。" }
  ],
  quizzes: [
    { type: "choice", question: "助動詞は活用する言葉ですか、活用しない言葉ですか。", choices: ["活用する", "活用しない", "名詞になる", "主語になる"], answer: "活用する", explanation: "助動詞は、ほかの語について意味を付け加え、活用します。" },
    { type: "choice", question: "助詞は活用する言葉ですか、活用しない言葉ですか。", choices: ["活用する", "活用しない", "必ず文末にくる", "必ず主語になる"], answer: "活用しない", explanation: "助詞は、語と語の関係を示したり意味を付け加えたりする、活用しない言葉です。" },
    { type: "choice", question: "「人に笑われる」の「れる」の意味は何ですか。", choices: ["受け身", "自発", "尊敬", "可能"], answer: "受け身", explanation: "人から笑われる、という意味なので受け身です。" },
    { type: "choice", question: "「自然と思い出される」の「れる」の意味は何ですか。", choices: ["受け身", "自発", "尊敬", "可能"], answer: "自発", explanation: "自然に思い出す、という意味なので自発です。" },
    { type: "choice", question: "「先生が話される」の「れる」の意味は何ですか。", choices: ["受け身", "自発", "尊敬", "可能"], answer: "尊敬", explanation: "先生の動作を高めているので尊敬です。" },
    { type: "choice", question: "「なかなか覚えられない」の「られる」の意味は何ですか。", choices: ["受け身", "自発", "尊敬", "可能"], answer: "可能", explanation: "覚えることができない、という意味なので可能です。" },
    { type: "choice", question: "「弟に勉強させる」の「させる」の意味は何ですか。", choices: ["使役", "推定", "断定", "打ち消し"], answer: "使役", explanation: "人に何かをさせる意味なので使役です。" },
    { type: "choice", question: "「今日はおやつを食べない」の「ない」は何ですか。", choices: ["打ち消しの助動詞", "形容詞", "形容詞の一部", "名詞"], answer: "打ち消しの助動詞", explanation: "食べるという動作を打ち消しているので、打ち消しの助動詞です。" },
    { type: "choice", question: "「ペンがない」の「ない」は何ですか。", choices: ["打ち消しの助動詞", "形容詞", "副詞", "助詞"], answer: "形容詞", explanation: "存在しないという意味なので形容詞です。" },
    { type: "choice", question: "「足のはやい人」の「の」は、何に置きかえられますか。", choices: ["が", "を", "へ", "から"], answer: "が", explanation: "「足がはやい人」と置きかえられます。" },
    { type: "choice", question: "「もし晴れれば、決行する」の「ば」は何を表しますか。", choices: ["仮定の順接", "並立", "反語", "感動"], answer: "仮定の順接", explanation: "もし晴れるなら、という仮定を表します。" },
    { type: "choice", question: "「妹でさえ知っている」の「さえ」は何の意味ですか。", choices: ["類推", "限定", "添加", "疑問"], answer: "類推", explanation: "妹ですら知っている、という意味です。" },
    { type: "choice", question: "「伝えさえすればよい」の「さえ」は何の意味ですか。", choices: ["類推", "限定", "添加", "反語"], answer: "限定", explanation: "伝えるだけでよい、という意味なので限定です。" },
    { type: "choice", question: "「あの白いバスですか」の「か」は何を表しますか。", choices: ["疑問", "選択", "依頼", "反語"], answer: "疑問", explanation: "たずねているので疑問です。" },
    { type: "choice", question: "「歩いて行くか、バスに乗るか」の「か」は何を表しますか。", choices: ["疑問", "選択", "感動", "尊敬"], answer: "選択", explanation: "歩くかバスか、どちらかを選ぶ意味です。" },
    { type: "choice", question: "前と後の内容が反対・食い違いになる関係を何といいますか。", choices: ["逆接", "並立", "添加", "例示"], answer: "逆接", explanation: "「しかし」「けれども」などでつながる関係です。" },
    { type: "choice", question: "前の内容に後の内容を付け加える関係を何といいますか。", choices: ["逆接", "添加", "選択", "換言"], answer: "添加", explanation: "「さらに」などで内容を付け加えます。" },
    { type: "choice", question: "具体例を出すときに使う言葉はどれですか。", choices: ["たとえば", "しかし", "ところで", "つまり"], answer: "たとえば", explanation: "「たとえば」は具体例を出すときに使います。" },
    { type: "choice", question: "別の言葉で言いかえるときに使う言葉はどれですか。", choices: ["つまり", "しかし", "それとも", "さらに"], answer: "つまり", explanation: "「つまり」「すなわち」は言いかえを表します。" },
    { type: "choice", question: "要約とは、何を短くまとめることですか。", choices: ["筆者の主張", "具体例", "登場人物の名前", "接続語だけ"], answer: "筆者の主張", explanation: "要約では、筆者の主張を中心にまとめます。" },
    { type: "choice", question: "要約では、具体例を基本的にどうしますか。", choices: ["省く", "必ず最初に書く", "すべて残す", "答えにしない"], answer: "省く", explanation: "具体例は主張を説明するためのものなので、要約では基本的に省きます。" },
    { type: "choice", question: "昔から日本で使われてきた言葉を何といいますか。", choices: ["和語", "漢語", "外来語", "熟語"], answer: "和語", explanation: "和語は、やまとことばとも呼ばれます。" },
    { type: "choice", question: "「さしあたり」の意味はどれですか。", choices: ["ひとまず・今のところ", "とても多い", "礼儀正しい", "人に任せる"], answer: "ひとまず・今のところ", explanation: "さしあたりは、ひとまず、今のところという意味です。" },
    { type: "choice", question: "「おびただしい」の意味はどれですか。", choices: ["数や量が非常に多い", "少しだけ", "礼儀正しい", "心が晴れない"], answer: "数や量が非常に多い", explanation: "おびただしいは、数や量が非常に多いという意味です。" },
    { type: "choice", question: "「ゆだねる」の意味はどれですか。", choices: ["人に任せる", "詳しく見る", "強くほしがる", "少しだけある"], answer: "人に任せる", explanation: "ゆだねるは、人に任せるという意味です。" }
  ]
};

const KOKUGO_EXERCISE_DATA = {
  title: "国語演習分",
  overview: [
    "国語演習分では、助詞・助動詞の見分け問題を中心に練習します。",
    "特に「ない」「ようだ・ように」「らしい」「の」「ば」「さえ」「か」「が」は、同じ形でも文の中での使い方が変わります。",
    "「れる・られる」は、受け身・可能・自発・尊敬の4つの意味を文脈から判断します。",
    "接続表現では、前後の文の関係を考えます。理由から結果なら「だから」、反対の内容なら「しかし」、具体例なら「たとえば」です。",
    "演習では、例文と同じ使い方を選ぶ問題が多いので、言葉の形だけでなく、文全体の意味を読むことが大切です。"
  ],
  cards: [
    { front: "「見つからない」の「ない」は？", back: "打ち消しの助動詞。動詞「見つかる」を打ち消している。" },
    { front: "「アイスがない」の「ない」は？", back: "形容詞。存在しないという意味。" },
    { front: "「元気ではない」の「ない」は？", back: "補助形容詞。元気だ、という状態を打ち消している。" },
    { front: "「うらない」の「ない」は？", back: "言葉の一部。打ち消しではない。" },
    { front: "「あの子のように才能のある人」の「ように」は？", back: "例示。あの子を例としてあげている。" },
    { front: "「鬼のように赤くなる」の「ように」は？", back: "たとえ・比喩。鬼にたとえている。" },
    { front: "「雨が雪にかわるらしい」の「らしい」は？", back: "推定。そう思われる、そう聞いたという意味。" },
    { front: "「彼らしい」の「らしい」は？", back: "その人らしい性質を表す。推定ではない。" },
    { front: "「かわいらしい」の「らしい」は？", back: "形容詞の一部。助動詞の推定ではない。" },
    { front: "「これは私の本です」の「の」は？", back: "後ろの名詞を修飾する使い方。" },
    { front: "「きれいなのを買った」の「の」は？", back: "もの、という意味。" },
    { front: "「走るのが好きだ」の「の」は？", back: "こと、という意味。" },
    { front: "「時間があれば」の「ば」は？", back: "仮定の順接。もし時間があるなら、という意味。" },
    { front: "「つらいこともあれば、うれしいこともある」の「ば」は？", back: "並立。両方ある、という意味。" },
    { front: "「子どもでさえ解けた」の「さえ」は？", back: "類推・すら。子どもですら、という意味。" },
    { front: "「努力さえすれば」の「さえ」は？", back: "限定。努力だけすれば、という意味。" },
    { front: "「これは何ですか」の「か」は？", back: "疑問。" },
    { front: "「行くか行かないか」の「か」は？", back: "選択。" },
    { front: "「雨が降っています」の「が」は？", back: "主語を表す。" },
    { front: "「犬が好きです」の「が」は？", back: "対象を表す。" },
    { front: "「苦いが、効き目がある」の「が」は？", back: "逆接。前と後の内容が食い違う。" },
    { front: "「来られない」の「られる」は？", back: "可能。来ることができない、という意味。" },
    { front: "「春の訪れが感じられる」の「られる」は？", back: "自発。自然にそう感じるという意味。" },
    { front: "「先生は見られましたか」の「られる」は？", back: "尊敬。先生の動作を高めている。" },
    { front: "「建てられた」の「られる」は？", back: "受け身。建物が建築家によって建てられたという意味。" }
  ],
  quizzes: [
    { type: "choice", question: "「なくしてしまったものは、なかなか見つからない。」の「ない」と同じ使い方はどれですか。", choices: ["ぼくの分のアイスがない。", "それほど元気ではない。", "彼とはあまり話さない。", "私はあの日のうらないを信じている。"], answer: "彼とはあまり話さない。", explanation: "「見つからない」は動詞を打ち消す助動詞です。「話さない」も同じ使い方です。" },
    { type: "choice", question: "「あの子のように才能のある人は、なかなかいない。」の「ように」と同じ使い方はどれですか。", choices: ["鬼のように赤くなって怒っている。", "彼のように優しい人と友達になりたい。", "寄り道をせず、まっすぐ帰るように。", "君の笑顔は、まるで太陽のようにまぶしい。"], answer: "彼のように優しい人と友達になりたい。", explanation: "「あの子のように」「彼のように」は、どちらも例をあげる使い方です。" },
    { type: "choice", question: "「この雨は、夜の間に雪にかわるらしい。」の「らしい」と同じ使い方はどれですか。", choices: ["来週公開される映画は面白いらしい。", "この作文の書きぶりはとても彼らしい。", "弟の仕草がとてもかわいらしい。", "君の描いた絵は、すばらしい出来栄えだ。"], answer: "来週公開される映画は面白いらしい。", explanation: "どちらも、そう聞いた、そう思われるという推定です。" },
    { type: "choice", question: "「これは私の本です。」の「の」と同じ使い方はどれですか。", choices: ["きれいなのを買った。", "走るのが好きだ。", "彼の家は大きい。", "静かなので、よく眠れた。"], answer: "彼の家は大きい。", explanation: "「私の本」「彼の家」は、どちらも後ろの名詞を説明しています。" },
    { type: "choice", question: "「時間があれば、映画を見ます。」の「ば」と同じ使い方はどれですか。", choices: ["安ければ、それを買います。", "つらいこともあれば、うれしいこともある。", "聞けば聞くほどわからなくなる。", "風の日もあれば、雪の日もある。"], answer: "安ければ、それを買います。", explanation: "どちらも、もし〜なら、という仮定の意味です。" },
    { type: "choice", question: "「子どもでさえその問題を解けた。」の「さえ」と同じ使い方はどれですか。", choices: ["彼は努力さえすれば成功するだろう。", "水さえあれば生きられる。", "君さえいればいい。", "ひらがなさえ読めない。"], answer: "ひらがなさえ読めない。", explanation: "「子どもでさえ」「ひらがなさえ」は、どちらも、〜すら、という意味です。" },
    { type: "choice", question: "「これは何ですか。」の「か」と同じ使い方はどれですか。", choices: ["いっしょに走りませんか。", "明日は晴れますか。", "行くか行かないか、まだ決めていない。", "サッカーをしましょうか。"], answer: "明日は晴れますか。", explanation: "どちらも疑問を表す「か」です。" },
    { type: "choice", question: "「雨が降っています。」の「が」と同じ使い方はどれですか。", choices: ["この薬は苦いが、とても効き目がある。", "私は犬が好きです。", "この本は、彼が書いています。", "頭が痛いが、学校へ行きます。"], answer: "この本は、彼が書いています。", explanation: "「雨が」「彼が」は、どちらも主語を表しています。" },
    { type: "choice", question: "「時間通りには来られない。」の「られる」の意味は何ですか。", choices: ["受け身", "可能", "自発", "尊敬"], answer: "可能", explanation: "来ることができない、という意味なので可能です。" },
    { type: "choice", question: "「春の訪れが感じられる。」の「られる」の意味は何ですか。", choices: ["受け身", "可能", "自発", "尊敬"], answer: "自発", explanation: "自然にそう感じるという意味なので自発です。" },
    { type: "choice", question: "「先生はあの絵をもう見られましたか。」の「られる」の意味は何ですか。", choices: ["受け身", "可能", "自発", "尊敬"], answer: "尊敬", explanation: "先生の動作を高めているので尊敬です。" },
    { type: "choice", question: "「この建物は、有名な建築家によって建てられた。」の「られる」の意味は何ですか。", choices: ["受け身", "可能", "自発", "尊敬"], answer: "受け身", explanation: "建物が建築家によって建てられた、という意味なので受け身です。" },
    { type: "choice", question: "「二重とび（　）できるようになれば満足だ。」に入る言葉として最も自然なものはどれですか。", choices: ["さえ", "が", "も", "ばかり"], answer: "さえ", explanation: "せめて二重とびだけでもできれば、という意味になります。" },
    { type: "choice", question: "「昨日は一日中雨だった。（　）、予定していた遠足は中止になった。」に入る接続表現はどれですか。", choices: ["しかし", "だから", "たとえば", "それとも", "さらに"], answer: "だから", explanation: "雨だったことが理由で、遠足が中止になったという結果につながります。" },
    { type: "choice", question: "「彼は一生懸命勉強した。（　）、テストの点数はよくなかった。」に入る接続表現はどれですか。", choices: ["しかし", "だから", "たとえば", "それとも", "さらに"], answer: "しかし", explanation: "一生懸命勉強したのに点数がよくなかったので、逆接です。" },
    { type: "choice", question: "「この公園は景色が美しい。（　）、遊具も充実している。」に入る接続表現はどれですか。", choices: ["しかし", "だから", "たとえば", "それとも", "さらに"], answer: "さらに", explanation: "景色が美しいことに、遊具も充実していることを付け加えています。" },
    { type: "choice", question: "「日本には多くの伝統文化がある。（　）、茶道や華道が有名だ。」に入る接続表現はどれですか。", choices: ["しかし", "だから", "たとえば", "それとも", "さらに"], answer: "たとえば", explanation: "茶道や華道を、伝統文化の具体例としてあげています。" },
    { type: "choice", question: "「旅行に行くなら、海にしますか。（　）、山にしますか。」に入る接続表現はどれですか。", choices: ["しかし", "だから", "たとえば", "それとも", "さらに"], answer: "それとも", explanation: "海か山か、二つの選択肢を示しています。" },
    { type: "choice", question: "「今日は宿題をしない」の「ない」は何ですか。", choices: ["打ち消しの助動詞", "形容詞", "補助形容詞", "形容詞の一部"], answer: "打ち消しの助動詞", explanation: "動詞「する」を打ち消しているので、打ち消しの助動詞です。" },
    { type: "choice", question: "「机の上にノートがない」の「ない」は何ですか。", choices: ["打ち消しの助動詞", "形容詞", "補助形容詞", "形容詞の一部"], answer: "形容詞", explanation: "存在しないという意味なので形容詞です。" },
    { type: "choice", question: "「この話は本当ではない」の「ない」は何ですか。", choices: ["打ち消しの助動詞", "形容詞", "補助形容詞", "形容詞の一部"], answer: "補助形容詞", explanation: "本当だ、という判断を打ち消している補助形容詞です。" },
    { type: "choice", question: "「雲のように白い」の「ように」は何を表しますか。", choices: ["たとえ・比喩", "例示", "疑問", "打ち消し"], answer: "たとえ・比喩", explanation: "白さを雲にたとえています。" },
    { type: "choice", question: "「兄のように背が高い人」の「ように」は何を表しますか。", choices: ["たとえ・比喩", "例示", "反語", "尊敬"], answer: "例示", explanation: "兄を例としてあげています。" },
    { type: "choice", question: "「明日は雨らしい」の「らしい」は何を表しますか。", choices: ["推定", "受け身", "使役", "断定"], answer: "推定", explanation: "そう聞いた、そう思われるという意味です。" },
    { type: "choice", question: "「子どもらしい考え」の「らしい」は推定ですか。", choices: ["推定である", "推定ではない"], answer: "推定ではない", explanation: "子どもらしい性質を表しており、推定ではありません。" }
  ]
};

function buildStudyPrep(textData, exerciseData) {
  const displayText = (value) => String(value).replace(/\u5c0f\u30c6\u30b9\u30c8/g, "演習");
  const toPoints = (data) => data.overview.map((body, index) => ({
    title: index === 0 ? displayText(data.title) : `要点${index + 1}`,
    body: displayText(body)
  }));
  const toCards = (data) => data.cards.map((card) => ({
    front: displayText(card.front),
    back: displayText(card.back)
  }));
  return {
    text: {
      points: toPoints(textData),
      flashcards: toCards(textData)
    },
    exercise: {
      points: toPoints(exerciseData),
      flashcards: toCards(exerciseData)
    }
  };
}

function buildDataQuestions(data, startId) {
  return data.quizzes.map((quiz, index) => ({
    id: startId + index,
    unit: data.title,
    kind: quiz.type === "choice" ? "choice" : "short",
    q: quiz.question,
    choices: quiz.choices,
    a: quiz.answer,
    explanation: quiz.explanation || "",
    ex: quiz.explanation || ""
  }));
}

const LEGACY_STUDY_PREP = {
  text: {
    points: [
      { title: "助動詞・助詞は役割で見る", body: "言葉そのものだけでなく、文の中でどんな働きをしているかを確認します。" },
      { title: "意見文は型で整理する", body: "意見、理由、体験、まとめの順番を意識すると、文章の構成を見つけやすくなります。" },
      { title: "接続語は文と文の関係を表す", body: "逆接、並立、添加、選択、転換、順接、理由説明をキーワードと一緒に覚えます。" },
      { title: "要約は主張を中心に残す", body: "具体例を全部残すのではなく、筆者の主張と大事な理由を短くまとめます。" }
    ],
    flashcards: [
      { front: "助動詞", back: "言葉に意味を付け加えて、活用する言葉です。" },
      { front: "助詞", back: "言葉と言葉の関係や細かい意味を表し、活用しない言葉です。" },
      { front: "意見文の基本", back: "意見、理由、体験、まとめのつながりを読むことが大切です。" },
      { front: "逆接", back: "前と後の内容が反対・食い違いになる関係です。例: しかし。" },
      { front: "要約", back: "筆者の主張を中心に、文章を短くまとめることです。" },
      { front: "和語", back: "昔から日本で使われてきた言葉です。やまとことばとも呼ばれます。" }
    ]
  },
  exercise: {
    points: [
      { title: "一問一答はキーワードを先に見る", body: "問題文の中の『何を聞かれているか』をつかんでから答えます。" },
      { title: "分類問題は似た選択肢を比べる", body: "助動詞、助詞、形容詞など、まぎらわしいものほど文の中の働きで判断します。" },
      { title: "間違えた問題は答えだけで終わらせない", body: "なぜその答えになるかを確認して、同じ型の問題に使えるようにします。" }
    ],
    flashcards: [
      { front: "『ない』の見分け", back: "動詞を打ち消すなら助動詞、存在しない意味なら形容詞として考えます。" },
      { front: "『ように』", back: "たとえ、例示、目的に近い言い方など、文の意味で判断します。" },
      { front: "『らしい』", back: "推定を表す場合と、そのものらしい性質を表す場合があります。" },
      { front: "受け身・可能・尊敬・自発", back: "『れる・られる』は、主語と意味の流れを見て判断します。" }
    ]
  }
};

const STUDY_PREP = buildStudyPrep(KOKUGO_TEXT_DATA, KOKUGO_EXERCISE_DATA);
UNITS.unshift(KOKUGO_TEXT_DATA.title, KOKUGO_EXERCISE_DATA.title);
QUESTIONS.push(
  ...buildDataQuestions(KOKUGO_TEXT_DATA, 5000),
  ...buildDataQuestions(KOKUGO_EXERCISE_DATA, 6000)
);

const STORAGE_KEY = "kokugo-5-1-history";
const state = { unit: "", list: [], index: 0, score: 0, wrong: [], selected: "", answered: false };
const screens = {
  unit: document.querySelector("#unitScreen"),
  quiz: document.querySelector("#quizScreen"),
  result: document.querySelector("#resultScreen")
};
const unitGrid = document.querySelector("#unitGrid");
const historySummary = document.querySelector("#historySummary");
const quizProgress = document.querySelector("#quizProgress");
const quizUnit = document.querySelector("#quizUnit");
const quizQuestion = document.querySelector("#quizQuestion");
const answerArea = document.querySelector("#answerArea");
const feedback = document.querySelector("#feedback");
const checkAnswer = document.querySelector("#checkAnswer");
const nextQuestion = document.querySelector("#nextQuestion");

function getHistory() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"sessions":[],"wrongIds":[]}');
}

function saveHistory(entry) {
  const history = getHistory();
  history.sessions.unshift(entry);
  history.sessions = history.sessions.slice(0, 20);
  history.wrongIds = entry.wrongIds;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

function normalize(text) {
  return String(text).replace(/\s/g, "").replace(/[。、．.]/g, "").trim();
}

function questionType(question) {
  if (question.kind) return question.kind;
  if (question.id % 3 === 0) return "fill";
  if (question.id % 3 === 1) return "choice";
  return "short";
}

function choicesFor(question) {
  if (question.choices) return shuffle(question.choices);
  const pool = QUESTIONS.filter((item) => item.unit === question.unit && item.a !== question.a).map((item) => item.a);
  const fallback = QUESTIONS.filter((item) => item.a !== question.a).map((item) => item.a);
  return shuffle([question.a, ...shuffle(pool.length >= 3 ? pool : fallback).slice(0, 3)]);
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.add("hidden"));
  document.querySelectorAll("[data-study-panel]").forEach((panel) => panel.classList.add("hidden"));
  if (name === "unit") {
    document.querySelector('[data-study-panel="quiz"]')?.classList.remove("hidden");
    setActiveStudyTab("quiz");
  }
  screens[name].classList.remove("hidden");
}

function setActiveStudyTab(tabName) {
  document.querySelectorAll(".tab-btn[data-study-tab]").forEach((button) => {
    button.classList.toggle("active", button.dataset.studyTab === tabName);
  });
}

function showStudyPanel(tabName) {
  Object.values(screens).forEach((screen) => screen.classList.add("hidden"));
  document.querySelectorAll("[data-study-panel]").forEach((panel) => panel.classList.add("hidden"));
  document.querySelector(`[data-study-panel="${tabName}"]`)?.classList.remove("hidden");
  setActiveStudyTab(tabName);
}

function renderPointList(id, points, countId) {
  document.querySelector(`#${countId}`).textContent = `${points.length}ポイント`;
  document.querySelector(`#${id}`).innerHTML = points.map((point) => `
    <section class="point">
      <strong>${point.title}</strong>
      <div>${point.body}</div>
    </section>
  `).join("");
}

function renderFlashGrid(id, cards, countId) {
  document.querySelector(`#${countId}`).textContent = `${cards.length}枚`;
  document.querySelector(`#${id}`).innerHTML = cards.map((card) => `
    <div class="flashcard">
      <button type="button" aria-label="暗記カードをめくる">
        <div class="flash-inner">
          <div class="flash-face flash-front">
            <span class="flash-label">QUESTION</span>
            <div class="flash-text">${card.front}</div>
            <div class="flash-tip">タップして答えを見る</div>
          </div>
          <div class="flash-face flash-back">
            <span class="flash-label">ANSWER</span>
            <div class="flash-text">${card.back}</div>
            <div class="flash-tip">もう一度タップで戻る</div>
          </div>
        </div>
      </button>
    </div>
  `).join("");
  document.querySelectorAll(`#${id} .flashcard`).forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("flipped"));
  });
}

function renderStudyPrep() {
  renderPointList("textSummaryPoints", STUDY_PREP.text.points, "textPointCount");
  renderFlashGrid("textFlashGrid", STUDY_PREP.text.flashcards, "textFlashCount");
  renderPointList("exerciseSummaryPoints", STUDY_PREP.exercise.points, "exercisePointCount");
  renderFlashGrid("exerciseFlashGrid", STUDY_PREP.exercise.flashcards, "exerciseFlashCount");
  document.querySelectorAll("[data-study-tab]").forEach((button) => {
    button.addEventListener("click", () => showStudyPanel(button.dataset.studyTab));
  });
}

function renderUnits() {
  const history = getHistory();
  historySummary.textContent = history.sessions.length
    ? `前回までの学習: ${history.sessions.length}回 / 復習待ち ${history.wrongIds.length}問`
    : "まだ学習履歴はありません。好きな単元から始めましょう。";

  unitGrid.innerHTML = UNITS.map((unit) => {
    const total = QUESTIONS.filter((q) => q.unit === unit).length;
    const latest = history.sessions.find((session) => session.unit === unit);
    const score = latest ? `${latest.score}/${latest.total}問正解` : "未学習";
    return `
      <article class="unit-card">
        <div>
          <span class="mini-tag">${total}問</span>
          <h3>${unit}</h3>
          <p>${score}</p>
        </div>
        <button class="action" type="button" data-unit="${unit}">始める</button>
      </article>
    `;
  }).join("");

  if (history.wrongIds.length) {
    unitGrid.insertAdjacentHTML("beforeend", `
      <article class="unit-card review-card">
        <div>
          <span class="mini-tag soon">${history.wrongIds.length}問</span>
          <h3>間違えた問題</h3>
          <p>前回までの苦手だけを復習します。</p>
        </div>
        <button class="action" type="button" data-review="wrong">復習する</button>
      </article>
    `);
  }

  unitGrid.querySelectorAll("[data-unit]").forEach((button) => {
    button.addEventListener("click", () => startQuiz(button.dataset.unit));
  });
  unitGrid.querySelector("[data-review='wrong']")?.addEventListener("click", startWrongReview);
}

function startQuiz(unit, list = null) {
  state.unit = unit;
  state.list = shuffle(list || QUESTIONS.filter((q) => q.unit === unit));
  state.index = 0;
  state.score = 0;
  state.wrong = [];
  showScreen("quiz");
  renderQuestion();
}

function startWrongReview() {
  const history = getHistory();
  startQuiz("間違えた問題", QUESTIONS.filter((q) => history.wrongIds.includes(q.id)));
}

function renderQuestion() {
  state.selected = "";
  state.answered = false;
  const q = state.list[state.index];
  const type = questionType(q);
  quizProgress.textContent = `${state.index + 1}/${state.list.length}`;
  const typeNames = { choice: "4択問題", wordbank: "語群選択", classify: "意味分類", fill: "穴埋め式", short: "一問一答" };
  quizUnit.textContent = `${state.unit} / ${typeNames[type] || "問題"}`;
  quizQuestion.textContent = type === "fill" ? q.q.replace("何", "____") : q.q;
  feedback.style.display = "none";
  feedback.textContent = "";
  checkAnswer.classList.remove("hidden");
  nextQuestion.classList.add("hidden");

  if (["choice", "wordbank", "classify"].includes(type)) {
    answerArea.innerHTML = choicesFor(q).map((choice) => (
      `<button class="choice" type="button" data-answer="${choice}">${choice}</button>`
    )).join("");
    answerArea.querySelectorAll(".choice").forEach((button) => {
      button.addEventListener("click", () => {
        answerArea.querySelectorAll(".choice").forEach((item) => item.classList.remove("selected"));
        button.classList.add("selected");
        state.selected = button.dataset.answer;
      });
    });
    return;
  }

  answerArea.innerHTML = `
    <label class="answer-label" for="typedAnswer">答えを入力</label>
    <input class="answer-input" id="typedAnswer" type="text" autocomplete="off" inputmode="text">
  `;
  answerArea.querySelector("#typedAnswer").focus();
}

function markAnswer() {
  if (state.answered) return;
  const q = state.list[state.index];
  const type = questionType(q);
  const input = answerArea.querySelector("#typedAnswer");
  const answer = ["choice", "wordbank", "classify"].includes(type) ? state.selected : input.value;
  if (!answer) {
    feedback.style.display = "block";
    feedback.textContent = "答えを選ぶか、入力してから答え合わせをしてください。";
    return;
  }

  const correct = normalize(answer) === normalize(q.a);
  state.answered = true;
  if (correct) state.score += 1;
  if (!correct) state.wrong.push(q);

  if (["choice", "wordbank", "classify"].includes(type)) {
    answerArea.querySelectorAll(".choice").forEach((button) => {
      button.disabled = true;
      if (normalize(button.dataset.answer) === normalize(q.a)) button.classList.add("correct");
      if (button.dataset.answer === answer && !correct) button.classList.add("incorrect");
    });
  } else {
    input.disabled = true;
    input.classList.add(correct ? "correct-input" : "incorrect-input");
  }

  feedback.style.display = "block";
  feedback.textContent = `${correct ? "正解です。" : `答えは「${q.a}」です。`} ${explain(q)}`;
  checkAnswer.classList.add("hidden");
  nextQuestion.classList.remove("hidden");
}

function explain(q) {
  if (q.explanation) return q.explanation;
  const notes = {
    "助動詞": "助動詞は、語について意味を付け加え、活用する言葉です。",
    "助詞": "助詞は、語と語の関係や細かい意味を表し、活用しません。",
    "意見文": "意見文は、意見・理由・体験・まとめのつながりを意識します。",
    "文と文の関係": "接続語を見ると、前後の文の関係を判断しやすくなります。",
    "要約": "要約では、具体例よりも筆者の主張を中心に残します。",
    "和語": "和語は、昔から日本で使われてきた言葉です。"
  };
  return notes[q.unit] || "問題文のキーワードをもう一度確認しましょう。";
}

function next() {
  if (state.index < state.list.length - 1) {
    state.index += 1;
    renderQuestion();
    return;
  }
  showResult();
}

function showResult() {
  const wrongIds = state.wrong.map((q) => q.id);
  saveHistory({
    unit: state.unit,
    score: state.score,
    total: state.list.length,
    wrongIds,
    date: new Date().toISOString()
  });

  document.querySelector("#scoreTitle").textContent = `${state.score}/${state.list.length} 問正解`;
  document.querySelector("#scoreMessage").textContent = state.wrong.length
    ? "間違えた問題だけをもう一度練習できます。"
    : "全問正解です。よくできました。";
  document.querySelector("#wrongList").innerHTML = state.wrong.length
    ? state.wrong.map((q) => `<article class="summary-item ng"><strong>${q.unit}</strong><span>${q.q}</span><span>答え: ${q.a}</span></article>`).join("")
    : `<article class="summary-item ok"><strong>完成</strong><span>この単元はばっちりです。</span></article>`;
  document.querySelector("#retryWrong").disabled = state.wrong.length === 0;
  showScreen("result");
}

checkAnswer.addEventListener("click", markAnswer);
nextQuestion.addEventListener("click", next);
document.querySelector("#backToUnits").addEventListener("click", () => {
  renderUnits();
  showScreen("unit");
});
document.querySelector("#finishToUnits").addEventListener("click", () => {
  renderUnits();
  showScreen("unit");
});
document.querySelector("#restartUnit").addEventListener("click", () => {
  startQuiz(state.unit === "間違えた問題" ? UNITS[0] : state.unit);
});
document.querySelector("#retryWrong").addEventListener("click", () => {
  if (state.wrong.length) startQuiz("間違えた問題", state.wrong);
});
document.querySelector("#resetHistory").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderUnits();
});

renderStudyPrep();
renderUnits();
