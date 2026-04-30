const UNITS = [
  "旧石器・縄文・弥生時代",
  "古墳時代",
  "飛鳥時代",
  "聖徳太子と仏教文化",
  "大化の改新と律令国家",
  "奈良時代と平城京",
  "聖武天皇と東大寺の大仏",
  "天平文化と正倉院",
  "古事記・日本書紀・風土記・万葉集",
  "年表問題",
  "平城京と木簡",
  "聖武天皇と仏教政策",
  "国分寺・国分尼寺・東大寺の大仏",
  "遣唐使と阿倍仲麻呂",
  "鑑真と唐招提寺",
  "正倉院とシルクロード",
  "古事記・日本書紀・風土記",
  "墾田永年私財法と荘園",
  "公地公民の変化",
  "まとめテスト"
];

const RAW = [
  [1, "旧石器・縄文・弥生時代", "数万年前から1万年前ごろまでの人類が使っていた石の道具を何といいますか。", "打製石器", "石を打ち欠いて作った道具です。"],
  [2, "旧石器・縄文・弥生時代", "3世紀ごろにあったとされる邪馬台国の女王は誰ですか。", "卑弥呼", "魏志倭人伝に登場します。"],
  [3, "聖徳太子と仏教文化", "聖徳太子が推古天皇を助けるためについた役職は何ですか。", "摂政", "天皇を助けて政治を行う役職です。"],
  [4, "聖徳太子と仏教文化", "飛鳥時代の代表的な寺院で、世界最古の木造建築物として知られる寺は何ですか。", "法隆寺", "聖徳太子に関係する寺です。"],
  [5, "大化の改新と律令国家", "天智天皇の死後に起こったあとつぎ争いを何といいますか。", "壬申の乱", "大海人皇子と大友皇子の争いです。"],
  [6, "大化の改新と律令国家", "701年に藤原不比等らによってつくられた日本初の本格的な律令は何ですか。", "大宝律令", "律令国家づくりの基礎になりました。"],
  [7, "奈良時代と平城京", "710年に元明天皇が奈良に移した都を何といいますか。", "平城京", "唐の長安を参考にした都です。"],
  [8, "聖武天皇と東大寺の大仏", "752年に大仏が完成した寺院は何ですか。", "東大寺", "聖武天皇の時代です。"],
  [9, "天平文化と正倉院", "正倉院の壁は何という造りになっていますか。", "校倉造り", "木材を組み合わせた建築様式です。"],
  [10, "天平文化と正倉院", "753年に来日し、唐招提寺を建てた僧は誰ですか。", "鑑真", "正しい仏教の教えを伝えました。"],
  [11, "旧石器・縄文・弥生時代", "稲の穂をつみ取るために使われた道具は何ですか。", "石包丁", "弥生時代の稲作に関係します。"],
  [12, "旧石器・縄文・弥生時代", "ぬかるんだ田で足が沈まないように足につけた道具は何ですか。", "田下駄", "水田で使われました。"],
  [13, "旧石器・縄文・弥生時代", "収穫した稲を保存した倉庫を何といいますか。", "高床倉庫", "湿気やねずみから稲を守りました。"],
  [14, "旧石器・縄文・弥生時代", "青森県にある縄文時代の代表的な遺跡は何ですか。", "三内丸山遺跡", "大きな集落跡が見つかりました。"],
  [15, "旧石器・縄文・弥生時代", "佐賀県にある弥生時代の大きな環濠集落の遺跡は何ですか。", "吉野ヶ里遺跡", "戦いのあとを示す人骨も見つかりました。"],
  [16, "旧石器・縄文・弥生時代", "静岡県にあり、水田と集落の跡が発見された遺跡は何ですか。", "登呂遺跡", "弥生時代の稲作を知る手がかりです。"],
  [17, "古墳時代", "丸い形の古墳を何といいますか。", "円墳", "古墳の形の一つです。"],
  [18, "古墳時代", "四角い形の古墳を何といいますか。", "方墳", "古墳の形の一つです。"],
  [19, "古墳時代", "前が四角、後ろが丸い古墳を何といいますか。", "前方後円墳", "大仙古墳もこの形です。"],
  [20, "古墳時代", "大阪府堺市にある日本最大の古墳は何ですか。", "大仙古墳", "伝仁徳天皇陵とも呼ばれます。"],
  [21, "古墳時代", "古墳のまわりや上に置かれた焼き物を何といいますか。", "埴輪", "人物・家・馬などの形があります。"],
  [22, "聖徳太子と仏教文化", "聖徳太子が助けた女性の天皇は誰ですか。", "推古天皇", "聖徳太子は推古天皇の摂政でした。"],
  [23, "聖徳太子と仏教文化", "聖徳太子が定めた、役人を家柄ではなく能力で選ぶ制度は何ですか。", "冠位十二階", "能力を重視した制度です。"],
  [24, "聖徳太子と仏教文化", "聖徳太子が定めた、役人の心がまえを示したものは何ですか。", "十七条の憲法", "和を大切にすることなどが書かれています。"],
  [25, "聖徳太子と仏教文化", "607年に遣隋使として隋に送られた人物は誰ですか。", "小野妹子", "聖徳太子の時代です。"],
  [26, "大化の改新と律令国家", "大化の改新で中心となった人物を2人答えなさい。", "中大兄皇子・中臣鎌足", "天皇中心の政治を進めました。"],
  [27, "大化の改新と律令国家", "中大兄皇子は、のちに何天皇になりましたか。", "天智天皇", "大化の改新後の重要人物です。"],
  [28, "大化の改新と律令国家", "壬申の乱に勝ち、のちに天武天皇となった人物は誰ですか。", "大海人皇子", "大友皇子との争いに勝ちました。"],
  [29, "大化の改新と律令国家", "大宝律令づくりに関係した藤原氏の人物は誰ですか。", "藤原不比等", "701年の大宝律令に関係します。"],
  [30, "奈良時代と平城京", "710年に都を平城京に移した天皇は誰ですか。", "元明天皇", "奈良時代の始まりです。"],
  [31, "奈良時代と平城京", "平城京は、中国のどこの都を参考にしましたか。", "長安", "唐の都です。"],
  [32, "聖武天皇と東大寺の大仏", "聖武天皇が仏教の力で社会の不安をしずめようとして全国につくらせた寺を2つ答えなさい。", "国分寺・国分尼寺", "741年に命令が出されました。"],
  [33, "奈良時代と平城京", "743年に、開墾した土地の私有を認めた法律は何ですか。", "墾田永年私財法", "貴族や寺社の私有地が広がるきっかけになりました。"],
  [34, "聖武天皇と東大寺の大仏", "東大寺の大仏づくりに協力した僧は誰ですか。", "行基", "人々に協力を呼びかけました。"],
  [35, "天平文化と正倉院", "東大寺にある、聖武天皇の遺品などを収めた倉庫は何ですか。", "正倉院", "校倉造りで有名です。"],
  [36, "天平文化と正倉院", "正倉院は、東西の交易路の終着点ともいわれます。この交易路を何といいますか。", "シルクロード", "海外の品々も収められました。"],
  [37, "天平文化と正倉院", "唐から来日し、唐招提寺を建てた僧は誰ですか。", "鑑真", "何度も渡航に失敗しながら来日しました。"],
  [38, "天平文化と正倉院", "唐に渡ったまま帰国できず、唐の皇帝に仕えた人物は誰ですか。", "阿倍仲麻呂", "留学生として唐に渡りました。"],
  [39, "天平文化と正倉院", "農民の苦しい生活を歌に詠んだ人物は誰ですか。", "山上憶良", "奈良時代の歌人です。"],
  [40, "天平文化と正倉院", "聖武天皇のころ栄えた、唐と仏教の影響を受けた文化を何といいますか。", "天平文化", "奈良時代の文化です。"],
  [41, "古事記・日本書紀・風土記・万葉集", "712年につくられた、日本最古の歴史書の一つは何ですか。", "古事記", "神話や歴史がまとめられました。"],
  [42, "古事記・日本書紀・風土記・万葉集", "720年につくられた歴史書は何ですか。", "日本書紀", "天皇中心の歴史書です。"],
  [43, "古事記・日本書紀・風土記・万葉集", "各地の地名・産物・伝説などをまとめた書物を何といいますか。", "風土記", "朝廷の命令でまとめられました。"],
  [44, "古事記・日本書紀・風土記・万葉集", "風土記のうち、完全に残っている国の風土記は何ですか。", "出雲国風土記", "現在の島根県に関係します。"],
  [45, "古事記・日本書紀・風土記・万葉集", "天皇・貴族・農民などの歌を約4500首集めた和歌集は何ですか。", "万葉集", "奈良時代の代表的な和歌集です。"],
  [46, "古事記・日本書紀・風土記・万葉集", "「青丹よし 奈良の都は 咲く花の におうがごとく 今さかりなり」という歌が収められた和歌集は何ですか。", "万葉集", "奈良の都の繁栄をよんだ歌です。"],
  [47, "年表問題", "593年、聖徳太子は何天皇の摂政になりましたか。", "推古天皇", "飛鳥時代の重要事項です。"],
  [48, "年表問題", "603年に定められた制度は何ですか。", "冠位十二階", "役人を能力で選ぼうとしました。"],
  [49, "年表問題", "604年に定められたものは何ですか。", "十七条の憲法", "役人の心がまえです。"],
  [50, "年表問題", "607年に小野妹子が何として派遣されましたか。", "遣隋使", "隋に送られました。"],
  [51, "年表問題", "630年に初めて派遣された、唐への使いを何といいますか。", "遣唐使", "唐の文化や制度を学びました。"],
  [52, "年表問題", "645年に始まった政治改革を何といいますか。", "大化の改新", "中大兄皇子と中臣鎌足が中心です。"],
  [53, "年表問題", "663年に日本が唐・新羅連合軍に敗れた戦いを何といいますか。", "白村江の戦い", "朝鮮半島での戦いです。"],
  [54, "年表問題", "672年に起こったあとつぎ争いを何といいますか。", "壬申の乱", "大海人皇子が勝ちました。"],
  [55, "年表問題", "694年に移された都は何ですか。", "藤原京", "飛鳥時代末期の都です。"],
  [56, "年表問題", "701年につくられた律令は何ですか。", "大宝律令", "日本初の本格的な律令です。"],
  [57, "年表問題", "710年に移された都は何ですか。", "平城京", "奈良時代の都です。"],
  [58, "年表問題", "743年に定められた、開墾した土地の私有を認める法律は何ですか。", "墾田永年私財法", "公地公民がくずれるきっかけになりました。"],
  [59, "年表問題", "752年に完成したものは何ですか。", "東大寺の大仏", "聖武天皇の時代です。"],
  [60, "年表問題", "753年に来日した唐の僧は誰ですか。", "鑑真", "唐招提寺を建てました。"]
];

