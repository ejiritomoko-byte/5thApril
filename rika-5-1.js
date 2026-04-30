const UNITS = [
  "導体・不導体・抵抗",
  "抵抗と電流の関係",
  "豆電球の直列つなぎ",
  "豆電球の並列つなぎ",
  "直列と並列が混ざった回路",
  "電池の直列つなぎ",
  "電池の並列つなぎ",
  "豆電球の明るさ",
  "スイッチのある回路",
  "図を見て考える問題",
  "メダカのたん生",
  "ヒトのたん生",
  "胎盤・へその緒・羊水",
  "導体・絶縁体・抵抗",
  "演習 豆電球の直列つなぎ",
  "演習 豆電球の並列つなぎ",
  "電流と明るさ",
  "まとめテスト"
];

const RAW_QUESTIONS = [
  [1, "導体・不導体・抵抗", "電流をよく通す物質を何といいますか。", "導体", "金属はふつう導体です。"],
  [2, "導体・不導体・抵抗", "電流をほとんど通さない物質を何といいますか。", "不導体", "絶縁体ともいいます。"],
  [3, "導体・不導体・抵抗", "不導体は別名何といいますか。", "絶縁体", "ガラスやゴムなどです。"],
  [4, "導体・不導体・抵抗", "ニッケルとクロムの合金で、電熱線に使われるものは何ですか。", "ニクロム", "ニクロム線として使われます。"],
  [5, "導体・不導体・抵抗", "電流の通りにくさを何といいますか。", "抵抗", "単位はΩです。"],
  [6, "導体・不導体・抵抗", "抵抗の単位は何ですか。", "Ω", "オームと読みます。"],
  [7, "導体・不導体・抵抗", "金属は、電流をよく通しますか。", "通す", "金属は導体です。"],
  [8, "導体・不導体・抵抗", "ガラスは導体ですか、不導体ですか。", "不導体", "電流をほとんど通しません。"],
  [9, "導体・不導体・抵抗", "ゴムは導体ですか、不導体ですか。", "不導体", "電流をほとんど通しません。"],
  [10, "導体・不導体・抵抗", "銅は電流を通しやすいですか。", "通しやすい", "導線に使われます。"],
  [11, "抵抗と電流の関係", "抵抗が大きくなると、電流は大きくなりますか、小さくなりますか。", "小さくなる", "抵抗は電流の通りにくさです。"],
  [12, "抵抗と電流の関係", "抵抗が2倍になると、電流は何倍になりますか。", "1/2倍", "同じ電池なら、電流は抵抗に反比例します。"],
  [13, "抵抗と電流の関係", "抵抗が3倍になると、電流は何倍になりますか。", "1/3倍", "抵抗が大きいほど電流は小さくなります。"],
  [14, "抵抗と電流の関係", "電流が2倍流れるとき、抵抗は何倍になっていますか。", "1/2倍", "同じ電池なら、抵抗は小さくなっています。"],
  [15, "抵抗と電流の関係", "電流が1/3になるとき、抵抗は何倍ですか。", "3倍", "抵抗が3倍になると電流は1/3です。"],
  [16, "豆電球の直列つなぎ", "豆電球1個の抵抗を1としたとき、豆電球2個を直列につないだ抵抗はいくつですか。", "2", "直列では抵抗を足します。"],
  [17, "豆電球の直列つなぎ", "豆電球1個の抵抗を1としたとき、豆電球3個を直列につないだ抵抗はいくつですか。", "3", "1＋1＋1＝3です。"],
  [18, "豆電球の並列つなぎ", "豆電球1個の抵抗を1としたとき、豆電球2個を並列につないだ抵抗はいくつですか。", "1/2", "同じ抵抗2個の並列です。"],
  [19, "豆電球の並列つなぎ", "豆電球1個の抵抗を1としたとき、豆電球3個を並列につないだ抵抗はいくつですか。", "1/3", "同じ抵抗3個の並列です。"],
  [20, "豆電球の並列つなぎ", "抵抗が1/2になると、回路全体の電流は何倍になりますか。", "2倍", "抵抗が小さくなると電流は大きくなります。"],
  [21, "豆電球の直列つなぎ", "豆電球2個を直列につなぐと、1個のときに比べて電流はどうなりますか。", "1/2になる", "抵抗が2倍になるからです。"],
  [22, "豆電球の直列つなぎ", "豆電球3個を直列につなぐと、1個のときに比べて電流はどうなりますか。", "1/3になる", "抵抗が3倍になるからです。"],
  [23, "豆電球の並列つなぎ", "豆電球2個を並列につなぐと、回路全体の電流はどうなりますか。", "2倍になる", "それぞれの枝に1ずつ流れます。"],
  [24, "豆電球の並列つなぎ", "豆電球3個を並列につなぐと、回路全体の電流はどうなりますか。", "3倍になる", "電流の通り道が3つあります。"],
  [25, "豆電球の直列つなぎ", "直列つなぎでは、どの豆電球にも同じ大きさの電流が流れますか。", "流れる", "電流の通り道が1本だからです。"],
  [26, "豆電球の並列つなぎ", "並列つなぎでは、回路全体の電流は、それぞれの枝の電流の和になりますか。", "なる", "枝分かれした電流が合計されます。"],
  [27, "豆電球の直列つなぎ", "豆電球2個の直列つなぎで、1つを外すともう1つはどうなりますか。", "消える", "回路が切れるからです。"],
  [28, "豆電球の並列つなぎ", "豆電球2個の並列つなぎで、1つを外すともう1つはどうなりますか。", "ついたまま", "別の通り道があるからです。"],
  [29, "豆電球の明るさ", "豆電球を直列につなぐほど、明るさはどうなりますか。", "暗くなる", "電流が小さくなるからです。"],
  [30, "豆電球の明るさ", "豆電球を並列につないだとき、それぞれの明るさは1個のときと比べてどうなりますか。", "ほぼ同じ", "それぞれに1個のときと同じ電流が流れます。"],
  [31, "直列と並列が混ざった回路", "豆電球Aが直列、BとCが並列の回路があります。BとCの並列部分の抵抗はいくつですか。豆電球1個の抵抗を1とします。", "1/2", "同じ豆電球2個の並列です。"],
  [32, "直列と並列が混ざった回路", "Aが直列、BとCが並列の回路で、全体の抵抗はいくつですか。", "3/2", "1＋1/2＝3/2です。"],
  [33, "直列と並列が混ざった回路", "Aが直列、BとCが並列の回路で、全体の電流はいくつですか。", "2/3", "1÷3/2＝2/3です。"],
  [34, "直列と並列が混ざった回路", "Aが直列、BとCが並列の回路で、Aに流れる電流はいくつですか。", "2/3", "Aは全体の電流がそのまま流れます。"],
  [35, "直列と並列が混ざった回路", "Aが直列、BとCが並列の回路で、Bに流れる電流はいくつですか。", "1/3", "2/3がBとCに半分ずつ分かれます。"],
  [36, "直列と並列が混ざった回路", "Aが直列、BとCが並列の回路で、Cに流れる電流はいくつですか。", "1/3", "BとCは同じ種類なので同じ電流です。"],
  [37, "直列と並列が混ざった回路", "Aと、B・C直列のまとまりが並列の回路で、Aに流れる電流を1とすると、Bに流れる電流はいくつですか。", "1/2", "BとCの枝は抵抗が2です。"],
  [38, "直列と並列が混ざった回路", "Aと、B・C直列のまとまりが並列の回路で、Cに流れる電流はいくつですか。", "1/2", "BとCは直列なので同じ電流です。"],
  [39, "直列と並列が混ざった回路", "Aと、B・C直列のまとまりが並列の回路で、回路全体の電流はいくつですか。", "3/2", "1＋1/2＝3/2です。"],
  [40, "直列と並列が混ざった回路", "Aと、B・C直列のまとまりが並列の回路で、全体の抵抗はいくつですか。", "2/3", "1÷3/2＝2/3です。"],
  [41, "電池の直列つなぎ", "電池2個を直列につなぐと、豆電球に流れる電流は何倍になりますか。", "2倍", "電圧が2倍になるからです。"],
  [42, "電池の直列つなぎ", "電池3個を直列につなぐと、豆電球に流れる電流は何倍になりますか。", "3倍", "電圧が3倍になるからです。"],
  [43, "電池の並列つなぎ", "電池2個を並列につなぐと、豆電球に流れる電流は2倍になりますか。", "ならない", "電圧は変わりません。"],
  [44, "電池の並列つなぎ", "電池を並列につなぐと、電池は長持ちしますか。", "長持ちする", "1個あたりの負担が小さくなるからです。"],
  [45, "電池の直列つなぎ", "豆電球を明るくしたいとき、電池は直列と並列のどちらにつなぎますか。", "直列", "電圧が大きくなります。"],
  [46, "電池の並列つなぎ", "電池を長持ちさせたいとき、電池は直列と並列のどちらにつなぎますか。", "並列", "電流が分かれて流れます。"],
  [47, "電池の直列つなぎ", "電池を直列につなぐと、電池の減り方はどうなりますか。", "大きくなる", "流れる電流が大きくなるからです。"],
  [48, "電池の並列つなぎ", "電池を並列につなぐと、豆電球の明るさは1個のときと比べてどうなりますか。", "ほぼ同じ", "電圧が変わらないからです。"],
  [49, "豆電球の明るさ", "豆電球に流れる電流が大きいほど、豆電球はどうなりますか。", "明るくなる", "電流が大きいほど明るく光ります。"],
  [50, "豆電球の明るさ", "豆電球に流れる電流が小さいほど、豆電球はどうなりますか。", "暗くなる", "電流が小さいからです。"],
  [51, "豆電球の明るさ", "電池1個で豆電球1個をつないだときの電流を1とします。電池2個直列なら電流はいくつですか。", "2", "電池の電圧が2倍です。"],
  [52, "豆電球の明るさ", "電池3個直列なら電流はいくつですか。", "3", "電池の電圧が3倍です。"],
  [53, "豆電球の明るさ", "電池1個、豆電球2個直列なら、それぞれの豆電球に流れる電流はいくつですか。", "1/2", "抵抗が2倍になります。"],
  [54, "豆電球の明るさ", "電池1個、豆電球2個並列なら、それぞれの豆電球に流れる電流はいくつですか。", "1", "それぞれが1個のときと同じです。"],
  [55, "豆電球の明るさ", "電池1個、豆電球2個並列なら、回路全体の電流はいくつですか。", "2", "1＋1＝2です。"],
  [56, "スイッチのある回路", "スイッチを切ると、電流は流れますか。", "流れない", "回路が切れるからです。"],
  [57, "スイッチのある回路", "スイッチを入れても、電流の道が電池まで戻れなければ豆電球は光りますか。", "光らない", "閉じた回路になっていないからです。"],
  [58, "スイッチのある回路", "豆電球を通らない導線だけの道ができると、その豆電球は光りますか。", "光らない", "電流が豆電球を通らないからです。"],
  [59, "スイッチのある回路", "豆電球を通る道が2本あるとき、同じ豆電球なら電流はどう分かれますか。", "等しく分かれる", "同じ抵抗なら同じ大きさに分かれます。"],
  [60, "スイッチのある回路", "スイッチ問題でまず確認することは、電流がどこからどこへ戻るかですか。", "電池の＋極から－極へ戻る道", "電流の通り道をたどります。"]
];