const EXTRA = [
  { id: 101, unit: "旧石器・縄文・弥生時代", q: "縄文時代の代表的な土器は何ですか。", a: "縄文土器", ex: "縄目の文様がある土器です。", choices: ["縄文土器", "弥生土器", "須恵器", "土師器"] },
  { id: 102, unit: "旧石器・縄文・弥生時代", q: "弥生時代に伝わった、米を作る農業を何といいますか。", a: "稲作", ex: "弥生時代には稲作と金属器が伝わりました。" },
  { id: 103, unit: "人物問題", q: "聖徳太子がしたことを1つ答えなさい。", a: "冠位十二階", ex: "聖徳太子は摂政、冠位十二階、十七条の憲法、遣隋使などに関係します。", choices: ["冠位十二階", "大宝律令", "平城京遷都", "唐招提寺"] },
  { id: 104, unit: "人物問題", q: "東大寺の大仏、国分寺、国分尼寺に関係する天皇は誰ですか。", a: "聖武天皇", ex: "聖武天皇は仏教の力で国を守ろうとしました。", choices: ["聖徳太子", "聖武天皇", "元明天皇", "天武天皇"] },
  { id: 105, unit: "人物問題", q: "唐から来日し、唐招提寺を建てた人物は誰ですか。", a: "鑑真", ex: "鑑真は正しい仏教の教えを伝えるために来日しました。", choices: ["行基", "鑑真", "阿倍仲麻呂", "小野妹子"] },
  { id: 106, unit: "年表問題", q: "701年のできごとは、大宝律令・平城京・東大寺の大仏のどれですか。", a: "大宝律令", ex: "701年は大宝律令です。", choices: ["大宝律令", "平城京", "東大寺の大仏", "遣唐使"] },
  { id: 107, unit: "年表問題", q: "710年のできごとは何ですか。", a: "平城京", ex: "710年に元明天皇が平城京に都を移しました。", choices: ["平城京", "大化の改新", "壬申の乱", "古事記"] },
  { id: 108, unit: "古事記・日本書紀・風土記・万葉集", q: "地名・産物・伝説をまとめた地理書は何ですか。", a: "風土記", ex: "風土記は各地の地名、産物、伝説などをまとめた書物です。", choices: ["古事記", "日本書紀", "風土記", "万葉集"] },
  { id: 109, unit: "まとめテスト", q: "古墳時代を代表する、日本最大の古墳は何ですか。", a: "大仙古墳", ex: "大仙古墳は大阪府堺市にあります。" },
  { id: 110, unit: "まとめテスト", q: "天平文化は、何と仏教の影響を受けた文化ですか。", a: "唐", ex: "天平文化は唐と仏教の影響を受けました。" }
];

const PRACTICE = [
  { id: 201, unit: "平城京と木簡", q: "710年、元明天皇はどこから平城京へ都を移しましたか。", a: "藤原京", ex: "710年、元明天皇が藤原京から平城京へ都を移しました。", choices: ["藤原京", "長岡京", "平安京", "飛鳥京"] },
  { id: 202, unit: "平城京と木簡", q: "710年に藤原京から平城京へ都を移した天皇は誰ですか。", a: "元明天皇", ex: "平城京へ都を移したのは元明天皇です。" },
  { id: 203, unit: "平城京と木簡", q: "平城京から発見され、文字が書かれた木の札を何といいますか。", a: "木簡", ex: "木簡から、当時の役所や税、物のやり取りの様子がわかります。" },
  { id: 204, unit: "平城京と木簡", q: "平城京は、唐の都である何を参考につくられましたか。", a: "長安", ex: "平城京は唐の長安を参考にし、道路が碁盤の目のように整えられました。", choices: ["長安", "洛陽", "奈良", "大宰府"] },
  { id: 205, unit: "聖武天皇と仏教政策", q: "聖武天皇は、何の力で社会の不安をしずめようとしましたか。", a: "仏教", ex: "聖武天皇は仏教の力で社会の不安をしずめようとしました。" },
  { id: 206, unit: "聖武天皇と仏教政策", q: "聖武天皇が社会の不安をしずめるためにつくらせた大きな仏像は何ですか。", a: "東大寺の大仏", ex: "聖武天皇は東大寺の大仏をつくらせました。" },
  { id: 207, unit: "聖武天皇と仏教政策", q: "聖武天皇の仏教政策として正しいものを選びなさい。", a: "国分寺と国分尼寺をつくらせた", ex: "741年、聖武天皇は国分寺と国分尼寺をつくるよう命じました。", choices: ["冠位十二階を定めた", "国分寺と国分尼寺をつくらせた", "遣隋使を送った", "平城京へ遷都した"] },
  { id: 208, unit: "国分寺・国分尼寺・東大寺の大仏", q: "741年、聖武天皇は全国に何と何をつくるよう命じましたか。", a: "国分寺・国分尼寺", ex: "741年、国分寺と国分尼寺をつくるよう命令が出されました。" },
  { id: 209, unit: "国分寺・国分尼寺・東大寺の大仏", q: "東大寺の大仏をつくらせた天皇は誰ですか。", a: "聖武天皇", ex: "聖武天皇は仏教の力で国を守ろうとしました。", choices: ["元明天皇", "聖武天皇", "推古天皇", "天智天皇"] },
  { id: 210, unit: "国分寺・国分尼寺・東大寺の大仏", q: "743年に出された、大仏をつくる命令を何といいますか。", a: "大仏造立の詔", ex: "743年に大仏造立の詔が出され、752年に大仏が完成しました。" },
  { id: 211, unit: "国分寺・国分尼寺・東大寺の大仏", q: "東大寺の大仏づくりに協力した僧は誰ですか。", a: "行基", ex: "行基は人々に大仏づくりへの協力を呼びかけました。" },
  { id: 212, unit: "遣唐使と阿倍仲麻呂", q: "唐の進んだ文化を学ぶために派遣された使いを何といいますか。", a: "遣唐使", ex: "遣唐使は唐の文化や制度を学ぶために派遣されました。" },
  { id: 213, unit: "遣唐使と阿倍仲麻呂", q: "阿倍仲麻呂はどこの国に渡りましたか。", a: "唐", ex: "阿倍仲麻呂は唐に渡り、日本に帰れず唐の皇帝に仕えました。", choices: ["隋", "唐", "新羅", "百済"] },
  { id: 214, unit: "遣唐使と阿倍仲麻呂", q: "唐に渡り、日本に帰れず唐の皇帝に仕えた人物は誰ですか。", a: "阿倍仲麻呂", ex: "阿倍仲麻呂は遣唐使として唐に渡りました。" },
  { id: 215, unit: "遣唐使と阿倍仲麻呂", q: "遣唐使が派遣された目的として正しいものを選びなさい。", a: "唐の進んだ文化を学ぶため", ex: "遣唐使は唐の進んだ文化や制度を学ぶために派遣されました。", choices: ["唐の進んだ文化を学ぶため", "大仏を運ぶため", "稲作を始めるため", "古墳を作るため"] },
  { id: 216, unit: "鑑真と唐招提寺", q: "唐から来日し、唐招提寺を建てた僧は誰ですか。", a: "鑑真", ex: "鑑真は正しい仏教の教えを伝えるために来日しました。" },
  { id: 217, unit: "鑑真と唐招提寺", q: "鑑真が建てた寺は何ですか。", a: "唐招提寺", ex: "鑑真は唐招提寺を建てました。", choices: ["法隆寺", "東大寺", "唐招提寺", "国分寺"] },
  { id: 218, unit: "鑑真と唐招提寺", q: "鑑真はどこの国から来日しましたか。", a: "唐", ex: "鑑真は唐から来日しました。" },
  { id: 219, unit: "正倉院とシルクロード", q: "正倉院は、どこの寺につくられた倉庫ですか。", a: "東大寺", ex: "正倉院は東大寺につくられた倉庫です。" },
  { id: 220, unit: "正倉院とシルクロード", q: "正倉院の建築様式は何ですか。", a: "校倉造り", ex: "正倉院は校倉造りで有名です。", choices: ["寝殿造", "校倉造り", "書院造", "高床倉庫"] },
  { id: 221, unit: "正倉院とシルクロード", q: "正倉院には、主に誰の遺品などが収められましたか。", a: "聖武天皇", ex: "正倉院には聖武天皇の遺品などが収められました。" },
  { id: 222, unit: "正倉院とシルクロード", q: "正倉院は、東西の交易路である何の終着点と呼ばれますか。", a: "シルクロード", ex: "シルクロードを通じた品々も正倉院に収められました。" },
  { id: 223, unit: "古事記・日本書紀・風土記", q: "奈良時代に完成した歴史書を2つ答えなさい。", a: "古事記・日本書紀", ex: "古事記と日本書紀は奈良時代に完成した歴史書です。" },
  { id: 224, unit: "古事記・日本書紀・風土記", q: "712年につくられた歴史書は何ですか。", a: "古事記", ex: "古事記は712年につくられました。", choices: ["古事記", "日本書紀", "風土記", "万葉集"] },
  { id: 225, unit: "古事記・日本書紀・風土記", q: "720年につくられた歴史書は何ですか。", a: "日本書紀", ex: "日本書紀は720年につくられました。" },
  { id: 226, unit: "古事記・日本書紀・風土記", q: "各地の地名、産物、伝説などをまとめた書物は何ですか。", a: "風土記", ex: "風土記は各地の地名、産物、伝説などをまとめた書物です。" },
  { id: 227, unit: "墾田永年私財法と荘園", q: "743年に定められ、開墾した土地の永久私有を認めた法律は何ですか。", a: "墾田永年私財法", ex: "墾田永年私財法により、開墾した土地の永久私有が認められました。" },
  { id: 228, unit: "墾田永年私財法と荘園", q: "貴族や寺社が増やした私有地を何といいますか。", a: "荘園", ex: "貴族や寺社は私有地である荘園を増やしました。", choices: ["公地", "荘園", "国分寺", "木簡"] },
  { id: 229, unit: "墾田永年私財法と荘園", q: "墾田永年私財法で認められたのは、開墾した土地の何ですか。", a: "永久私有", ex: "新しく開墾した土地を永久に私有することが認められました。" },
  { id: 230, unit: "公地公民の変化", q: "墾田永年私財法により、何の原則がくずれていきましたか。", a: "公地公民", ex: "土地と人民は国家のものとする公地公民の原則がくずれていきました。" },
  { id: 231, unit: "公地公民の変化", q: "公地公民の原則がくずれた理由として正しいものを選びなさい。", a: "開墾した土地の私有が認められたから", ex: "墾田永年私財法で土地の永久私有が認められ、荘園が増えました。", choices: ["開墾した土地の私有が認められたから", "遣唐使が始まったから", "木簡が見つかったから", "仏教が伝わったから"] },
  { id: 232, unit: "公地公民の変化", q: "墾田永年私財法のあと、貴族や寺社は何を増やしましたか。", a: "荘園", ex: "貴族や寺社は私有地である荘園を増やしました。" },
  { id: 233, unit: "聖武天皇と仏教政策", q: "聖武天皇が大仏をつくった目的を短く説明しなさい。", a: "仏教の力で社会の不安をしずめるため", ex: "災害や疫病などの不安を、仏教の力でしずめようとしました。" },
  { id: 234, unit: "墾田永年私財法と荘園", q: "墾田永年私財法によって認められたことを短く説明しなさい。", a: "新しく開墾した土地を永久に私有すること", ex: "開墾を進めるため、新しく開いた土地の永久私有が認められました。" },
  { id: 235, unit: "公地公民の変化", q: "墾田永年私財法によって、公地公民はどうなりましたか。", a: "くずれていった", ex: "新しく開いた土地の私有が認められ、土地は国家のものという考え方が弱まりました。" },
  { id: 236, unit: "正倉院とシルクロード", q: "正倉院が「シルクロードの終着点」と呼ばれる理由を短く説明しなさい。", a: "唐やインド、西アジアなどの影響を受けた品々が収められているから", ex: "正倉院には国際色豊かな天平文化を表す品々が収められています。" },
  { id: 237, unit: "国分寺・国分尼寺・東大寺の大仏", q: "「聖武天皇は（　）建立の詔を出して、東大寺に（　）をつくった。」に入る語句は何ですか。", a: "大仏", ex: "大仏建立の詔を出し、東大寺に大仏をつくりました。" },
  { id: 238, unit: "公地公民の変化", q: "大化の改新で整えられた、土地や人民は国家のものとする考え方を何といいますか。", a: "公地公民", ex: "公地公民は、土地や人民は国家のものとする考え方です。" },
  { id: 239, unit: "公地公民の変化", q: "戸籍にもとづいて人々に田を貸し与えた制度を何といいますか。", a: "班田収授法", ex: "班田収授法は、戸籍にもとづいて人々に田を貸し与えた制度です。" },
  { id: 240, unit: "墾田永年私財法と荘園", q: "墾田永年私財法によって、新しく開墾した土地は誰のものとして認められるようになりましたか。", a: "開墾した人のもの", ex: "新しく開いた土地を、開墾した人が永久に私有できるようになりました。" },
  { id: 241, unit: "平城京と木簡", q: "710年に移された都はどれですか。", a: "平城京", ex: "710年、元明天皇が藤原京から平城京へ都を移しました。", choices: ["藤原京", "平城京", "平安京", "長岡京"] },
  { id: 242, unit: "古事記・日本書紀・風土記", q: "風土記の内容として正しいものはどれですか。", a: "地名・産物・伝説をまとめたもの", ex: "風土記は各地の地名、産物、伝説などをまとめた書物です。", choices: ["和歌を集めたもの", "地名・産物・伝説をまとめたもの", "役人の心がまえ", "仏教の教え"] },
  { id: 243, unit: "鑑真と唐招提寺", q: "鑑真が建てた寺はどれですか。", a: "唐招提寺", ex: "鑑真は唐から来日し、唐招提寺を建てました。", choices: ["法隆寺", "東大寺", "唐招提寺", "国分寺"] },
  { id: 244, unit: "正倉院とシルクロード", q: "正倉院の建築様式はどれですか。", a: "校倉造り", ex: "正倉院は校倉造りの倉庫です。", choices: ["寝殿造", "校倉造り", "書院造", "竪穴住居"] },
  { id: 245, unit: "遣唐使と阿倍仲麻呂", q: "阿倍仲麻呂について正しいものはどれですか。", a: "唐に渡り、帰国できず唐の皇帝に仕えた", ex: "阿倍仲麻呂は唐に渡り、日本に帰れず唐の皇帝に仕えました。", choices: ["唐に渡り、帰国できず唐の皇帝に仕えた", "大仏をつくった", "唐招提寺を建てた", "平城京に都を移した"] }
];