const EXTRA_QUESTIONS = [
  { id: 61, unit: "図を見て考える問題", diagram: "series", q: "図のように豆電球2個を直列につなぐと、1個のときより明るさはどうなりますか。", a: "暗くなる", ex: "直列では抵抗が増え、電流が小さくなるので暗くなります。", choices: ["明るくなる", "暗くなる", "変わらない", "片方だけ光る"] },
  { id: 62, unit: "図を見て考える問題", diagram: "parallel", q: "図のように豆電球2個を並列につなぐと、回路全体の電流は1個のときの何倍ですか。", a: "2倍", ex: "同じ豆電球が2つの枝に分かれるので、回路全体では1＋1＝2倍です。", choices: ["1/2倍", "1倍", "2倍", "3倍"] },
  { id: 63, unit: "図を見て考える問題", diagram: "batterySeries", q: "図のように電池2個を直列につなぐと、豆電球はどうなりますか。", a: "明るくなる", ex: "電池を直列につなぐと電流が大きくなり、豆電球は明るくなります。", choices: ["明るくなる", "暗くなる", "消える", "変わらない"] },
  { id: 64, unit: "図を見て考える問題", diagram: "batteryParallel", q: "図のように電池2個を並列につなぐと、豆電球に流れる電流は2倍になりますか。", a: "ならない", ex: "電池の並列では電流は大きくなりませんが、電池は長持ちします。", choices: ["なる", "ならない", "3倍になる", "流れない"] },
  { id: 65, unit: "図を見て考える問題", diagram: "switchOpen", q: "図のスイッチが切れているとき、豆電球は光りますか。", a: "光らない", ex: "回路が切れているので、電流が電池まで戻れません。", choices: ["光る", "光らない", "明るくなる", "半分だけ光る"] },
  { id: 66, unit: "図を見て考える問題", diagram: "short", q: "図のように豆電球を通らない導線だけの近道があると、豆電球は光りますか。", a: "光らない", ex: "電流が豆電球を通らない道を通るので、その豆電球には電流が流れません。", choices: ["光る", "光らない", "明るくなる", "長持ちする"] },
  { id: 67, unit: "まとめテスト", q: "抵抗は、電流の何を表す言葉ですか。", a: "通りにくさ", ex: "抵抗は電流の通りにくさです。" },
  { id: 68, unit: "まとめテスト", q: "同じ電池なら、抵抗が2倍になると電流はどうなりますか。", a: "1/2になる", ex: "抵抗が大きいほど電流は小さくなります。", choices: ["2倍になる", "1/2になる", "3倍になる", "変わらない"] },
  { id: 69, unit: "まとめテスト", q: "豆電球を直列につなぐと、抵抗は増えますか、小さくなりますか。", a: "増える", ex: "直列では抵抗を足すので増えます。" },
  { id: 70, unit: "まとめテスト", q: "豆電球を並列につなぐと、全体の抵抗はどうなりますか。", a: "小さくなる", ex: "電流の通り道が増えるので、全体の抵抗は小さくなります。" },
  { id: 71, unit: "まとめテスト", q: "電池を長持ちさせたいときは、直列と並列のどちらにつなぎますか。", a: "並列", ex: "電池の並列つなぎは電流を大きくしませんが、電池は長持ちします。" },
  { id: 72, unit: "まとめテスト", q: "スイッチ問題で、電流が豆電球を通って電池まで戻れる道を何といいますか。", a: "閉じた回路", ex: "閉じた回路になっていないと電流は流れません。" }
];