const QUESTIONS = RAW.map(([id, unit, q, a, ex]) => ({ id, unit, q, a, ex })).concat(EXTRA);
QUESTIONS.push(...PRACTICE);
const DISPLAY_UNITS = UNITS;
const SHAKAI_TEXT_DATA = {
  title: "社会テキスト分：旧石器時代から奈良時代",
  overview: [
    "今回の社会テキスト分では、旧石器時代から奈良時代までの流れを学習します。",
    "旧石器時代は、打製石器を使い、狩りや漁をして生活していた時代です。",
    "縄文時代は、縄文土器が使われ、狩り・漁・木の実の採集などで生活していました。青森県の三内丸山遺跡が代表的です。",
    "弥生時代には、稲作と金属器が伝わりました。石包丁、田下駄、高床倉庫など、稲作に関係する道具や建物が重要です。",
    "邪馬台国の女王は卑弥呼で、中国の歴史書『魏志倭人伝』に書かれています。",
    "古墳時代には、大王を中心に国がまとまっていき、前方後円墳などの古墳がつくられました。大仙古墳は日本最大の古墳です。",
    "飛鳥時代には、聖徳太子が推古天皇の摂政となり、冠位十二階、十七条の憲法、遣隋使などの政策を進めました。",
    "645年には、中大兄皇子と中臣鎌足を中心に大化の改新が始まり、天皇中心の国づくりが進められました。",
    "701年には大宝律令がつくられ、日本の律令国家づくりが進みました。",
    "奈良時代は710年に平城京へ都が移されたことから始まります。聖武天皇は仏教の力で社会の不安をしずめようとし、国分寺・国分尼寺や東大寺の大仏をつくらせました。",
    "奈良時代には、天平文化が栄えました。正倉院、校倉造り、鑑真、唐招提寺、古事記、日本書紀、風土記、万葉集を区別して覚えます。"
  ],
  cards: [
    { front: "旧石器時代に使われた石器は？", back: "打製石器。石を打ち欠いて作った道具。" },
    { front: "旧石器時代の存在を示す代表的な遺跡は？", back: "岩宿遺跡。" },
    { front: "縄文時代の代表的な土器は？", back: "縄文土器。" },
    { front: "三内丸山遺跡は何時代の遺跡？", back: "縄文時代。青森県にある。" },
    { front: "弥生時代に伝わったものは？", back: "稲作と金属器。" },
    { front: "石包丁の使い道は？", back: "稲の穂をつみ取る道具。" },
    { front: "田下駄の使い道は？", back: "ぬかるんだ田で足が沈まないようにする道具。" },
    { front: "高床倉庫とは？", back: "収穫した稲を保管する倉庫。" },
    { front: "吉野ヶ里遺跡は何県？", back: "佐賀県。弥生時代の大きな環濠集落。" },
    { front: "登呂遺跡は何県？", back: "静岡県。弥生時代の水田と集落の跡。" },
    { front: "邪馬台国の女王は？", back: "卑弥呼。" },
    { front: "卑弥呼や邪馬台国について書かれている中国の歴史書は？", back: "魏志倭人伝。" },
    { front: "前が四角、後ろが丸い古墳は？", back: "前方後円墳。" },
    { front: "日本最大の古墳は？", back: "大仙古墳。大阪府堺市にある。" },
    { front: "古墳のまわりや上に置かれた焼き物は？", back: "埴輪。人物・家・馬などの形がある。" },
    { front: "聖徳太子が助けた天皇は？", back: "推古天皇。" },
    { front: "聖徳太子の役職は？", back: "摂政。天皇を助けて政治を行う役職。" },
    { front: "冠位十二階とは？", back: "役人を家柄ではなく能力で選ぼうとした制度。" },
    { front: "十七条の憲法とは？", back: "役人の心がまえを示したもの。" },
    { front: "607年に遣隋使として隋へ送られた人物は？", back: "小野妹子。" },
    { front: "聖徳太子に関係する寺は？", back: "法隆寺。世界最古の木造建築物として知られる。" },
    { front: "大化の改新の中心人物は？", back: "中大兄皇子と中臣鎌足。" },
    { front: "中大兄皇子はのちに何天皇になった？", back: "天智天皇。" },
    { front: "672年に起こったあとつぎ争いは？", back: "壬申の乱。" },
    { front: "壬申の乱に勝ち、のちに天武天皇になった人物は？", back: "大海人皇子。" },
    { front: "701年につくられた日本初の本格的な律令は？", back: "大宝律令。" },
    { front: "710年に移された都は？", back: "平城京。奈良時代の都。" },
    { front: "平城京へ都を移した天皇は？", back: "元明天皇。" },
    { front: "平城京が参考にした中国の都は？", back: "唐の長安。" },
    { front: "聖武天皇が全国につくらせた寺は？", back: "国分寺と国分尼寺。" },
    { front: "東大寺の大仏をつくらせた天皇は？", back: "聖武天皇。" },
    { front: "東大寺の大仏づくりに協力した僧は？", back: "行基。" },
    { front: "正倉院の建築様式は？", back: "校倉造り。" },
    { front: "正倉院に収められたものは？", back: "聖武天皇の遺品や、シルクロードを通じた品々。" },
    { front: "唐から来日し、唐招提寺を建てた僧は？", back: "鑑真。" },
    { front: "聖武天皇のころに栄えた文化は？", back: "天平文化。唐と仏教の影響を受けた文化。" },
    { front: "712年につくられた歴史書は？", back: "古事記。" },
    { front: "720年につくられた歴史書は？", back: "日本書紀。" },
    { front: "各地の地名・産物・伝説をまとめた書物は？", back: "風土記。" },
    { front: "完全に残っている風土記は？", back: "出雲国風土記。" },
    { front: "天皇・貴族・農民などの歌を集めた和歌集は？", back: "万葉集。" }
  ],
  quizzes: [
    { type: "choice", question: "数万年前から1万年前ごろまでの人類が使っていた石の道具を何といいますか。", choices: ["打製石器", "磨製石器", "石包丁", "銅鐸"], answer: "打製石器", explanation: "旧石器時代には、石を打ち欠いて作った打製石器が使われました。" },
    { type: "choice", question: "青森県にある縄文時代の代表的な遺跡は何ですか。", choices: ["三内丸山遺跡", "吉野ヶ里遺跡", "登呂遺跡", "大仙古墳"], answer: "三内丸山遺跡", explanation: "三内丸山遺跡は、縄文時代の大きな集落跡です。" },
    { type: "choice", question: "弥生時代に伝わったものとして正しいものはどれですか。", choices: ["稲作と金属器", "仏教と律令", "大仏と国分寺", "和歌とかな文字"], answer: "稲作と金属器", explanation: "弥生時代には稲作と金属器が伝わりました。" },
    { type: "choice", question: "稲の穂をつみ取るために使われた道具は何ですか。", choices: ["石包丁", "田下駄", "高床倉庫", "埴輪"], answer: "石包丁", explanation: "石包丁は、稲の穂をつみ取るための道具です。" },
    { type: "choice", question: "ぬかるんだ田で足が沈まないように使われた道具は何ですか。", choices: ["田下駄", "石包丁", "銅鏡", "木簡"], answer: "田下駄", explanation: "田下駄は、ぬかるんだ田で足が沈まないようにするための道具です。" },
    { type: "choice", question: "収穫した稲を保存した倉庫を何といいますか。", choices: ["高床倉庫", "正倉院", "竪穴住居", "唐招提寺"], answer: "高床倉庫", explanation: "高床倉庫は、湿気やねずみから稲を守るための倉庫です。" },
    { type: "choice", question: "佐賀県にある弥生時代の大きな環濠集落の遺跡は何ですか。", choices: ["吉野ヶ里遺跡", "登呂遺跡", "三内丸山遺跡", "岩宿遺跡"], answer: "吉野ヶ里遺跡", explanation: "吉野ヶ里遺跡は、佐賀県にある弥生時代の代表的な遺跡です。" },
    { type: "choice", question: "静岡県にあり、水田と集落の跡が発見された弥生時代の遺跡は何ですか。", choices: ["登呂遺跡", "吉野ヶ里遺跡", "大仙古墳", "三内丸山遺跡"], answer: "登呂遺跡", explanation: "登呂遺跡は、静岡県にある弥生時代の遺跡です。" },
    { type: "choice", question: "3世紀ごろにあったとされる邪馬台国の女王は誰ですか。", choices: ["卑弥呼", "推古天皇", "元明天皇", "聖武天皇"], answer: "卑弥呼", explanation: "邪馬台国の女王は卑弥呼です。" },
    { type: "choice", question: "卑弥呼や邪馬台国について書かれている中国の歴史書は何ですか。", choices: ["魏志倭人伝", "古事記", "日本書紀", "風土記"], answer: "魏志倭人伝", explanation: "魏志倭人伝には、邪馬台国や卑弥呼について書かれています。" },
    { type: "choice", question: "前が四角、後ろが丸い古墳を何といいますか。", choices: ["前方後円墳", "円墳", "方墳", "高床倉庫"], answer: "前方後円墳", explanation: "前が四角、後ろが丸い形の古墳を前方後円墳といいます。" },
    { type: "choice", question: "大阪府堺市にある日本最大の古墳は何ですか。", choices: ["大仙古墳", "吉野ヶ里遺跡", "登呂遺跡", "三内丸山遺跡"], answer: "大仙古墳", explanation: "大仙古墳は日本最大の古墳で、前方後円墳です。" },
    { type: "choice", question: "古墳のまわりや上に置かれた焼き物を何といいますか。", choices: ["埴輪", "土偶", "木簡", "銅鐸"], answer: "埴輪", explanation: "埴輪は、古墳のまわりや上に置かれた焼き物です。" },
    { type: "choice", question: "聖徳太子が推古天皇を助けるためについた役職は何ですか。", choices: ["摂政", "関白", "将軍", "国司"], answer: "摂政", explanation: "聖徳太子は推古天皇の摂政となって政治を助けました。" },
    { type: "choice", question: "聖徳太子が定めた、役人を家柄ではなく能力で選ぶ制度は何ですか。", choices: ["冠位十二階", "十七条の憲法", "班田収授法", "墾田永年私財法"], answer: "冠位十二階", explanation: "冠位十二階は、役人を能力で選ぼうとした制度です。" },
    { type: "choice", question: "聖徳太子が定めた、役人の心がまえを示したものは何ですか。", choices: ["十七条の憲法", "冠位十二階", "大宝律令", "風土記"], answer: "十七条の憲法", explanation: "十七条の憲法は、役人の心がまえを示したものです。" },
    { type: "choice", question: "607年に遣隋使として隋に送られた人物は誰ですか。", choices: ["小野妹子", "阿倍仲麻呂", "鑑真", "行基"], answer: "小野妹子", explanation: "小野妹子は、607年に遣隋使として隋に送られました。" },
    { type: "choice", question: "飛鳥時代の代表的な寺院で、世界最古の木造建築物として知られる寺は何ですか。", choices: ["法隆寺", "東大寺", "唐招提寺", "国分寺"], answer: "法隆寺", explanation: "法隆寺は、聖徳太子に関係する寺です。" },
    { type: "choice", question: "大化の改新で中心となった人物を2人選びなさい。", choices: ["中大兄皇子・中臣鎌足", "聖徳太子・小野妹子", "聖武天皇・行基", "鑑真・阿倍仲麻呂"], answer: "中大兄皇子・中臣鎌足", explanation: "大化の改新は、中大兄皇子と中臣鎌足を中心に進められました。" },
    { type: "choice", question: "中大兄皇子は、のちに何天皇になりましたか。", choices: ["天智天皇", "天武天皇", "聖武天皇", "元明天皇"], answer: "天智天皇", explanation: "中大兄皇子は、のちに天智天皇となりました。" },
    { type: "choice", question: "天智天皇の死後に起こったあとつぎ争いを何といいますか。", choices: ["壬申の乱", "大化の改新", "白村江の戦い", "承久の乱"], answer: "壬申の乱", explanation: "壬申の乱は、天智天皇の死後に起こったあとつぎ争いです。" },
    { type: "choice", question: "壬申の乱に勝ち、のちに天武天皇となった人物は誰ですか。", choices: ["大海人皇子", "大友皇子", "中大兄皇子", "藤原不比等"], answer: "大海人皇子", explanation: "大海人皇子は壬申の乱に勝ち、のちに天武天皇となりました。" },
    { type: "choice", question: "701年に藤原不比等らによってつくられた日本初の本格的な律令は何ですか。", choices: ["大宝律令", "十七条の憲法", "墾田永年私財法", "三世一身法"], answer: "大宝律令", explanation: "大宝律令は、701年につくられた日本初の本格的な律令です。" },
    { type: "choice", question: "710年に元明天皇が奈良に移した都を何といいますか。", choices: ["平城京", "藤原京", "平安京", "長岡京"], answer: "平城京", explanation: "710年に平城京へ都が移され、奈良時代が始まりました。" },
    { type: "choice", question: "平城京は、中国のどこの都を参考にしましたか。", choices: ["長安", "洛陽", "北京", "南京"], answer: "長安", explanation: "平城京は、唐の都である長安を参考にしてつくられました。" },
    { type: "choice", question: "聖武天皇が仏教の力で社会の不安をしずめようとして全国につくらせた寺を2つ選びなさい。", choices: ["国分寺・国分尼寺", "法隆寺・唐招提寺", "東大寺・興福寺", "正倉院・平城京"], answer: "国分寺・国分尼寺", explanation: "聖武天皇は、各地に国分寺と国分尼寺をつくらせました。" },
    { type: "choice", question: "東大寺の大仏づくりに協力した僧は誰ですか。", choices: ["行基", "鑑真", "小野妹子", "阿倍仲麻呂"], answer: "行基", explanation: "行基は、東大寺の大仏づくりに協力しました。" },
    { type: "choice", question: "東大寺にある、聖武天皇の遺品などを収めた倉庫は何ですか。", choices: ["正倉院", "高床倉庫", "唐招提寺", "国分寺"], answer: "正倉院", explanation: "正倉院には、聖武天皇の遺品などが収められました。" },
    { type: "choice", question: "正倉院の建築様式を何といいますか。", choices: ["校倉造り", "寝殿造", "書院造", "竪穴住居"], answer: "校倉造り", explanation: "正倉院は、校倉造りで有名です。" },
    { type: "choice", question: "唐から来日し、唐招提寺を建てた僧は誰ですか。", choices: ["鑑真", "行基", "阿倍仲麻呂", "聖徳太子"], answer: "鑑真", explanation: "鑑真は、唐から来日して正しい仏教の教えを伝え、唐招提寺を建てました。" },
    { type: "choice", question: "聖武天皇のころに栄えた、唐と仏教の影響を受けた文化を何といいますか。", choices: ["天平文化", "飛鳥文化", "国風文化", "縄文文化"], answer: "天平文化", explanation: "天平文化は、奈良時代の聖武天皇のころに栄えた文化です。" },
    { type: "choice", question: "712年につくられた、日本最古の歴史書の一つは何ですか。", choices: ["古事記", "日本書紀", "風土記", "万葉集"], answer: "古事記", explanation: "古事記は712年につくられた歴史書です。" },
    { type: "choice", question: "720年につくられた歴史書は何ですか。", choices: ["日本書紀", "古事記", "風土記", "万葉集"], answer: "日本書紀", explanation: "日本書紀は720年につくられた歴史書です。" },
    { type: "choice", question: "各地の地名・産物・伝説などをまとめた書物を何といいますか。", choices: ["風土記", "万葉集", "古事記", "魏志倭人伝"], answer: "風土記", explanation: "風土記は、各地の地名・産物・伝説などをまとめた書物です。" },
    { type: "choice", question: "風土記のうち、完全に残っている国の風土記は何ですか。", choices: ["出雲国風土記", "大和国風土記", "武蔵国風土記", "筑前国風土記"], answer: "出雲国風土記", explanation: "完全に残っている風土記は、出雲国風土記です。" },
    { type: "choice", question: "天皇・貴族・農民などの歌を約4500首集めた和歌集は何ですか。", choices: ["万葉集", "古事記", "日本書紀", "風土記"], answer: "万葉集", explanation: "万葉集は、天皇・貴族・農民などの歌を集めた和歌集です。" },
    { type: "choice", question: "743年に定められた、開墾した土地の私有を認める法律は何ですか。", choices: ["墾田永年私財法", "大宝律令", "十七条の憲法", "班田収授法"], answer: "墾田永年私財法", explanation: "墾田永年私財法によって、新しく開墾した土地の永久私有が認められました。" }
  ]
};