const PRACTICE_QUESTIONS = [
  { id: 101, unit: "メダカのたん生", q: "背びれに切れこみがあり、しりびれが平行四辺形に近い形をしているメダカは、オスとメスのどちらですか。", a: "オス", ex: "背びれの切れこみと、平行四辺形に近いしりびれはオスの特徴です。", choices: ["オス", "メス", "どちらでもない", "卵"] },
  { id: 102, unit: "メダカのたん生", q: "メダカの卵と精子が結びつくことを何といいますか。", a: "受精", ex: "卵と精子が結びつくことを受精といいます。" },
  { id: 103, unit: "メダカのたん生", q: "ミジンコやゾウリムシのように、自分で動くことができるプランクトンを何といいますか。", a: "動物プランクトン", ex: "自分で動けるプランクトンは動物プランクトンです。" },
  { id: 104, unit: "メダカのたん生", q: "メダカの卵が水草から離れないように、卵に生えているひものようなものを何といいますか。", a: "付着毛", ex: "付着毛は、水草などにくっつくためのものです。" },
  { id: 105, unit: "メダカのたん生", q: "メダカの卵がふ化するまでの日数は、水温25℃のとき、およそ何日ですか。", a: "10日", ex: "水温25℃では、およそ10日でふ化します。" },
  { id: 106, unit: "ヒトのたん生", q: "ヒトの赤ちゃんである胎児が育つ、母親の体内の場所を何といいますか。", a: "子宮", ex: "胎児は子宮の中で育ちます。" },
  { id: 107, unit: "胎盤・へその緒・羊水", q: "ヒトの胎盤と胎児をつなぐ、養分や不要物の通り道となっている管を何といいますか。", a: "へその緒", ex: "へその緒は胎盤と胎児をつなぐ管です。" },
  { id: 108, unit: "胎盤・へその緒・羊水", q: "へその緒を通って、母親から胎児へ送られるものをすべて選びなさい。", a: "酸素と養分", ex: "酸素と養分は母親から胎児へ送られます。不要物は胎児から母親へ送られます。", choices: ["酸素と養分", "酸素と不要物", "養分と不要物", "不要物だけ"] },
  { id: 109, unit: "胎盤・へその緒・羊水", q: "胎児を包む羊水の役割として正しくないものを選びなさい。", a: "胎児に直接栄養を与える", ex: "羊水は衝撃から守り、乾燥を防ぎますが、直接栄養を与えるものではありません。", choices: ["衝撃から守る", "乾燥を防ぐ", "胎児に直接栄養を与える", "胎児を包む"] },
  { id: 110, unit: "ヒトのたん生", q: "ヒトの受精卵が母親の体内で育ち、赤ちゃんとして生まれてくるまでの期間はおよそどれくらいですか。", a: "38週間", ex: "ヒトの妊娠期間は約38週間です。", choices: ["10週間", "38週間", "50週間", "10日"] },
  { id: 111, unit: "導体・絶縁体・抵抗", q: "金属のように、電気をよく通す物質を何といいますか。", a: "導体", ex: "導体は電気をよく通すものです。" },
  { id: 112, unit: "導体・絶縁体・抵抗", q: "ガラスやゴムのように、電気をほとんど通さない物質を何といいますか。不導体ではない呼び方で答えなさい。", a: "絶縁体", ex: "絶縁体は不導体の別名です。" },
  { id: 113, unit: "導体・絶縁体・抵抗", q: "ニクロム線のように、回路の中で電流が流れにくい部分のことを何といいますか。", a: "抵抗", ex: "抵抗は電流の通りにくさです。" },
  { id: 114, unit: "演習 豆電球の直列つなぎ", q: "豆電球1個の回路に流れる電流を1とします。豆電球2個を直列につないだ回路の電流はいくつですか。", a: "1/2", ex: "直列では抵抗が2倍になるので、電流は1/2になります。" },
  { id: 115, unit: "演習 豆電球の直列つなぎ", q: "豆電球1個の回路に流れる電流を1とします。豆電球3個を直列につないだ回路の電流はいくつですか。", a: "1/3", ex: "直列では抵抗が3倍になるので、電流は1/3になります。" },
  { id: 116, unit: "演習 豆電球の並列つなぎ", q: "豆電球2個を並列につないだ回路で、回路全体の抵抗は豆電球1個のときの何倍ですか。", a: "1/2", ex: "並列では全体の抵抗が小さくなります。電流が2倍なら抵抗は1/2です。" },
  { id: 117, unit: "演習 豆電球の並列つなぎ", q: "豆電球3個を並列につないだ回路で、回路全体の抵抗は豆電球1個のときの何倍ですか。", a: "1/3", ex: "並列では電流の通り道が増え、全体の抵抗は1/3になります。" },
  { id: 118, unit: "電流と明るさ", q: "豆電球2個の直列回路アと、豆電球2個の並列回路イを比べます。豆電球1個あたりが明るいのはどちらですか。", a: "イ", ex: "並列では、それぞれの豆電球に大きな電流が流れるので明るくなります。", choices: ["ア", "イ", "同じ", "どちらも消える"] },
  { id: 119, unit: "電流と明るさ", q: "豆電球Aに流れる電流を1とします。Aと、B・Cの直列部分が並列になっている回路で、Bに流れる電流はいくつですか。", a: "1/2", ex: "BとCの直列部分は抵抗が2なので、電流は1/2です。" },
  { id: 120, unit: "電流と明るさ", q: "同じ回路で、Cに流れる電流はいくつですか。", a: "1/2", ex: "BとCは直列なので、同じ大きさの電流が流れます。" },
  { id: 121, unit: "メダカのたん生", q: "メダカのメスが産んだ卵に、オスの精子がかからないと卵は育ちますか。", a: "育たない", ex: "メダカの卵が育つには受精が必要です。" },
  { id: 122, unit: "メダカのたん生", q: "メダカの卵が水草などにくっつくためのものは何ですか。", a: "付着毛", ex: "卵には付着毛があります。" },
  { id: 123, unit: "ヒトのたん生", q: "ヒトの胎児が育つ場所は、胃・子宮・肺のどれですか。", a: "子宮", ex: "胎児は子宮で育ちます。", choices: ["胃", "子宮", "肺", "胎盤"] },
  { id: 124, unit: "胎盤・へその緒・羊水", q: "胎盤と胎児をつないでいるものは何ですか。", a: "へその緒", ex: "胎盤と胎児をつなぐ管はへその緒です。" },
  { id: 125, unit: "胎盤・へその緒・羊水", q: "胎児から母親へ送られるものは、酸素・養分・不要物のどれですか。", a: "不要物", ex: "不要物は胎児から母親へ送られます。", choices: ["酸素", "養分", "不要物", "羊水"] },
  { id: 126, unit: "胎盤・へその緒・羊水", q: "羊水は胎児を衝撃から守りますか。", a: "守る", ex: "羊水は胎児を衝撃から守り、乾燥も防ぎます。" },
  { id: 127, unit: "胎盤・へその緒・羊水", q: "羊水は胎児に直接栄養を与えますか。", a: "与えない", ex: "羊水は直接栄養を与えるものではありません。" },
  { id: 128, unit: "ヒトのたん生", q: "ヒトの赤ちゃんが生まれるまでの期間は、およそ10週間・38週間・50週間のどれですか。", a: "38週間", ex: "ヒトの妊娠期間は約38週間です。", choices: ["10週間", "38週間", "50週間", "10日"] },
  { id: 129, unit: "導体・絶縁体・抵抗", q: "電気をよく通すものを何といいますか。", a: "導体", ex: "導体は電気をよく通すものです。" },
  { id: 130, unit: "導体・絶縁体・抵抗", q: "電気をほとんど通さないものを何といいますか。", a: "絶縁体", ex: "絶縁体は電気をほとんど通さないものです。" },
  { id: 131, unit: "導体・絶縁体・抵抗", q: "抵抗が大きくなると、電流は大きくなりますか、小さくなりますか。", a: "小さくなる", ex: "抵抗は電流の通りにくさなので、抵抗が大きいほど電流は小さくなります。" },
  { id: 132, unit: "演習 豆電球の直列つなぎ", q: "豆電球2個を直列につなぐと、全体の抵抗は何倍になりますか。", a: "2倍", ex: "直列では抵抗を足すので2倍です。" },
  { id: 133, unit: "演習 豆電球の直列つなぎ", q: "豆電球3個を直列につなぐと、全体の抵抗は何倍になりますか。", a: "3倍", ex: "直列では抵抗を足すので3倍です。" },
  { id: 134, unit: "演習 豆電球の並列つなぎ", q: "豆電球2個を並列につなぐと、全体の抵抗は何倍になりますか。", a: "1/2倍", ex: "並列では全体の抵抗が小さくなり、2個なら1/2倍です。" },
  { id: 135, unit: "演習 豆電球の並列つなぎ", q: "豆電球3個を並列につなぐと、全体の抵抗は何倍になりますか。", a: "1/3倍", ex: "並列では全体の抵抗が小さくなり、3個なら1/3倍です。" },
  { id: 136, unit: "電流と明るさ", q: "豆電球2個を直列につないだとき、豆電球1個あたりの明るさは1個だけのときより明るいですか、暗いですか。", a: "暗い", ex: "直列では抵抗が増え、電流が小さくなるので暗くなります。" },
  { id: 137, unit: "電流と明るさ", q: "豆電球2個を並列につないだとき、豆電球1個あたりの明るさは直列より明るいですか、暗いですか。", a: "明るい", ex: "並列ではそれぞれの豆電球に流れる電流が大きいので、直列より明るくなります。" },
  { id: 138, unit: "電流と明るさ", q: "BとCが直列につながっているとき、BとCに流れる電流は同じですか。", a: "同じ", ex: "直列では同じ大きさの電流が流れます。" }
];