const SHAKAI_EXERCISE_DATA = {
  title: "社会演習分：奈良時代1・2",
  overview: [
    "社会演習分では、奈良時代の政治、平城京、遣唐使、聖武天皇の仏教政策、正倉院、天平文化、墾田永年私財法を中心に復習します。",
    "710年、元明天皇は藤原京から平城京へ都を移しました。平城京は唐の長安を参考にした都です。",
    "平城京のあとからは木簡が見つかっており、当時の税や特産物、荷物の情報を知る手がかりになります。",
    "聖武天皇は、仏教の力で社会の不安をしずめようとしました。741年に国分寺・国分尼寺、743年に大仏造立の詔、752年に東大寺の大仏が完成、という流れを覚えます。",
    "遣唐使は、唐の進んだ文化や制度を学ぶために派遣されました。阿倍仲麻呂は唐に渡ったまま帰国できず、唐の皇帝に仕えました。",
    "鑑真は唐から来日した僧で、正しい仏教の教えを伝え、唐招提寺を建てました。",
    "正倉院は東大寺にある校倉造りの倉庫で、聖武天皇の遺品やシルクロードを通じた品々が収められました。",
    "古事記と日本書紀は奈良時代に完成した歴史書です。風土記は各地の地名・産物・伝説などをまとめた書物です。",
    "743年の墾田永年私財法では、新しく開墾した土地の永久私有が認められました。その結果、貴族や寺社が荘園を増やし、公地公民の原則がくずれていきました。"
  ],
  cards: [
    { front: "710年に元明天皇が移した都は？", back: "平城京。藤原京から移された奈良時代の都。" },
    { front: "平城京が参考にした中国の都は？", back: "唐の長安。" },
    { front: "平城京のあとから見つかった木の札は？", back: "木簡。当時の税や特産物、荷物の情報などがわかる。" },
    { front: "聖武天皇が仏教の力でしずめようとしたものは？", back: "社会の不安。災害や疫病などへの不安をしずめようとした。" },
    { front: "741年に聖武天皇が全国につくらせた寺は？", back: "国分寺と国分尼寺。" },
    { front: "743年に聖武天皇が出した大仏づくりの命令は？", back: "大仏造立の詔。" },
    { front: "752年に完成したものは？", back: "東大寺の大仏。" },
    { front: "東大寺の大仏づくりに協力した僧は？", back: "行基。" },
    { front: "遣唐使とは？", back: "唐の進んだ文化や制度を学ぶために派遣された使節。" },
    { front: "唐に渡り、帰国できず唐の皇帝に仕えた人物は？", back: "阿倍仲麻呂。" },
    { front: "唐から来日し、正しい仏教の教えを伝えた僧は？", back: "鑑真。" },
    { front: "鑑真が建てた寺は？", back: "唐招提寺。" },
    { front: "正倉院はどこにある？", back: "東大寺。" },
    { front: "正倉院の建築様式は？", back: "校倉造り。" },
    { front: "正倉院は何の終着点と呼ばれる？", back: "シルクロード。" },
    { front: "奈良時代に完成した二つの歴史書は？", back: "古事記と日本書紀。" },
    { front: "風土記とは？", back: "各地の地名、産物、伝説などをまとめた書物。" },
    { front: "743年に出された、開墾した土地の永久私有を認めた法律は？", back: "墾田永年私財法。" },
    { front: "貴族や寺社が増やした私有地は？", back: "荘園。" },
    { front: "大化の改新で整えられた、土地や人民は国家のものとする考え方は？", back: "公地公民。" },
    { front: "墾田永年私財法によって公地公民はどうなった？", back: "新しく開いた土地の私有が認められ、公地公民の原則がくずれていった。" },
    { front: "戸籍にもとづいて人々に田を貸し与えた制度は？", back: "班田収授法。" }
  ],
  quizzes: [
    { type: "choice", question: "710年、元明天皇が藤原京から移した都の名前は何ですか。", choices: ["平城京", "平安京", "藤原京", "長岡京"], answer: "平城京", explanation: "710年、元明天皇が平城京へ都を移し、奈良時代が始まりました。" },
    { type: "choice", question: "平城京のあとから発見された、当時の特産物の情報などがわかる木の札を何といいますか。", choices: ["木簡", "埴輪", "土偶", "石包丁"], answer: "木簡", explanation: "木簡には、税や荷物、特産物の情報などが書かれていました。" },
    { type: "choice", question: "741年に聖武天皇がつくるよう命じた寺は、国分寺ともう一つは何ですか。", choices: ["国分尼寺", "唐招提寺", "法隆寺", "正倉院"], answer: "国分尼寺", explanation: "聖武天皇は国ごとに国分寺と国分尼寺をつくらせました。" },
    { type: "choice", question: "朝廷が唐の進んだ文化を学ぶために派遣した使節を何といいますか。", choices: ["遣唐使", "遣隋使", "防人", "国司"], answer: "遣唐使", explanation: "遣唐使は、唐の文化や制度を学ぶために派遣されました。" },
    { type: "choice", question: "遣唐使の中で、日本に帰ることができず、唐の皇帝に仕えた人物は誰ですか。", choices: ["阿倍仲麻呂", "鑑真", "行基", "小野妹子"], answer: "阿倍仲麻呂", explanation: "阿倍仲麻呂は唐に渡り、日本に帰国できず唐の皇帝に仕えました。" },
    { type: "choice", question: "それぞれの国の産物や地名のおこり、伝説などをまとめた書物を何といいますか。", choices: ["風土記", "万葉集", "古事記", "日本書紀"], answer: "風土記", explanation: "風土記は、各地の地名、産物、伝説などをまとめた書物です。" },
    { type: "choice", question: "唐の高僧で、失明しながらも来日し、日本の僧の制度を整えた人物は誰ですか。", choices: ["鑑真", "行基", "阿倍仲麻呂", "聖武天皇"], answer: "鑑真", explanation: "鑑真は唐から来日し、正しい仏教の教えを伝えました。" },
    { type: "choice", question: "鑑真が日本に建てた寺院は何ですか。", choices: ["唐招提寺", "東大寺", "法隆寺", "国分寺"], answer: "唐招提寺", explanation: "鑑真は唐招提寺を建てました。" },
    { type: "choice", question: "東大寺につくられた、聖武天皇の遺品などを収めた倉庫は何ですか。", choices: ["正倉院", "高床倉庫", "唐招提寺", "平城京"], answer: "正倉院", explanation: "正倉院は東大寺にある倉庫で、聖武天皇の遺品などが収められました。" },
    { type: "choice", question: "正倉院の建築様式を何といいますか。", choices: ["校倉造り", "寝殿造", "書院造", "竪穴住居"], answer: "校倉造り", explanation: "正倉院は校倉造りで有名です。" },
    { type: "choice", question: "正倉院は、何の終着点と呼ばれていますか。", choices: ["シルクロード", "東海道", "遣唐使", "公地公民"], answer: "シルクロード", explanation: "正倉院には、唐や西アジアなどの影響を受けた品々が収められています。" },
    { type: "choice", question: "奈良時代に完成した二つの歴史書は何ですか。", choices: ["古事記・日本書紀", "風土記・万葉集", "魏志倭人伝・古事記", "日本書紀・万葉集"], answer: "古事記・日本書紀", explanation: "古事記と日本書紀は、奈良時代に完成した歴史書です。" },
    { type: "choice", question: "聖武天皇が東大寺につくらせたものは何ですか。", choices: ["大仏", "法隆寺", "唐招提寺", "木簡"], answer: "大仏", explanation: "聖武天皇は東大寺に大仏をつくらせました。" },
    { type: "choice", question: "743年に出された、新しく開墾した土地の永久私有を認めた法律は何ですか。", choices: ["墾田永年私財法", "大宝律令", "三世一身法", "班田収授法"], answer: "墾田永年私財法", explanation: "墾田永年私財法によって、新しく開墾した土地の永久私有が認められました。" },
    { type: "choice", question: "貴族や寺社が農民を使って増やしていった私有地を何といいますか。", choices: ["荘園", "班田", "国分寺", "平城京"], answer: "荘園", explanation: "荘園は、貴族や寺社が増やした私有地です。" },
    { type: "choice", question: "聖武天皇が大仏をつくった目的として正しいものはどれですか。", choices: ["仏教の力で社会の不安をしずめるため", "唐へ使いを送るため", "税を集めるため", "都を移すため"], answer: "仏教の力で社会の不安をしずめるため", explanation: "聖武天皇は、仏教の力で災害や疫病などによる社会の不安をしずめようとしました。" },
    { type: "choice", question: "墾田永年私財法によって認められたことはどれですか。", choices: ["新しく開墾した土地を永久に私有すること", "都を奈良に移すこと", "和歌を集めること", "役人を能力で選ぶこと"], answer: "新しく開墾した土地を永久に私有すること", explanation: "墾田永年私財法では、新しく開墾した土地の永久私有が認められました。" },
    { type: "choice", question: "墾田永年私財法によって、公地公民はどうなりましたか。", choices: ["新しく開いた土地の私有が認められ、公地公民の原則がくずれていった", "完全に強くなった", "すぐに全国で廃止された", "遣唐使として派遣された"], answer: "新しく開いた土地の私有が認められ、公地公民の原則がくずれていった", explanation: "土地は国家のものという公地公民の考え方が、私有地の拡大によって弱まっていきました。" },
    { type: "choice", question: "正倉院が「シルクロードの終着点」と呼ばれる理由として正しいものはどれですか。", choices: ["唐やインド、西アジアなどの影響を受けた品々が収められているから", "すべて日本だけで作られた品があるから", "平城京の道路が広かったから", "木簡がたくさん見つかったから"], answer: "唐やインド、西アジアなどの影響を受けた品々が収められているから", explanation: "正倉院には、シルクロードを通じた国際色豊かな品々が収められました。" },
    { type: "choice", question: "風土記とはどのような書物ですか。", choices: ["各地の地名、産物、伝説などをまとめた書物", "和歌を集めた書物", "役人の心がまえを示したもの", "仏教の教えをまとめたもの"], answer: "各地の地名、産物、伝説などをまとめた書物", explanation: "風土記は、各地の地名、産物、伝説などをまとめた書物です。" },
    { type: "choice", question: "「743年に出された（　）は、開墾した土地の永久私有を認めた法律である。」に入る語句はどれですか。", choices: ["墾田永年私財法", "大宝律令", "冠位十二階", "十七条の憲法"], answer: "墾田永年私財法", explanation: "743年に出された墾田永年私財法によって、開墾した土地の永久私有が認められました。" },
    { type: "choice", question: "「貴族や寺社は、農民を使って私有地である（　）を増やした。」に入る語句はどれですか。", choices: ["荘園", "国分寺", "班田", "平城京"], answer: "荘園", explanation: "貴族や寺社は私有地である荘園を増やしました。" },
    { type: "choice", question: "大化の改新で整えられた、土地や人民は国家のものとする考え方を何といいますか。", choices: ["公地公民", "墾田永年私財法", "天平文化", "遣唐使"], answer: "公地公民", explanation: "公地公民は、土地や人民は国家のものとする考え方です。" },
    { type: "choice", question: "戸籍にもとづいて人々に田を貸し与えた制度を何といいますか。", choices: ["班田収授法", "墾田永年私財法", "三世一身法", "冠位十二階"], answer: "班田収授法", explanation: "班田収授法は、戸籍にもとづいて人々に田を貸し与えた制度です。" },
    { type: "choice", question: "710年に移された都はどれですか。", choices: ["藤原京", "平城京", "平安京", "長岡京"], answer: "平城京", explanation: "710年に平城京へ都が移されました。" },
    { type: "choice", question: "風土記の内容として正しいものはどれですか。", choices: ["和歌を集めたもの", "地名・産物・伝説をまとめたもの", "役人の心がまえ", "仏教の教え"], answer: "地名・産物・伝説をまとめたもの", explanation: "風土記は、各地の地名、産物、伝説などをまとめた書物です。" },
    { type: "choice", question: "鑑真が建てた寺はどれですか。", choices: ["法隆寺", "東大寺", "唐招提寺", "国分寺"], answer: "唐招提寺", explanation: "鑑真は唐招提寺を建てました。" },
    { type: "choice", question: "正倉院の建築様式はどれですか。", choices: ["寝殿造", "校倉造り", "書院造", "竪穴住居"], answer: "校倉造り", explanation: "正倉院は校倉造りで有名です。" },
    { type: "choice", question: "墾田永年私財法の内容として正しいものはどれですか。", choices: ["開墾した土地の永久私有を認める", "都を移す", "和歌を集める", "唐へ使いを送る"], answer: "開墾した土地の永久私有を認める", explanation: "墾田永年私財法は、新しく開墾した土地の永久私有を認めた法律です。" },
    { type: "choice", question: "阿倍仲麻呂について正しいものはどれですか。", choices: ["唐に渡り、帰国できず唐の皇帝に仕えた", "大仏をつくった", "唐招提寺を建てた", "平城京に都を移した"], answer: "唐に渡り、帰国できず唐の皇帝に仕えた", explanation: "阿倍仲麻呂は唐に渡り、帰国できず唐の皇帝に仕えました。" }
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
      { title: "時代の流れを先に押さえる", body: "旧石器、縄文、弥生、古墳、飛鳥、奈良へと、大きな順番で整理します。" },
      { title: "人物とできごとをセットにする", body: "聖徳太子、大化の改新、聖武天皇、鑑真などは、何をした人かで覚えます。" },
      { title: "都と文化を結びつける", body: "藤原京、平城京、天平文化、東大寺、正倉院などを同じまとまりで確認します。" },
      { title: "年号は代表的なできごとから覚える", body: "593年、645年、701年、710年、741年、752年などを流れの中で見ます。" }
    ],
    flashcards: [
      { front: "旧石器時代", back: "打製石器を使っていた時代です。" },
      { front: "弥生時代", back: "稲作や金属器が広まった時代です。" },
      { front: "聖徳太子", back: "推古天皇を助け、冠位十二階や十七条の憲法に関わりました。" },
      { front: "大化の改新", back: "645年に始まった政治改革です。" },
      { front: "大宝律令", back: "701年につくられた本格的な律令です。" },
      { front: "平城京", back: "710年に元明天皇が移した奈良時代の都です。" }
    ]
  },
  exercise: {
    points: [
      { title: "年表問題は前後関係で判断する", body: "年号だけでなく、飛鳥時代から奈良時代への流れで考えます。" },
      { title: "寺・文化・人物をまとめる", body: "東大寺、国分寺、鑑真、正倉院などは、関係する天皇や文化と結びつけます。" },
      { title: "似た用語を混ぜない", body: "国分寺と国分尼寺、古事記と日本書紀、遣隋使と遣唐使を分けて覚えます。" },
      { title: "演習後は間違えたまとまりに戻る", body: "人物で間違えたら人物カード、年号で間違えたら年表のまとまりを確認します。" }
    ],
    flashcards: [
      { front: "593年", back: "聖徳太子が推古天皇の摂政になったころです。" },
      { front: "645年", back: "大化の改新が始まりました。" },
      { front: "701年", back: "大宝律令がつくられました。" },
      { front: "710年", back: "都が平城京に移されました。" },
      { front: "741年", back: "聖武天皇が国分寺・国分尼寺をつくるよう命じました。" },
      { front: "752年", back: "東大寺の大仏が完成しました。" }
    ]
  }
};