const QUESTIONS = RAW_QUESTIONS.map(([id, unit, q, a, ex]) => ({ id, unit, q, a, ex })).concat(EXTRA_QUESTIONS, PRACTICE_QUESTIONS);
const RIKA_TEXT_DATA = {
  title: "理科テキスト分：電流と抵抗",
  overview: [
    "今回の理科テキスト分では、電流と抵抗、豆電球の直列つなぎ・並列つなぎ、電池の直列つなぎ・並列つなぎ、スイッチのある回路を学習します。",
    "電流をよく通す物質を導体といい、金属はふつう導体です。",
    "電流をほとんど通さない物質を不導体または絶縁体といい、ガラスやゴムなどがあてはまります。",
    "抵抗とは、電流の通りにくさのことです。抵抗が大きいほど、電流は小さくなります。",
    "豆電球を直列につなぐと、抵抗が大きくなり、流れる電流は小さくなります。",
    "豆電球を並列につなぐと、電流の通り道が増え、回路全体の抵抗は小さくなります。",
    "電池を直列につなぐと、豆電球に流れる電流が大きくなり、豆電球は明るくなります。",
    "電池を並列につないでも、豆電球に流れる電流は大きくなりませんが、電池は長持ちします。",
    "スイッチのある回路では、電流が電池の＋極から出て、豆電球を通り、電池の－極まで戻れるかを考えます。",
    "導線だけの近道ができると、豆電球には電流が流れず、光らないことがあります。"
  ],
  cards: [
    { front: "導体とは？", back: "電流をよく通す物質。金属など。" },
    { front: "不導体・絶縁体とは？", back: "電流をほとんど通さない物質。ガラスやゴムなど。" },
    { front: "抵抗とは？", back: "電流の通りにくさ。単位はΩ。" },
    { front: "ニクロムとは？", back: "ニッケルとクロムの合金。電熱線の材料に使われる。" },
    { front: "抵抗が大きくなると、電流はどうなる？", back: "小さくなる。" },
    { front: "抵抗が2倍になると、電流は？", back: "1/2になる。" },
    { front: "抵抗が3倍になると、電流は？", back: "1/3になる。" },
    { front: "豆電球2個を直列につなぐと、電流は？", back: "豆電球1個のときの1/2になる。" },
    { front: "豆電球3個を直列につなぐと、電流は？", back: "豆電球1個のときの1/3になる。" },
    { front: "直列つなぎでは、どの豆電球にもどんな電流が流れる？", back: "同じ大きさの電流が流れる。" },
    { front: "豆電球2個を並列につなぐと、回路全体の電流は？", back: "豆電球1個のときの2倍になる。" },
    { front: "豆電球3個を並列につなぐと、回路全体の電流は？", back: "豆電球1個のときの3倍になる。" },
    { front: "豆電球2個を並列につないだとき、全体の抵抗は？", back: "豆電球1個のときの1/2になる。" },
    { front: "豆電球3個を並列につないだとき、全体の抵抗は？", back: "豆電球1個のときの1/3になる。" },
    { front: "豆電球は、流れる電流が大きいほどどうなる？", back: "明るくなる。" },
    { front: "電池を直列につなぐと、豆電球の明るさは？", back: "明るくなる。" },
    { front: "電池を並列につなぐと、豆電球の明るさは？", back: "電池1個のときとほぼ同じ。" },
    { front: "電池を長持ちさせるつなぎ方は？", back: "並列つなぎ。" },
    { front: "豆電球を直列につないで1つ外すと？", back: "回路が切れるので、ほかの豆電球も消える。" },
    { front: "豆電球を並列につないで1つ外すと？", back: "別の通り道があるので、ほかの豆電球はついたまま。" },
    { front: "スイッチ問題で見ることは？", back: "電流が電池の＋極から出て、豆電球を通り、－極まで戻れるか。" },
    { front: "導線だけの近道があると？", back: "電流が豆電球を通らず、豆電球が光らないことがある。" }
  ],
  quizzes: [
    { type: "choice", question: "電流をよく通す物質を何といいますか。", choices: ["導体", "不導体", "絶縁体", "抵抗"], answer: "導体", explanation: "金属のように電流をよく通す物質を導体といいます。" },
    { type: "choice", question: "電流をほとんど通さない物質を何といいますか。", choices: ["導体", "不導体", "電流", "電池"], answer: "不導体", explanation: "電流をほとんど通さない物質を不導体といいます。絶縁体ともいいます。" },
    { type: "choice", question: "不導体の別名は何ですか。", choices: ["絶縁体", "導体", "合金", "電熱線"], answer: "絶縁体", explanation: "不導体は、絶縁体とも呼ばれます。" },
    { type: "choice", question: "ガラスやゴムは、導体と不導体のどちらですか。", choices: ["導体", "不導体"], answer: "不導体", explanation: "ガラスやゴムは、電流をほとんど通さない不導体です。" },
    { type: "choice", question: "金属は、電流を通しやすいですか、通しにくいですか。", choices: ["通しやすい", "通しにくい"], answer: "通しやすい", explanation: "金属はふつう電流をよく通す導体です。" },
    { type: "choice", question: "ニッケルとクロムの合金で、電熱線に使われるものは何ですか。", choices: ["ニクロム", "アルミニウム", "銅", "ガラス"], answer: "ニクロム", explanation: "ニクロムは、ニッケルとクロムの合金で、電熱線に使われます。" },
    { type: "choice", question: "電流の通りにくさを何といいますか。", choices: ["抵抗", "電圧", "導体", "回路"], answer: "抵抗", explanation: "抵抗は、電流の通りにくさを表します。" },
    { type: "choice", question: "抵抗の単位は何ですか。", choices: ["Ω", "cm", "g", "％"], answer: "Ω", explanation: "抵抗の単位はΩで、オームと読みます。" },
    { type: "choice", question: "抵抗が大きくなると、電流はどうなりますか。", choices: ["大きくなる", "小さくなる", "変わらない", "必ず0になる"], answer: "小さくなる", explanation: "抵抗が大きいほど、電流は流れにくくなります。" },
    { type: "choice", question: "抵抗が2倍になると、同じ電池を使ったとき、電流は何倍になりますか。", choices: ["2倍", "1/2倍", "3倍", "変わらない"], answer: "1/2倍", explanation: "同じ電池なら、抵抗が2倍になると電流は1/2になります。" },
    { type: "choice", question: "抵抗が3倍になると、同じ電池を使ったとき、電流は何倍になりますか。", choices: ["3倍", "1/3倍", "1/2倍", "変わらない"], answer: "1/3倍", explanation: "同じ電池なら、抵抗が3倍になると電流は1/3になります。" },
    { type: "choice", question: "豆電球1個の抵抗を1としたとき、豆電球2個を直列につないだ抵抗はいくつですか。", choices: ["1/2", "1", "2", "3"], answer: "2", explanation: "直列つなぎでは抵抗を足すので、1＋1＝2です。" },
    { type: "choice", question: "豆電球1個の抵抗を1としたとき、豆電球3個を直列につないだ抵抗はいくつですか。", choices: ["1/3", "1", "2", "3"], answer: "3", explanation: "直列つなぎでは抵抗を足すので、1＋1＋1＝3です。" },
    { type: "choice", question: "豆電球2個を直列につなぐと、豆電球1個のときに比べて電流はどうなりますか。", choices: ["2倍になる", "1/2になる", "変わらない", "3倍になる"], answer: "1/2になる", explanation: "抵抗が2倍になるので、電流は1/2になります。" },
    { type: "choice", question: "豆電球3個を直列につなぐと、豆電球1個のときに比べて電流はどうなりますか。", choices: ["3倍になる", "1/3になる", "1/2になる", "変わらない"], answer: "1/3になる", explanation: "抵抗が3倍になるので、電流は1/3になります。" },
    { type: "choice", question: "直列つなぎでは、どの豆電球にも同じ大きさの電流が流れますか。", choices: ["流れる", "流れない"], answer: "流れる", explanation: "直列つなぎでは、電流の通り道が1本なので、どの豆電球にも同じ大きさの電流が流れます。" },
    { type: "choice", question: "豆電球2個の直列つなぎで、1つを外すともう1つはどうなりますか。", choices: ["ついたまま", "消える", "より明るくなる", "必ずこわれる"], answer: "消える", explanation: "直列つなぎでは、1つ外すと回路が切れるので、もう1つも消えます。" },
    { type: "choice", question: "豆電球を直列につなぐほど、豆電球の明るさはどうなりますか。", choices: ["明るくなる", "暗くなる", "変わらない", "必ず同じになる"], answer: "暗くなる", explanation: "直列につなぐほど抵抗が大きくなり、電流が小さくなるため暗くなります。" },
    { type: "choice", question: "豆電球1個の抵抗を1としたとき、豆電球2個を並列につないだ全体の抵抗はいくつですか。", choices: ["1/2", "1", "2", "3"], answer: "1/2", explanation: "同じ豆電球2個の並列では、全体の抵抗は1/2になります。" },
    { type: "choice", question: "豆電球1個の抵抗を1としたとき、豆電球3個を並列につないだ全体の抵抗はいくつですか。", choices: ["1/3", "1", "2", "3"], answer: "1/3", explanation: "同じ豆電球3個の並列では、全体の抵抗は1/3になります。" },
    { type: "choice", question: "豆電球2個を並列につなぐと、回路全体の電流は豆電球1個のときの何倍になりますか。", choices: ["1/2倍", "1倍", "2倍", "3倍"], answer: "2倍", explanation: "電流の通り道が2つになるので、回路全体の電流は2倍になります。" },
    { type: "choice", question: "豆電球3個を並列につなぐと、回路全体の電流は豆電球1個のときの何倍になりますか。", choices: ["1/3倍", "1倍", "2倍", "3倍"], answer: "3倍", explanation: "電流の通り道が3つになるので、回路全体の電流は3倍になります。" },
    { type: "choice", question: "並列つなぎでは、回路全体の電流は、それぞれの枝を流れる電流の何になりますか。", choices: ["差", "和", "積", "半分"], answer: "和", explanation: "並列つなぎでは、枝分かれした電流の合計が回路全体の電流になります。" },
    { type: "choice", question: "豆電球2個の並列つなぎで、1つを外すともう1つはどうなりますか。", choices: ["消える", "ついたまま", "必ずこわれる", "暗くなる"], answer: "ついたまま", explanation: "並列つなぎでは別の通り道があるので、もう1つはついたままです。" },
    { type: "choice", question: "豆電球2個を並列につないだとき、それぞれの明るさは豆電球1個だけのときと比べてどうなりますか。", choices: ["ほぼ同じ", "必ず暗くなる", "必ず消える", "半分になる"], answer: "ほぼ同じ", explanation: "同じ種類の豆電球なら、それぞれに豆電球1個のときと同じ大きさの電流が流れます。" },
    { type: "choice", question: "豆電球Aが直列、BとCが並列の回路があります。豆電球1個の抵抗を1とすると、BとCの並列部分の抵抗はいくつですか。", choices: ["1/2", "1", "2", "3"], answer: "1/2", explanation: "同じ豆電球2個の並列なので、BとCの並列部分の抵抗は1/2です。" },
    { type: "choice", question: "豆電球Aが直列、BとCが並列の回路で、全体の抵抗はいくつですか。豆電球1個の抵抗を1とします。", choices: ["1/2", "1", "3/2", "2"], answer: "3/2", explanation: "Aの抵抗1と、B・Cの並列部分1/2を足して、1＋1/2＝3/2です。" },
    { type: "choice", question: "豆電球Aが直列、BとCが並列の回路で、全体の電流はいくつですか。豆電球1個のときの電流を1とします。", choices: ["1/3", "1/2", "2/3", "3/2"], answer: "2/3", explanation: "全体の抵抗が3/2なので、電流は1÷3/2＝2/3です。" },
    { type: "choice", question: "豆電球Aが直列、BとCが並列の回路で、Aに流れる電流はいくつですか。", choices: ["1/3", "2/3", "1", "3/2"], answer: "2/3", explanation: "Aは回路全体の通り道にあるので、全体の電流2/3が流れます。" },
    { type: "choice", question: "豆電球Aが直列、BとCが並列の回路で、Bに流れる電流はいくつですか。", choices: ["1/3", "2/3", "1", "3/2"], answer: "1/3", explanation: "Aを通った2/3の電流がBとCに等しく分かれるので、Bは1/3です。" },
    { type: "choice", question: "Aと、B・C直列のまとまりが並列になっている回路で、Aに流れる電流を1とすると、Bに流れる電流はいくつですか。", choices: ["1/2", "1", "2", "3/2"], answer: "1/2", explanation: "BとCの枝は抵抗が2なので、Aの枝の半分の電流が流れます。" },
    { type: "choice", question: "Aと、B・C直列のまとまりが並列になっている回路で、Cに流れる電流はいくつですか。", choices: ["1/2", "1", "2", "3/2"], answer: "1/2", explanation: "BとCは直列なので、同じ大きさの電流が流れます。" },
    { type: "choice", question: "Aと、B・C直列のまとまりが並列になっている回路で、回路全体の電流はいくつですか。", choices: ["1/2", "1", "3/2", "2"], answer: "3/2", explanation: "Aの枝に1、B・Cの枝に1/2流れるので、合計は3/2です。" },
    { type: "choice", question: "電池2個を直列につなぐと、豆電球に流れる電流は何倍になりますか。", choices: ["1/2倍", "1倍", "2倍", "3倍"], answer: "2倍", explanation: "電池を直列につなぐと電圧が大きくなり、電流も大きくなります。" },
    { type: "choice", question: "電池3個を直列につなぐと、豆電球に流れる電流は何倍になりますか。", choices: ["1倍", "2倍", "3倍", "1/3倍"], answer: "3倍", explanation: "電池を3個直列につなぐと、豆電球に流れる電流は大きくなります。" },
    { type: "choice", question: "電池2個を並列につなぐと、豆電球に流れる電流は2倍になりますか。", choices: ["なる", "ならない"], answer: "ならない", explanation: "電池を並列につないでも電圧は変わらないので、豆電球に流れる電流は大きくなりません。" },
    { type: "choice", question: "電池を並列につなぐと、電池は長持ちしますか。", choices: ["長持ちする", "長持ちしない"], answer: "長持ちする", explanation: "電池1個あたりの負担が小さくなるため、長持ちします。" },
    { type: "choice", question: "豆電球を明るくしたいとき、電池は直列と並列のどちらにつなぎますか。", choices: ["直列", "並列"], answer: "直列", explanation: "電池を直列につなぐと電流が大きくなり、豆電球が明るくなります。" },
    { type: "choice", question: "電池を長持ちさせたいとき、電池は直列と並列のどちらにつなぎますか。", choices: ["直列", "並列"], answer: "並列", explanation: "電池を並列につなぐと、1個あたりの負担が小さくなります。" },
    { type: "choice", question: "豆電球に流れる電流が大きいほど、豆電球はどうなりますか。", choices: ["明るくなる", "暗くなる", "必ず消える", "変わらない"], answer: "明るくなる", explanation: "豆電球は、流れる電流が大きいほど明るく光ります。" },
    { type: "choice", question: "スイッチを切ると、電流は流れますか。", choices: ["流れる", "流れない"], answer: "流れない", explanation: "スイッチを切ると回路が切れるので、電流は流れません。" },
    { type: "choice", question: "スイッチを入れても、電流の道が電池まで戻れなければ、豆電球は光りますか。", choices: ["光る", "光らない"], answer: "光らない", explanation: "電流が電池の＋極から出て－極まで戻る道がないと、豆電球は光りません。" },
    { type: "choice", question: "豆電球を通らない導線だけの近道ができると、その豆電球は光りますか。", choices: ["光る", "光らない"], answer: "光らない", explanation: "電流が豆電球を通らないため、その豆電球は光りません。" }
  ]
};

const RIKA_EXERCISE_DATA = {
  title: "理科演習分：生命のたん生・電流と抵抗",
  overview: [
    "理科演習分では、生命のたん生と電流と抵抗を復習します。",
    "生命のたん生では、メダカのオス・メスの見分け、受精、付着毛、ふ化までの日数を確認します。",
    "メダカのオスは、背びれに切れこみがあり、しりびれが平行四辺形に近い形をしています。",
    "受精とは、卵と精子が結びつくことです。メダカの卵には、水草などにくっつくための付着毛があります。",
    "水温25℃では、メダカの卵はおよそ10日でふ化します。",
    "ヒトのたん生では、胎児が育つ場所である子宮、胎盤、へその緒、羊水の役割を確認します。",
    "へその緒は、胎盤と胎児をつなぐ管です。母親から胎児へは酸素と養分が送られ、胎児から母親へは不要物などが送られます。",
    "羊水は、胎児を衝撃から守り、乾燥を防ぎます。ただし、胎児に直接栄養を与えるものではありません。",
    "電流と抵抗では、導体・絶縁体・抵抗、豆電球の直列つなぎ・並列つなぎ、明るさの違いを確認します。",
    "豆電球を直列につなぐと抵抗が増え、電流は小さくなります。並列につなぐと通り道が増え、回路全体の抵抗は小さくなります。"
  ],
  cards: [
    { front: "メダカのオスの特徴は？", back: "背びれに切れこみがあり、しりびれが平行四辺形に近い形をしている。" },
    { front: "メダカのメスの特徴は？", back: "背びれの切れこみが目立たず、しりびれが三角形に近い。" },
    { front: "受精とは？", back: "卵と精子が結びつくこと。" },
    { front: "メダカの卵にある、ひものようなものは？", back: "付着毛。水草などにくっつくためのもの。" },
    { front: "水温25℃で、メダカの卵がふ化するまでの日数は？", back: "およそ10日。" },
    { front: "ミジンコやゾウリムシのように、自分で動けるプランクトンは？", back: "動物プランクトン。" },
    { front: "ヒトの胎児が育つ場所は？", back: "子宮。" },
    { front: "胎盤と胎児をつなぐ管は？", back: "へその緒。" },
    { front: "母親から胎児へ送られるものは？", back: "酸素と養分。" },
    { front: "胎児から母親へ送られるものは？", back: "不要物や二酸化炭素など。" },
    { front: "羊水の役割は？", back: "胎児を衝撃から守り、乾燥を防ぐ。" },
    { front: "羊水は胎児に直接栄養を与える？", back: "与えない。栄養や酸素は胎盤・へその緒を通してやりとりされる。" },
    { front: "ヒトの受精卵が育ち、赤ちゃんとして生まれるまでの期間は？", back: "およそ38週間。" },
    { front: "電気をよく通す物質は？", back: "導体。金属など。" },
    { front: "電気をほとんど通さない物質は？", back: "絶縁体。不導体ともいう。" },
    { front: "抵抗とは？", back: "電流の通りにくさ。" },
    { front: "豆電球2個を直列につなぐと、電流は？", back: "豆電球1個のときの1/2になる。" },
    { front: "豆電球3個を直列につなぐと、電流は？", back: "豆電球1個のときの1/3になる。" },
    { front: "豆電球2個を並列につなぐと、全体の抵抗は？", back: "豆電球1個のときの1/2になる。" },
    { front: "豆電球3個を並列につなぐと、全体の抵抗は？", back: "豆電球1個のときの1/3になる。" },
    { front: "豆電球2個の直列と並列で、1個あたりが明るいのは？", back: "並列。並列の方が1個あたりに流れる電流が大きい。" },
    { front: "BとCが直列につながっているとき、BとCの電流は？", back: "同じ大きさの電流が流れる。" }
  ],
  quizzes: [
    {
      type: "choice",
      question: "背びれに切れこみがあり、しりびれが平行四辺形に近い形をしているメダカは、オスとメスのどちらですか。",
      choices: ["オス", "メス"],
      answer: "オス",
      explanation: "背びれの切れこみと、平行四辺形に近いしりびれはオスの特徴です。"
    },
    {
      type: "choice",
      question: "メダカのメスが産んだ卵に、オスが出した精子がかかり、卵と精子が結びつくことを何といいますか。",
      choices: ["受精", "ふ化", "発芽", "出産"],
      answer: "受精",
      explanation: "卵と精子が結びつくことを受精といいます。"
    },
    {
      type: "choice",
      question: "ミジンコやゾウリムシのように、自分で動くことができるプランクトンを何といいますか。",
      choices: ["動物プランクトン", "植物プランクトン", "付着毛", "羊水"],
      answer: "動物プランクトン",
      explanation: "自分で動くことができるプランクトンは、動物プランクトンです。"
    },
    {
      type: "choice",
      question: "メダカの卵が水草から離れないように、卵に生えているひものようなものを何といいますか。",
      choices: ["付着毛", "へその緒", "胎盤", "羊水"],
      answer: "付着毛",
      explanation: "付着毛は、メダカの卵が水草などにくっつくためのものです。"
    },
    {
      type: "choice",
      question: "メダカの卵がふ化するまでの日数は、水温25℃のとき、およそ何日ですか。",
      choices: ["3日", "10日", "38日", "50日"],
      answer: "10日",
      explanation: "水温25℃では、メダカの卵はおよそ10日でふ化します。"
    },
    {
      type: "choice",
      question: "ヒトの赤ちゃんである胎児が育つ、母親の体内の場所を何といいますか。",
      choices: ["子宮", "胎盤", "へその緒", "羊水"],
      answer: "子宮",
      explanation: "胎児は、母親の子宮の中で育ちます。"
    },
    {
      type: "choice",
      question: "ヒトの胎盤と胎児をつなぐ、養分や不要物の通り道となっている管を何といいますか。",
      choices: ["へその緒", "羊水", "子宮", "付着毛"],
      answer: "へその緒",
      explanation: "へその緒は、胎盤と胎児をつなぐ管です。"
    },
    {
      type: "choice",
      question: "へその緒を通って、母親から胎児へ送られるものをすべて選ぶと、どれですか。",
      choices: ["酸素と養分", "不要物だけ", "二酸化炭素だけ", "酸素と不要物"],
      answer: "酸素と養分",
      explanation: "酸素と養分は、母親から胎児へ送られます。不要物は胎児から母親へ送られます。"
    },
    {
      type: "choice",
      question: "胎児を包む羊水の役割として正しくないものはどれですか。",
      choices: ["衝撃から守る", "乾燥を防ぐ", "胎児に直接栄養を与える"],
      answer: "胎児に直接栄養を与える",
      explanation: "羊水は胎児を守りますが、直接栄養を与えるものではありません。"
    },
    {
      type: "choice",
      question: "ヒトの受精卵が母親の体内で育ち、赤ちゃんとして生まれてくるまでの期間はおよそどれくらいですか。",
      choices: ["約10週間", "約38週間", "約50週間", "約100週間"],
      answer: "約38週間",
      explanation: "ヒトの妊娠期間は、およそ38週間です。"
    },
    {
      type: "choice",
      question: "金属のように、電気をよく通す物質を何といいますか。",
      choices: ["導体", "絶縁体", "不導体", "抵抗"],
      answer: "導体",
      explanation: "金属のように電気をよく通す物質を導体といいます。"
    },
    {
      type: "choice",
      question: "ガラスやゴムのように、電気をほとんど通さない物質を何といいますか。不導体ではない呼び方で答えなさい。",
      choices: ["絶縁体", "導体", "抵抗", "電流"],
      answer: "絶縁体",
      explanation: "電気をほとんど通さない物質を不導体といい、絶縁体ともいいます。"
    },
    {
      type: "choice",
      question: "ニクロム線のように、回路の中で電流が流れにくい部分のことを何といいますか。",
      choices: ["抵抗", "導体", "電池", "付着毛"],
      answer: "抵抗",
      explanation: "抵抗は、電流の通りにくさを表します。"
    },
    {
      type: "choice",
      question: "豆電球1個の回路に流れる電流を1とします。豆電球2個を直列につないだ回路の電流はいくつですか。",
      choices: ["1/2", "1", "2", "3"],
      answer: "1/2",
      explanation: "豆電球2個を直列につなぐと、抵抗が2倍になるので、電流は1/2になります。"
    },
    {
      type: "choice",
      question: "豆電球1個の回路に流れる電流を1とします。豆電球3個を直列につないだ回路の電流はいくつですか。",
      choices: ["1/3", "1/2", "1", "3"],
      answer: "1/3",
      explanation: "豆電球3個を直列につなぐと、抵抗が3倍になるので、電流は1/3になります。"
    },
    {
      type: "choice",
      question: "豆電球2個を並列につないだ回路では、乾電池から流れる電流が豆電球1個のときの2倍になります。このとき、回路全体の抵抗は豆電球1個のときの何倍ですか。",
      choices: ["1/2", "1", "2", "3"],
      answer: "1/2",
      explanation: "電流が2倍になると、同じ電池では全体の抵抗は1/2になります。"
    },
    {
      type: "choice",
      question: "豆電球3個を並列につないだ回路では、乾電池から流れる電流が豆電球1個のときの3倍になります。このとき、回路全体の抵抗は豆電球1個のときの何倍ですか。",
      choices: ["1/3", "1/2", "1", "3"],
      answer: "1/3",
      explanation: "電流が3倍になると、同じ電池では全体の抵抗は1/3になります。"
    },
    {
      type: "choice",
      question: "豆電球2個の直列回路と、豆電球2個の並列回路を比べます。豆電球1個あたりが明るいのはどちらですか。",
      choices: ["直列回路", "並列回路", "どちらも同じ"],
      answer: "並列回路",
      explanation: "並列回路では、それぞれの豆電球に1個のときと同じくらいの電流が流れるため、直列より明るくなります。"
    },
    {
      type: "choice",
      question: "豆電球Aに流れる電流を1とします。Aと、B・Cの直列部分が並列になっている回路で、Bに流れる電流はいくつですか。",
      choices: ["1/2", "1", "2", "3"],
      answer: "1/2",
      explanation: "BとCの直列部分は抵抗が2なので、そこに流れる電流は1/2です。"
    },
    {
      type: "choice",
      question: "Aと、B・Cの直列部分が並列になっている回路で、Cに流れる電流はいくつですか。",
      choices: ["1/2", "1", "2", "3"],
      answer: "1/2",
      explanation: "BとCは直列なので、同じ大きさの電流が流れます。"
    },
    {
      type: "choice",
      question: "メダカのメスが産んだ卵に、オスの精子がかからないと卵は育ちますか。",
      choices: ["育つ", "育たない"],
      answer: "育たない",
      explanation: "卵が育つには、卵と精子が結びつく受精が必要です。"
    },
    {
      type: "choice",
      question: "胎児から母親へ送られるものはどれですか。",
      choices: ["不要物", "酸素", "養分", "水草"],
      answer: "不要物",
      explanation: "胎児から母親へは、不要物や二酸化炭素などが送られます。"
    },
    {
      type: "choice",
      question: "抵抗が大きくなると、電流は大きくなりますか、小さくなりますか。",
      choices: ["大きくなる", "小さくなる"],
      answer: "小さくなる",
      explanation: "抵抗は電流の通りにくさなので、抵抗が大きくなると電流は小さくなります。"
    },
    {
      type: "choice",
      question: "豆電球2個を直列につなぐと、全体の抵抗は豆電球1個のときの何倍になりますか。",
      choices: ["1/2倍", "1倍", "2倍", "3倍"],
      answer: "2倍",
      explanation: "直列つなぎでは抵抗が足されるので、豆電球2個なら抵抗は2倍です。"
    },
    {
      type: "choice",
      question: "豆電球3個を直列につなぐと、全体の抵抗は豆電球1個のときの何倍になりますか。",
      choices: ["1/3倍", "1倍", "2倍", "3倍"],
      answer: "3倍",
      explanation: "直列つなぎでは抵抗が足されるので、豆電球3個なら抵抗は3倍です。"
    },
    {
      type: "choice",
      question: "豆電球2個を並列につなぐと、全体の抵抗は豆電球1個のときの何倍になりますか。",
      choices: ["1/2倍", "1倍", "2倍", "3倍"],
      answer: "1/2倍",
      explanation: "同じ豆電球2個を並列につなぐと、通り道が2つになるので全体の抵抗は1/2になります。"
    },
    {
      type: "choice",
      question: "豆電球3個を並列につなぐと、全体の抵抗は豆電球1個のときの何倍になりますか。",
      choices: ["1/3倍", "1倍", "2倍", "3倍"],
      answer: "1/3倍",
      explanation: "同じ豆電球3個を並列につなぐと、全体の抵抗は1/3になります。"
    },
    {
      type: "choice",
      question: "BとCが直列につながっているとき、BとCに流れる電流は同じですか。",
      choices: ["同じ", "ちがう"],
      answer: "同じ",
      explanation: "直列につながっている部分では、同じ大きさの電流が流れます。"
    }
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
    q: quiz.question,
    a: quiz.answer,
    ex: quiz.explanation || "",
    choices: quiz.choices
  }));
}