const STUDY_PREP = buildStudyPrep(SHAKAI_TEXT_DATA, SHAKAI_EXERCISE_DATA);
UNITS.unshift(SHAKAI_TEXT_DATA.title, SHAKAI_EXERCISE_DATA.title);
QUESTIONS.push(
  ...buildDataQuestions(SHAKAI_TEXT_DATA, 5000),
  ...buildDataQuestions(SHAKAI_EXERCISE_DATA, 6000)
);

const STORAGE_KEY = "shakai-5-1-history";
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
  return String(text).replace(/\s/g, "").replace(/[。、．.]/g, "").replace(/・/g, "").replace(/／/g, "").trim();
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

function questionsForUnit(unit) {
  if (unit === "まとめテスト") return shuffle(QUESTIONS).slice(0, 20);
  if (unit === "聖徳太子と仏教文化") return QUESTIONS.filter((q) => q.unit === unit || q.unit === "人物問題");
  return QUESTIONS.filter((q) => q.unit === unit);
}

function renderUnits() {
  const history = getHistory();
  historySummary.textContent = history.sessions.length
    ? `前回までの学習: ${history.sessions.length}回 / 復習待ち ${history.wrongIds.length}問`
    : "まだ学習履歴はありません。単元を選んで始めましょう。";

  unitGrid.innerHTML = DISPLAY_UNITS.map((unit) => {
    const total = questionsForUnit(unit).length;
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
  state.list = shuffle(list || questionsForUnit(unit));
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
  const names = { choice: "選択式", fill: "穴埋め式", short: "一問一答" };
  quizProgress.textContent = `${state.index + 1}/${state.list.length}`;
  quizUnit.textContent = `${state.unit} / ${names[type]}`;
  quizQuestion.textContent = type === "fill" ? item.q.replace("何", "____") : item.q;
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