const LEGACY_STUDY_PREP = {
  text: {
    points: [
      { title: "電流は閉じた回路で流れる", body: "電池から出た電流が、導線や豆電球を通って電池へ戻れる道を確認します。" },
      { title: "導体・絶縁体・抵抗を区別する", body: "電気を通すもの、通しにくいもの、電流の通りにくさを表す言葉を整理します。" },
      { title: "直列と並列で明るさが変わる", body: "直列は電流が小さくなり、並列はそれぞれに電流が流れることを押さえます。" },
      { title: "たん生は用語のつながりで覚える", body: "メダカ、ヒト、胎盤、へその緒、羊水などを役割とセットで確認します。" }
    ],
    flashcards: [
      { front: "導体", back: "金属のように、電気をよく通すものです。" },
      { front: "絶縁体", back: "ガラスやゴムのように、電気をほとんど通さないものです。" },
      { front: "抵抗", back: "電流の通りにくさを表す言葉です。" },
      { front: "直列つなぎ", back: "電流の通り道が1本で、抵抗は増えます。" },
      { front: "並列つなぎ", back: "電流の通り道が分かれ、全体の抵抗は小さくなります。" },
      { front: "受精", back: "卵と精子が結びつくことです。" }
    ]
  },
  exercise: {
    points: [
      { title: "図では電流の道をたどる", body: "豆電球を通って電池へ戻れる道があるかを最初に確認します。" },
      { title: "スイッチが切れていると流れない", body: "回路が開いていると、電流は流れず豆電球は光りません。" },
      { title: "近道の導線に注意する", body: "豆電球を通らない道があると、その豆電球に電流が流れないことがあります。" },
      { title: "演習は理由まで言えるようにする", body: "明るくなる・暗くなるだけでなく、電流や抵抗の変化を説明します。" }
    ],
    flashcards: [
      { front: "豆電球2個を直列", back: "抵抗が増えるので、1個のときより暗くなります。" },
      { front: "豆電球2個を並列", back: "それぞれに電流が流れ、全体の電流は大きくなります。" },
      { front: "電池を直列", back: "電流が大きくなり、豆電球は明るくなります。" },
      { front: "電池を並列", back: "明るさは大きく変わりませんが、電池は長持ちします。" },
      { front: "閉じた回路", back: "電流が電池まで戻れる、切れていない回路です。" }
    ]
  }
};

const STUDY_PREP = buildStudyPrep(RIKA_TEXT_DATA, RIKA_EXERCISE_DATA);
UNITS.unshift(RIKA_TEXT_DATA.title, RIKA_EXERCISE_DATA.title);
QUESTIONS.push(
  ...buildDataQuestions(RIKA_TEXT_DATA, 5000),
  ...buildDataQuestions(RIKA_EXERCISE_DATA, 6000)
);

const STORAGE_KEY = "rika-5-1-history";
const state = { unit: "", list: [], index: 0, score: 0, wrong: [], selected: "" };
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
const diagramArea = document.querySelector("#diagramArea");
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
  return String(text).replace(/\s/g, "").replace(/Ω/g, "オーム").replace(/[。、．.]/g, "").trim();
}

function typeOf(item) {
  if (item.choices) return "choice";
  if (item.id % 3 === 0) return "fill";
  if (item.id % 3 === 1) return "choice";
  return "short";
}

function choicesFor(item) {
  if (item.choices) return shuffle(item.choices);
  const pool = QUESTIONS.filter((q) => q.unit === item.unit && q.a !== item.a).map((q) => q.a);
  const fallback = QUESTIONS.filter((q) => q.a !== item.a).map((q) => q.a);
  return shuffle([item.a, ...shuffle(pool.length >= 3 ? pool : fallback).slice(0, 3)]);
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
    : "まだ学習履歴はありません。単元を選んで始めましょう。";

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
  const item = state.list[state.index];
  const type = typeOf(item);
  const typeNames = { choice: "選択式", fill: "穴埋め式", short: "一問一答" };
  quizProgress.textContent = `${state.index + 1}/${state.list.length}`;
  quizUnit.textContent = `${item.unit} / ${typeNames[type]}`;
  quizQuestion.textContent = type === "fill" ? item.q.replace("何", "____") : item.q;
  diagramArea.innerHTML = item.diagram ? circuitSvg(item.diagram) : "";
  feedback.style.display = "none";
  feedback.textContent = "";
  checkAnswer.classList.remove("hidden");
  nextQuestion.classList.add("hidden");

  if (type === "choice") {
    answerArea.innerHTML = choicesFor(item).map((choice) => (
      `<button class="choice" type="button" data-answer="${choice}">${choice}</button>`
    )).join("");
    answerArea.querySelectorAll(".choice").forEach((button) => {
      button.addEventListener("click", () => {
        answerArea.querySelectorAll(".choice").forEach((entry) => entry.classList.remove("selected"));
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
  const item = state.list[state.index];
  const type = typeOf(item);
  const input = answerArea.querySelector("#typedAnswer");
  const answer = type === "choice" ? state.selected : input.value;
  if (!answer) {
    feedback.style.display = "block";
    feedback.textContent = "答えを選ぶか、入力してから答え合わせをしてください。";
    return;
  }

  const correct = normalize(answer) === normalize(item.a);
  if (correct) state.score += 1;
  if (!correct) state.wrong.push(item);

  if (type === "choice") {
    answerArea.querySelectorAll(".choice").forEach((button) => {
      button.disabled = true;
      if (normalize(button.dataset.answer) === normalize(item.a)) button.classList.add("correct");
      if (button.dataset.answer === answer && !correct) button.classList.add("incorrect");
    });
  } else {
    input.disabled = true;
    input.classList.add(correct ? "correct-input" : "incorrect-input");
  }

  feedback.style.display = "block";
  feedback.textContent = `${correct ? "正解です。" : `答えは「${item.a}」です。`} ${item.ex}`;
  checkAnswer.classList.add("hidden");
  nextQuestion.classList.remove("hidden");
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
  saveHistory({ unit: state.unit, score: state.score, total: state.list.length, wrongIds, date: new Date().toISOString() });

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

function circuitSvg(type) {
  const bulb = (x, y, label) => `<g><circle cx="${x}" cy="${y}" r="18" class="bulb"/><path d="M${x - 9} ${y + 8} L${x + 9} ${y - 8} M${x - 9} ${y - 8} L${x + 9} ${y + 8}" class="wire"/><text x="${x}" y="${y + 34}" text-anchor="middle">${label}</text></g>`;
  const battery = (x, y) => `<g><line x1="${x}" y1="${y - 18}" x2="${x}" y2="${y + 18}" class="wire thick"/><line x1="${x + 12}" y1="${y - 10}" x2="${x + 12}" y2="${y + 10}" class="wire"/><text x="${x + 6}" y="${y + 38}" text-anchor="middle">電池</text></g>`;
  const svgs = {
    series: `<svg class="circuit-svg" viewBox="0 0 320 150" role="img" aria-label="豆電球2個の直列回路"><path d="M40 75 H95 M135 75 H185 M225 75 H280 M280 75 V120 H40 V75" class="wire"/>${bulb(115,75,"A")}${bulb(205,75,"B")}${battery(55,120)}</svg>`,
    parallel: `<svg class="circuit-svg" viewBox="0 0 320 170" role="img" aria-label="豆電球2個の並列回路"><path d="M55 85 H105 M105 45 H220 M105 125 H220 M220 45 V125 M220 85 H275 M275 85 V150 H55 V85 M105 85 V45 M105 85 V125" class="wire"/>${bulb(160,45,"A")}${bulb(160,125,"B")}${battery(70,150)}</svg>`,
    batterySeries: `<svg class="circuit-svg" viewBox="0 0 320 150" role="img" aria-label="電池2個の直列回路"><path d="M45 75 H155 M195 75 H275 M275 75 V120 H45 V75" class="wire"/>${bulb(175,75,"豆電球")}${battery(70,120)}${battery(110,120)}</svg>`,
    batteryParallel: `<svg class="circuit-svg" viewBox="0 0 320 170" role="img" aria-label="電池2個の並列回路"><path d="M55 85 H155 M195 85 H275 M275 85 V150 H55 V85 M70 150 V125 H135 V150 M70 150 V105 H135 V150" class="wire"/>${bulb(175,85,"豆電球")}${battery(82,125)}${battery(122,105)}</svg>`,
    switchOpen: `<svg class="circuit-svg" viewBox="0 0 320 150" role="img" aria-label="スイッチが切れた回路"><path d="M45 75 H125 M175 75 H275 M275 75 V120 H45 V75" class="wire"/><line x1="125" y1="75" x2="160" y2="55" class="wire"/><circle cx="125" cy="75" r="4"/><circle cx="175" cy="75" r="4"/>${bulb(220,75,"豆電球")}${battery(65,120)}</svg>`,
    short: `<svg class="circuit-svg" viewBox="0 0 320 170" role="img" aria-label="導線だけの近道がある回路"><path d="M55 85 H110 M210 85 H275 M275 85 V150 H55 V85 M110 55 H210 M110 115 H210 M110 55 V115 M210 55 V115" class="wire"/>${bulb(160,115,"豆電球")}${battery(70,150)}<text x="160" y="45" text-anchor="middle">導線だけの近道</text></svg>`
  };
  return svgs[type] || "";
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
  startQuiz(state.unit === "間違えた問題" ? "まとめテスト" : state.unit);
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
