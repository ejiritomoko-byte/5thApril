const UNITS = [
  "濃度の基本",
  "食塩の重さを求める",
  "食塩水・水の重さを求める",
  "食塩水を混ぜる",
  "食塩を加える・水を蒸発させる",
  "逆算問題",
  "容器問題",
  "くり返し操作",
  "円の周りの長さと面積",
  "おうぎ形の弧・周りの長さ・面積",
  "円周率の考え方",
  "割合・百分率・歩合",
  "分数を使った割合",
  "まとめテスト"
];

function q(id, unit, question, answer, steps = [], choices = null) {
  return { id, unit, question, answer, steps, choices };
}

const QUESTIONS = [
  q(1, "濃度の基本", "食塩水の重さは、水の重さ＋何の重さですか。", "食塩の重さ", ["食塩水の重さ＝水の重さ＋食塩の重さ"]),
  q(2, "濃度の基本", "濃度を求めるとき、食塩の重さを何で割りますか。", "食塩水の重さ", ["濃度＝食塩の重さ÷食塩水の重さ"]),
  q(3, "濃度の基本", "濃度を百分率で表すとき、最後に何をかけますか。", "100", ["濃度（％）＝食塩の重さ÷食塩水の重さ×100"]),
  q(4, "濃度の基本", "食塩の重さを求める式は何ですか。", "食塩水の重さ×濃度", ["食塩の重さ＝食塩水の重さ×濃度", "濃度は％を小数に直して計算します。"]),
  q(5, "濃度の基本", "食塩水の重さを求める式は何ですか。", "食塩の重さ÷濃度", ["食塩水の重さ＝食塩の重さ÷濃度", "濃度は％を小数に直して計算します。"]),
  q(6, "濃度の基本", "7％を小数に直すといくつですか。", "0.07", ["7％＝7÷100＝0.07"]),
  q(7, "濃度の基本", "12％を小数に直すといくつですか。", "0.12", ["12％＝12÷100＝0.12"]),
  q(8, "濃度の基本", "17.6％を小数に直すといくつですか。", "0.176", ["17.6％＝17.6÷100＝0.176"]),
  q(9, "食塩を加える・水を蒸発させる", "水を蒸発させたとき、食塩の重さは変わりますか。", "変わらない", ["水を蒸発させても、食塩の重さは変わらない。"]),
  q(10, "食塩を加える・水を蒸発させる", "食塩を加えたとき、食塩水全体の重さは増えますか。", "増える", ["食塩を加えると、食塩の重さも食塩水全体の重さも増えます。"]),
  q(11, "濃度の基本", "ある量の水に食塩8gをとかして、100gの食塩水を作りました。濃度は何％ですか。", "8％", ["8÷100×100＝8％"]),
  q(12, "濃度の基本", "ある量の水に食塩24gをとかして、150gの食塩水を作りました。濃度は何％ですか。", "16％", ["24÷150×100＝16％"]),
  q(13, "濃度の基本", "230gの水に20gの食塩をとかしました。濃度は何％ですか。", "8％", ["食塩水は230＋20＝250g", "20÷250×100＝8％"]),
  q(14, "濃度の基本", "245gの水に35gの食塩をとかしました。濃度は何％ですか。", "12.5％", ["食塩水は245＋35＝280g", "35÷280×100＝12.5％"]),
  q(15, "濃度の基本", "120gの水に30gの食塩をとかしました。濃度は何％ですか。", "20％", ["食塩水は120＋30＝150g", "30÷150×100＝20％"]),
  q(16, "濃度の基本", "95gの水に5gの食塩をとかしました。濃度は何％ですか。", "5％", ["食塩水は95＋5＝100g", "5÷100×100＝5％"]),
  q(17, "食塩の重さを求める", "18％の食塩水250gには、何gの食塩がとけていますか。", "45g", ["18％＝0.18", "250×0.18＝45g"]),
  q(18, "食塩の重さを求める", "6％の食塩水350gには、何gの食塩がとけていますか。", "21g", ["6％＝0.06", "350×0.06＝21g"]),
  q(19, "食塩の重さを求める", "7％の食塩水300gには、何gの食塩がとけていますか。", "21g", ["7％＝0.07", "300×0.07＝21g"]),
  q(20, "食塩の重さを求める", "4％の食塩水180gには、何gの食塩がとけていますか。", "7.2g", ["4％＝0.04", "180×0.04＝7.2g"]),
  q(21, "食塩の重さを求める", "2％の食塩水300gには、何gの食塩がとけていますか。", "6g", ["2％＝0.02", "300×0.02＝6g"]),
  q(22, "食塩の重さを求める", "10％の食塩水300gには、何gの食塩がとけていますか。", "30g", ["10％＝0.1", "300×0.1＝30g"]),
  q(23, "食塩水・水の重さを求める", "12gの食塩をとかして4％の食塩水を作りました。食塩水は何gできますか。", "300g", ["4％＝0.04", "12÷0.04＝300g"]),
  q(24, "食塩水・水の重さを求める", "84gの食塩をとかして20％の食塩水を作りました。食塩水は何gできますか。", "420g", ["20％＝0.2", "84÷0.2＝420g"]),
  q(25, "食塩水・水の重さを求める", "食塩15gで12％の食塩水を作ります。食塩水は何gできますか。", "125g", ["12％＝0.12", "15÷0.12＝125g"]),
  q(26, "食塩水・水の重さを求める", "食塩15gで12％の食塩水を作ります。水は何g必要ですか。", "110g", ["12％＝0.12", "食塩水は15÷0.12＝125g", "水は125－15＝110g"]),
  q(27, "食塩水・水の重さを求める", "食塩21gで6％の食塩水を作ります。水は何g必要ですか。", "329g", ["6％＝0.06", "食塩水は21÷0.06＝350g", "水は350－21＝329g"]),
  q(28, "食塩水・水の重さを求める", "54gの食塩で12％の食塩水を作りました。食塩水は何gですか。", "450g", ["12％＝0.12", "54÷0.12＝450g"]),
  q(29, "食塩水を混ぜる", "20％の食塩水40gと5％の食塩水80gを混ぜると、何％の食塩水になりますか。", "10％", ["食塩水の重さと食塩の重さを分けて考えます。", "食塩は40×0.2＋80×0.05＝8＋4＝12g", "食塩水は40＋80＝120g", "12÷120×100＝10％"]),
  q(30, "食塩水を混ぜる", "5％の食塩水160gと10％の食塩水340gを混ぜると、何％になりますか。", "8.4％", ["食塩水の重さと食塩の重さを分けて考えます。", "食塩は160×0.05＋340×0.1＝8＋34＝42g", "食塩水は160＋340＝500g", "42÷500×100＝8.4％"]),
  q(31, "食塩水を混ぜる", "12％の食塩水140gと7％の食塩水210gを混ぜると、何％になりますか。", "9％", ["食塩水の重さと食塩の重さを分けて考えます。", "食塩は140×0.12＋210×0.07＝16.8＋14.7＝31.5g", "食塩水は350g", "31.5÷350×100＝9％"]),
  q(32, "食塩水を混ぜる", "7％の食塩水1200gと14％の食塩水200gを混ぜると、何％になりますか。", "8％", ["食塩水の重さと食塩の重さを分けて考えます。", "食塩は1200×0.07＋200×0.14＝84＋28＝112g", "食塩水は1400g", "112÷1400×100＝8％"]),
  q(33, "食塩水を混ぜる", "18％の食塩水100gと8％の食塩水150gを混ぜると、何％になりますか。", "12％", ["食塩水の重さと食塩の重さを分けて考えます。", "食塩は100×0.18＋150×0.08＝18＋12＝30g", "食塩水は250g", "30÷250×100＝12％"]),
  q(34, "食塩水を混ぜる", "6％の食塩水500g、11％の食塩水200g、1％の食塩水200gを混ぜると、何％になりますか。", "6％", ["食塩水の重さと食塩の重さを分けて考えます。", "食塩は500×0.06＋200×0.11＋200×0.01＝30＋22＋2＝54g", "食塩水は900g", "54÷900×100＝6％"]),
  q(35, "逆算問題", "6％の食塩水260gに、別の食塩水を混ぜると、9％の食塩水320gができました。混ぜた食塩水の濃度は何％ですか。", "22％", ["できた食塩は320×0.09＝28.8g", "もとの食塩は260×0.06＝15.6g", "混ぜた食塩水は320－260＝60g", "食塩は28.8－15.6＝13.2g", "13.2÷60×100＝22％"]),
  q(36, "逆算問題", "4％の食塩水80gに、別の食塩水を混ぜると、13％の食塩水200gができました。混ぜた食塩水の濃度は何％ですか。", "19％", ["できた食塩は200×0.13＝26g", "もとの食塩は80×0.04＝3.2g", "混ぜた食塩水は120g", "食塩は26－3.2＝22.8g", "22.8÷120×100＝19％"]),
  q(37, "逆算問題", "ある食塩水30gに8％の食塩水60gを加えると、7％の食塩水ができました。最初の食塩水の濃度は何％ですか。", "5％", ["全体は90g、食塩は90×0.07＝6.3g", "加えた食塩は60×0.08＝4.8g", "最初の食塩は6.3－4.8＝1.5g", "1.5÷30×100＝5％"]),
  q(38, "逆算問題", "ある食塩水100gに20％の食塩水を加えると、16％の食塩水200gができました。最初の食塩水の濃度は何％ですか。", "12％", ["加えた20％食塩水は200－100＝100g", "全体の食塩は200×0.16＝32g", "加えた食塩は100×0.2＝20g", "最初の食塩は32－20＝12g", "12÷100×100＝12％"]),
  q(39, "逆算問題", "8％の食塩水400gと12％の食塩水300gに、ある濃度の食塩水100gを加えると9％になりました。最後に混ぜた食塩水の濃度は何％ですか。", "4％", ["全体は800g、食塩は800×0.09＝72g", "先の2つの食塩は400×0.08＋300×0.12＝32＋36＝68g", "最後の食塩は72－68＝4g", "4÷100×100＝4％"]),
  q(40, "逆算問題", "ある濃度の食塩水500gに食塩10gを加え、水135gを蒸発させると16％になりました。もとの濃度は何％ですか。", "10％", ["水を蒸発させても、食塩の重さは変わらない。", "最後の食塩水は500＋10－135＝375g", "最後の食塩は375×0.16＝60g", "もとの食塩は60－10＝50g", "50÷500×100＝10％"]),
  q(41, "逆算問題", "15％の食塩水300gから水80gが蒸発しました。そこにある濃度の食塩水100gを入れると、再び15％になりました。加えた食塩水の濃度は何％ですか。", "3％", ["水を蒸発させても、食塩の重さは変わらない。", "もとの食塩は300×0.15＝45g", "最後の食塩水は300－80＋100＝320g", "最後の食塩は320×0.15＝48g", "加えた食塩は48－45＝3g", "3÷100×100＝3％"]),
  q(42, "食塩を加える・水を蒸発させる", "2％の食塩水300gに、食塩36gを加えました。食塩水は何gになりますか。", "336g", ["食塩を加えると全体の重さも増えます。", "300＋36＝336g"]),
  q(43, "食塩を加える・水を蒸発させる", "2％の食塩水300gに、食塩36gを加えました。食塩は全部で何gですか。", "42g", ["2％＝0.02", "もとの食塩は300×0.02＝6g", "6＋36＝42g"]),
  q(44, "食塩を加える・水を蒸発させる", "2％の食塩水300gに、食塩36gを加えました。濃度は何％ですか。", "12.5％", ["新しい食塩は42g", "新しい食塩水は336g", "42÷336×100＝12.5％"]),
  q(45, "食塩を加える・水を蒸発させる", "18％の食塩水250gから水70gを蒸発させました。残った食塩水は何gですか。", "180g", ["水を蒸発させても、食塩の重さは変わらない。", "食塩水は250－70＝180g"]),
  q(46, "食塩を加える・水を蒸発させる", "18％の食塩水250gから水70gを蒸発させました。残った食塩は何gですか。", "45g", ["水を蒸発させても、食塩の重さは変わらない。", "18％＝0.18", "250×0.18＝45g"]),
  q(47, "食塩を加える・水を蒸発させる", "18％の食塩水250gから水70gを蒸発させました。濃度は何％ですか。", "25％", ["水を蒸発させても、食塩の重さは変わらない。", "食塩は250×0.18＝45g", "残った食塩水は180g", "45÷180×100＝25％"]),
  q(48, "食塩を加える・水を蒸発させる", "9％の食塩水400gに食塩8gを加えた後、水を蒸発させて17.6％にしました。水を何g蒸発させましたか。", "158g", ["水を蒸発させても、食塩の重さは変わらない。", "もとの食塩は400×0.09＝36g", "加えた後の食塩は36＋8＝44g", "17.6％＝0.176", "最後の食塩水は44÷0.176＝250g", "加えた直後は408gなので、408－250＝158g"]),
  q(49, "食塩を加える・水を蒸発させる", "12％の食塩水200gから水が蒸発しました。そこに6％の食塩水200gを入れると、再び12％になりました。水は何g蒸発しましたか。", "100g", ["水を蒸発させても、食塩の重さは変わらない。", "もとの食塩は200×0.12＝24g", "加えた食塩は200×0.06＝12g", "最後の食塩は36g", "12％なので最後の食塩水は36÷0.12＝300g", "蒸発後の食塩水は300－200＝100g", "200－100＝100g"]),
  q(50, "食塩を加える・水を蒸発させる", "273gの水に食塩を加えて2.5％の食塩水を作りました。さらに食塩20gを加えると、濃度は何％になりますか。", "9％", ["最初の食塩を□gとすると、□÷(273＋□)=0.025", "□＝7g", "さらに20g加えると食塩は27g、食塩水は300g", "27÷300×100＝9％"]),
  q(51, "まとめテスト", "20℃の水100gに砂糖をとかせるだけとかすと、204gとけました。この砂糖水の濃度は何％ですか。小数第1位まで。", "67.1％", ["砂糖水は100＋204＝304g", "204÷304×100＝67.1％"]),
  q(52, "まとめテスト", "60℃の水100gに砂糖をとかせるだけとかすと、289gとけました。この砂糖水の濃度は何％ですか。小数第1位まで。", "74.3％", ["砂糖水は100＋289＝389g", "289÷389×100＝74.3％"]),
  q(53, "容器問題", "容器Aに5％の食塩水400g、容器Bに2％の食塩水500g、容器Cに10％の食塩水600gがあります。CをAとBに分けると、AとBの濃度が同じになりました。できた食塩水の濃度は何％ですか。", "6％", ["全体で考えます。", "食塩は400×0.05＋500×0.02＋600×0.1＝20＋10＋60＝90g", "食塩水は400＋500＋600＝1500g", "90÷1500×100＝6％"]),
  q(54, "容器問題", "容器Aに6％の食塩水300g、容器Bにある濃度の食塩水400g、容器Cに12％の食塩水100gがあります。CをAとBに分けると、AとBの濃度がどちらも7％になりました。もとのBの濃度は何％ですか。", "6.5％", ["最後は全体で7％です。", "全体は800g、食塩は800×0.07＝56g", "Aの食塩は300×0.06＝18g、Cの食塩は100×0.12＝12g", "Bの食塩は56－18－12＝26g", "26÷400×100＝6.5％"]),
  q(55, "くり返し操作", "8％の食塩水200gから50gを捨て、50gの水を入れました。濃度は何％になりますか。", "6％", ["50gは200gの4分の1なので、食塩も4分の1減ります。", "食塩は200×0.08＝16g", "残る食塩は16×3/4＝12g", "水を入れて全体は200g", "12÷200×100＝6％"]),
  q(56, "くり返し操作", "上の操作では、食塩の重さはもとの何分のいくつになりますか。", "4分の3", ["50gを捨てるのは200gの4分の1です。", "残るのは1－1/4＝4分の3です。"]),
  q(57, "くり返し操作", "8％の食塩水200gで同じ操作をくり返すと、濃度が初めて4％以下になるのは何回目ですか。", "3回目", ["1回で濃度は4分の3倍になります。", "1回目：8×3/4＝6％", "2回目：6×3/4＝4.5％", "3回目：4.5×3/4＝3.375％"]),
  q(58, "くり返し操作", "10％の食塩水300gから60gを捨て、60gの水を入れました。濃度は何％になりますか。", "8％", ["60gは300gの5分の1なので、食塩も5分の1減ります。", "残る食塩は5分の4", "10×4/5＝8％"]),
  q(59, "くり返し操作", "10％の食塩水300gで同じ操作をくり返すと、濃度が初めて5％以下になるのは何回目ですか。", "4回目", ["1回で濃度は5分の4倍になります。", "1回目：10×4/5＝8％", "2回目：8×4/5＝6.4％", "3回目：6.4×4/5＝5.12％", "4回目：5.12×4/5＝4.096％"])
];

QUESTIONS.push(
  q(101, "円の周りの長さと面積", "半径12cmの円があります。周りの長さは何cmですか。円周率は3.14とします。", "75.36cm", ["円周＝半径×2×3.14", "12×2×3.14＝75.36cm"]),
  q(102, "円の周りの長さと面積", "半径12cmの円があります。面積は何cm²ですか。円周率は3.14とします。", "452.16cm²", ["円の面積＝半径×半径×3.14", "12×12×3.14＝452.16cm²"]),
  q(103, "おうぎ形の弧・周りの長さ・面積", "半径8cm、中心角135度のおうぎ形があります。弧の長さは何cmですか。", "18.84cm", ["弧の長さ＝半径×2×3.14×中心角÷360", "8×2×3.14×135÷360＝18.84cm"]),
  q(104, "おうぎ形の弧・周りの長さ・面積", "半径8cm、中心角135度のおうぎ形があります。周りの長さは何cmですか。", "34.84cm", ["おうぎ形の周りの長さは、弧の長さだけでなく半径2本分を足します。", "弧18.84＋半径8＋半径8＝34.84cm"]),
  q(105, "おうぎ形の弧・周りの長さ・面積", "半径8cm、中心角135度のおうぎ形があります。面積は何cm²ですか。", "75.36cm²", ["おうぎ形の面積＝円の面積×中心角÷360", "8×8×3.14×135÷360＝75.36cm²"]),
  q(106, "おうぎ形の弧・周りの長さ・面積", "中心角160度のおうぎ形の面積が113.04cm²でした。半径は何cmですか。", "9cm", ["半径×半径×3.14×160÷360＝113.04", "半径×半径＝81", "半径は9cm"]),
  q(107, "おうぎ形の弧・周りの長さ・面積", "1辺4cm、対角線5.66cmの正方形とおうぎ形を組み合わせた図形で、色をつけた部分の周りの長さの和は何cmですか。", "22.64cm", ["対角線5.66cmが4本分です。", "5.66×4＝22.64cm"]),
  q(108, "円周率の考え方", "円周率とは、円の周りの長さが何の長さの何倍かを表す数ですか。", "直径", ["円周率＝円周÷直径です。"], ["半径", "直径", "面積", "中心角"]),
  q(109, "円周率の考え方", "半径1cmの円の直径は何cmですか。", "2cm", ["直径＝半径×2", "1×2＝2cm"]),
  q(110, "円周率の考え方", "半径1cmの円の内側にある正六角形の1辺が1cmのとき、その正六角形の周りの長さは何cmですか。", "6cm", ["正六角形は辺が6本あります。", "1×6＝6cm"]),
  q(111, "円周率の考え方", "半径1cmの円で、内側の正六角形の周りの長さから円周率を考えると、円周率は何より大きいですか。", "3", ["直径は2cmです。", "6÷2＝3", "円周は内側の正六角形より長いので、円周率は3より大きいです。"]),
  q(112, "円周率の考え方", "半径1cmの円で、外側の正六角形の1辺が1.155cmのとき、その周りの長さは何cmですか。", "6.93cm", ["1.155×6＝6.93cm"]),
  q(113, "円周率の考え方", "半径1cmの円で、外側の正六角形の1辺が1.155cmのとき、円周率は何より小さいですか。", "3.465", ["直径は2cmです。", "6.93÷2＝3.465", "円周は外側の正六角形より短いので、円周率は3.465より小さいです。"]),
  q(114, "円周率の考え方", "半径1cmの円で、内側と外側の正六角形を使うと、円周率の範囲はどうなりますか。", "3＜円周率＜3.465", ["内側の正六角形の周りの長さ＜円周＜外側の正六角形の周りの長さです。"]),
  q(115, "割合・百分率・歩合", "小数で表された割合0.724を歩合で表しなさい。", "7割2分4厘", ["0.1が1割、0.01が1分、0.001が1厘です。", "0.724＝7割2分4厘"]),
  q(116, "割合・百分率・歩合", "分数3/4を百分率で表しなさい。", "75％", ["3÷4＝0.75", "0.75×100＝75％"]),
  q(117, "割合・百分率・歩合", "30人のクラスで21人がめがねをかけています。めがねをかけている生徒の割合を小数で表しなさい。", "0.7", ["もとにする量はクラス全体の30人です。", "21÷30＝0.7"]),
  q(118, "分数を使った割合", "2000円の2/5を使いました。使った金額は何円ですか。", "800円", ["もとにする量は2000円です。", "2000×2/5＝800円"]),
  q(119, "分数を使った割合", "3mのテープがあります。Aさんが全体の1/6、Bさんが1/5、Cさんが1/4の長さをもらいました。残りのテープの割合は何ですか。", "23/60", ["全体を1として考えます。", "1－1/6－1/5－1/4", "＝60/60－10/60－12/60－15/60", "＝23/60"]),
  q(120, "分数を使った割合", "あるクラスの男子は全体の1/2よりも1人多く、16人います。このクラスの女子は何人ですか。", "14人", ["全体を1として考えます。", "男子16人は全体の半分より1人多いので、半分は15人です。", "全体は30人、女子は30－16＝14人"]),
  q(121, "分数を使った割合", "えなさんは何円か持って買い物に行きました。最初に1/5でふで箱を買い、残りの1/3で色ペンのセットを買ったところ、1600円残りました。最初に持っていたお金は何円ですか。", "3000円", ["全体を1として考えます。", "最初に1/5を使うので残りは4/5", "その残りの1/3を使うので、残るのは4/5×2/3＝8/15", "8/15が1600円なので、1600÷8/15＝3000円"]),
  q(122, "円の周りの長さと面積", "半径10cmの円の周りの長さは何cmですか。円周率は3.14とします。", "62.8cm", ["10×2×3.14＝62.8cm"]),
  q(123, "円の周りの長さと面積", "半径10cmの円の面積は何cm²ですか。", "314cm²", ["10×10×3.14＝314cm²"]),
  q(124, "おうぎ形の弧・周りの長さ・面積", "半径6cm、中心角90度のおうぎ形の弧の長さは何cmですか。", "9.42cm", ["6×2×3.14×90÷360＝9.42cm"]),
  q(125, "おうぎ形の弧・周りの長さ・面積", "半径6cm、中心角90度のおうぎ形の周りの長さは何cmですか。", "21.42cm", ["おうぎ形の周りの長さは、弧の長さだけでなく半径2本分を足します。", "弧9.42＋半径6＋半径6＝21.42cm"]),
  q(126, "おうぎ形の弧・周りの長さ・面積", "半径6cm、中心角90度のおうぎ形の面積は何cm²ですか。", "28.26cm²", ["6×6×3.14×90÷360＝28.26cm²"]),
  q(127, "割合・百分率・歩合", "0.35を百分率で表しなさい。", "35％", ["小数を百分率に直すときは100をかけます。", "0.35×100＝35％"]),
  q(128, "割合・百分率・歩合", "0.35を歩合で表しなさい。", "3割5分", ["0.1が1割、0.01が1分です。", "0.35＝3割5分"]),
  q(129, "割合・百分率・歩合", "65％を小数で表しなさい。", "0.65", ["百分率を小数に直すときは100で割ります。", "65％＝0.65"]),
  q(130, "割合・百分率・歩合", "2割4分を小数で表しなさい。", "0.24", ["2割＝0.2、4分＝0.04", "0.2＋0.04＝0.24"]),
  q(131, "割合・百分率・歩合", "5/8を百分率で表しなさい。", "62.5％", ["5÷8＝0.625", "0.625×100＝62.5％"]),
  q(132, "割合・百分率・歩合", "40人中28人の割合を小数で表しなさい。", "0.7", ["もとにする量は全体の40人です。", "28÷40＝0.7"]),
  q(133, "分数を使った割合", "2400円の3/8はいくらですか。", "900円", ["もとにする量は2400円です。", "2400×3/8＝900円"]),
  q(134, "分数を使った割合", "全体の1/4と1/3を使いました。残りの割合は何ですか。", "5/12", ["全体を1として考えます。", "1－1/4－1/3＝12/12－3/12－4/12＝5/12"]),
  q(135, "分数を使った割合", "ある数の2/5が80です。ある数はいくつですか。", "200", ["全体を1として考えます。", "2/5が80なので、80÷2/5＝200"]),
  q(136, "分数を使った割合", "あるお金の3/4が1500円です。もとのお金は何円ですか。", "2000円", ["全体を1として考えます。", "3/4が1500円なので、1500÷3/4＝2000円"])
);

const SANSU_TEXT_DATA = {
  title: "算数テキスト分：濃さ",
  overview: [
    "今回の算数テキスト分では、食塩水の濃さを学習します。",
    "濃度は、食塩水全体の中に食塩がどれだけ入っているかを表す割合です。",
    "基本公式は、濃度＝食塩の重さ÷食塩水の重さ×100です。",
    "食塩水の重さは、水の重さと食塩の重さを足したものです。水の重さだけを分母にしないように注意します。",
    "濃度から食塩の重さを求めるときは、食塩水の重さ×濃度で計算します。このとき、7％は0.07のように小数に直します。",
    "食塩水を混ぜる問題では、食塩水全体の重さと食塩の重さを別々に合計します。",
    "食塩を加える問題では、食塩の重さも食塩水全体の重さも増えます。",
    "水を蒸発させる問題では、水だけが減り、食塩の重さは変わりません。",
    "一部を捨てて水を入れる問題では、食塩水を捨てた割合と同じ割合で、食塩も減ります。"
  ],
  cards: [
    { front: "食塩水の重さを求める式は？", back: "食塩水の重さ＝水の重さ＋食塩の重さ。" },
    { front: "濃度を求める式は？", back: "濃度＝食塩の重さ÷食塩水の重さ×100。" },
    { front: "食塩の重さを求める式は？", back: "食塩の重さ＝食塩水の重さ×濃度。濃度は小数に直して計算する。" },
    { front: "食塩水全体の重さを求める式は？", back: "食塩水の重さ＝食塩の重さ÷濃度。濃度は小数に直す。" },
    { front: "水の重さを求める式は？", back: "水の重さ＝食塩水の重さ－食塩の重さ。" },
    { front: "7％を小数に直すと？", back: "0.07。" },
    { front: "12％を小数に直すと？", back: "0.12。" },
    { front: "17.6％を小数に直すと？", back: "0.176。" },
    { front: "濃度を求めるときの分母は？", back: "食塩水全体の重さ。水の重さではない。" },
    { front: "食塩水を混ぜる問題で合計するものは？", back: "食塩水全体の重さと、食塩の重さをそれぞれ合計する。" },
    { front: "食塩を加えると、食塩水全体の重さはどうなる？", back: "加えた食塩の分だけ増える。" },
    { front: "水を蒸発させると、食塩の重さはどうなる？", back: "変わらない。水だけが減る。" },
    { front: "食塩水を一部捨てると、食塩はどうなる？", back: "捨てた食塩水の割合と同じ割合で、食塩も減る。" },
    { front: "8％の食塩水200gから50g捨てると、残る割合は？", back: "150g残るので、全体の4分の3が残る。食塩も4分の3残る。" }
  ],
  quizzes: [
    { type: "choice", question: "食塩水の重さは、水の重さと何の重さを足したものですか。", choices: ["食塩の重さ", "容器の重さ", "蒸発した水の重さ", "濃度"], answer: "食塩の重さ", explanation: "食塩水の重さ＝水の重さ＋食塩の重さです。" },
    { type: "choice", question: "濃度を求めるとき、食塩の重さを何で割りますか。", choices: ["水の重さ", "食塩水の重さ", "食塩の重さ", "容器の重さ"], answer: "食塩水の重さ", explanation: "濃度は、食塩の重さ÷食塩水の重さ×100で求めます。" },
    { type: "choice", question: "濃度を百分率で表すとき、最後に何をかけますか。", choices: ["10", "100", "0.1", "0.01"], answer: "100", explanation: "割合を百分率にするために100をかけます。" },
    { type: "choice", question: "7％を小数に直すといくつですか。", choices: ["0.7", "0.07", "0.007", "7"], answer: "0.07", explanation: "7％＝7÷100＝0.07です。" },
    { type: "choice", question: "12％を小数に直すといくつですか。", choices: ["1.2", "0.12", "0.012", "12"], answer: "0.12", explanation: "12％＝12÷100＝0.12です。" },
    { type: "choice", question: "17.6％を小数に直すといくつですか。", choices: ["1.76", "0.176", "0.0176", "17.6"], answer: "0.176", explanation: "17.6％＝17.6÷100＝0.176です。" },
    { type: "input", question: "ある量の水に食塩8gをとかして、100gの食塩水を作りました。濃度は何％ですか。", answer: "8％", explanation: "8÷100×100＝8％です。" },
    { type: "input", question: "ある量の水に食塩24gをとかして、150gの食塩水を作りました。濃度は何％ですか。", answer: "16％", explanation: "24÷150×100＝16％です。" },
    { type: "input", question: "230gの水に20gの食塩をとかしました。濃度は何％ですか。", answer: "8％", explanation: "食塩水全体は230＋20＝250g。20÷250×100＝8％です。" },
    { type: "input", question: "245gの水に35gの食塩をとかしました。濃度は何％ですか。", answer: "12.5％", explanation: "食塩水全体は245＋35＝280g。35÷280×100＝12.5％です。" },
    { type: "input", question: "120gの水に30gの食塩をとかしました。濃度は何％ですか。", answer: "20％", explanation: "食塩水全体は120＋30＝150g。30÷150×100＝20％です。" },
    { type: "input", question: "95gの水に5gの食塩をとかしました。濃度は何％ですか。", answer: "5％", explanation: "食塩水全体は95＋5＝100g。5÷100×100＝5％です。" },
    { type: "input", question: "18％の食塩水250gには、何gの食塩がとけていますか。", answer: "45g", explanation: "18％＝0.18なので、250×0.18＝45gです。" },
    { type: "input", question: "6％の食塩水350gには、何gの食塩がとけていますか。", answer: "21g", explanation: "6％＝0.06なので、350×0.06＝21gです。" },
    { type: "input", question: "7％の食塩水300gには、何gの食塩がとけていますか。", answer: "21g", explanation: "7％＝0.07なので、300×0.07＝21gです。" },
    { type: "input", question: "4％の食塩水180gには、何gの食塩がとけていますか。", answer: "7.2g", explanation: "4％＝0.04なので、180×0.04＝7.2gです。" },
    { type: "input", question: "2％の食塩水300gには、何gの食塩がとけていますか。", answer: "6g", explanation: "2％＝0.02なので、300×0.02＝6gです。" },
    { type: "input", question: "10％の食塩水300gには、何gの食塩がとけていますか。", answer: "30g", explanation: "10％＝0.1なので、300×0.1＝30gです。" },
    { type: "input", question: "12gの食塩をとかして4％の食塩水を作りました。食塩水は何gできますか。", answer: "300g", explanation: "4％＝0.04なので、12÷0.04＝300gです。" },
    { type: "input", question: "84gの食塩をとかして20％の食塩水を作りました。食塩水は何gできますか。", answer: "420g", explanation: "20％＝0.2なので、84÷0.2＝420gです。" },
    { type: "input", question: "食塩15gで12％の食塩水を作ります。食塩水は何gできますか。", answer: "125g", explanation: "12％＝0.12なので、15÷0.12＝125gです。" },
    { type: "input", question: "食塩15gで12％の食塩水を作ります。水は何g必要ですか。", answer: "110g", explanation: "食塩水全体は15÷0.12＝125g。水は125－15＝110gです。" },
    { type: "input", question: "食塩21gで6％の食塩水を作ります。水は何g必要ですか。", answer: "329g", explanation: "食塩水全体は21÷0.06＝350g。水は350－21＝329gです。" },
    { type: "input", question: "54gの食塩で12％の食塩水を作りました。食塩水は何gですか。", answer: "450g", explanation: "12％＝0.12なので、54÷0.12＝450gです。" },
    { type: "input", question: "20％の食塩水40gと5％の食塩水80gを混ぜると、何％の食塩水になりますか。", answer: "10％", explanation: "食塩は40×0.2＝8g、80×0.05＝4g。合計12g。食塩水全体は120g。12÷120×100＝10％です。" },
    { type: "input", question: "5％の食塩水160gと10％の食塩水340gを混ぜると、何％になりますか。", answer: "8.4％", explanation: "食塩は160×0.05＝8g、340×0.1＝34g。合計42g。食塩水全体は500g。42÷500×100＝8.4％です。" },
    { type: "input", question: "12％の食塩水140gと7％の食塩水210gを混ぜると、何％になりますか。", answer: "9％", explanation: "食塩は140×0.12＝16.8g、210×0.07＝14.7g。合計31.5g。食塩水全体は350g。31.5÷350×100＝9％です。" },
    { type: "input", question: "7％の食塩水1200gと14％の食塩水200gを混ぜると、何％になりますか。", answer: "8％", explanation: "食塩は1200×0.07＝84g、200×0.14＝28g。合計112g。食塩水全体は1400g。112÷1400×100＝8％です。" },
    { type: "input", question: "18％の食塩水100gと8％の食塩水150gを混ぜると、何％になりますか。", answer: "12％", explanation: "食塩は100×0.18＝18g、150×0.08＝12g。合計30g。食塩水全体は250g。30÷250×100＝12％です。" },
    { type: "input", question: "6％の食塩水500g、11％の食塩水200g、1％の食塩水200gを混ぜると、何％になりますか。", answer: "6％", explanation: "食塩は30g、22g、2gで合計54g。食塩水全体は900g。54÷900×100＝6％です。" },
    { type: "input", question: "2％の食塩水300gに、食塩36gを加えました。食塩水は何gになりますか。", answer: "336g", explanation: "食塩を36g加えるので、食塩水全体も300＋36＝336gになります。" },
    { type: "input", question: "2％の食塩水300gに、食塩36gを加えました。食塩は全部で何gですか。", answer: "42g", explanation: "もとの食塩は300×0.02＝6g。36g加えるので、6＋36＝42gです。" },
    { type: "input", question: "2％の食塩水300gに、食塩36gを加えました。濃度は何％ですか。", answer: "12.5％", explanation: "食塩は42g、食塩水全体は336g。42÷336×100＝12.5％です。" },
    { type: "input", question: "18％の食塩水250gから水70gを蒸発させました。残った食塩水は何gですか。", answer: "180g", explanation: "水70gだけが減るので、250－70＝180gです。" },
    { type: "input", question: "18％の食塩水250gから水70gを蒸発させました。残った食塩は何gですか。", answer: "45g", explanation: "食塩は蒸発しません。もとの食塩は250×0.18＝45gです。" },
    { type: "input", question: "18％の食塩水250gから水70gを蒸発させました。濃度は何％ですか。", answer: "25％", explanation: "食塩45g、残った食塩水180g。45÷180×100＝25％です。" },
    { type: "input", question: "8％の食塩水200gから50gを捨て、50gの水を入れました。濃度は何％になりますか。", answer: "6％", explanation: "50gは200gの4分の1なので、食塩も4分の1減ります。もとの食塩16gの4分の3は12g。12÷200×100＝6％です。" },
    { type: "input", question: "8％の食塩水200gから50gを捨て、50gの水を入れる操作では、食塩の重さはもとの何分のいくつになりますか。", answer: "4分の3", explanation: "200gのうち50gを捨てるので、残るのは150g。150÷200＝4分の3です。" },
    { type: "input", question: "8％の食塩水200gで、50g捨てて50gの水を入れる操作をくり返すと、濃度が初めて4％以下になるのは何回目ですか。", answer: "3回目", explanation: "濃度は毎回4分の3倍になります。8％→6％→4.5％→3.375％なので、3回目です。" },
    { type: "input", question: "20℃の水100gに砂糖をとかせるだけとかすと、204gとけました。この砂糖水の濃度は何％ですか。小数第1位まで答えなさい。", answer: "67.1％", explanation: "砂糖水全体は100＋204＝304g。204÷304×100＝67.1％です。" },
    { type: "input", question: "60℃の水100gに砂糖をとかせるだけとかすと、289gとけました。この砂糖水の濃度は何％ですか。小数第1位まで答えなさい。", answer: "74.3％", explanation: "砂糖水全体は100＋289＝389g。289÷389×100＝74.3％です。" }
  ]
};

const SANSU_EXERCISE_DATA = {
  title: "算数演習分：円・おうぎ形・割合",
  overview: [
    "今回の算数演習分では、円とおうぎ形、円周率、割合・百分率・歩合、分数を使った割合の文章題を学習します。",
    "円の周りの長さは、直径×円周率、または半径×2×3.14で求めます。",
    "円の面積は、半径×半径×3.14で求めます。",
    "おうぎ形では、中心角が円全体の360度のうちどれだけかを考えます。",
    "おうぎ形の弧の長さは、円周×中心角÷360で求めます。",
    "おうぎ形の面積は、円の面積×中心角÷360で求めます。",
    "おうぎ形の周りの長さは、弧の長さに半径2本分を足します。",
    "円周率は、円周÷直径で求めます。",
    "割合では、小数・百分率・歩合を行き来できるようにします。0.724は72.4％、7割2分4厘です。",
    "分数を使った割合の文章題では、全体を1として考え、使った分を引いて残りを求めます。"
  ],
  cards: [
    {
      front: "円の周りの長さを求める式は？",
      back: "円周＝直径×円周率。半径を使うなら、半径×2×3.14。"
    },
    {
      front: "円の面積を求める式は？",
      back: "円の面積＝半径×半径×3.14。"
    },
    {
      front: "おうぎ形の弧の長さを求める式は？",
      back: "弧の長さ＝円周×中心角÷360。"
    },
    {
      front: "おうぎ形の面積を求める式は？",
      back: "おうぎ形の面積＝円の面積×中心角÷360。"
    },
    {
      front: "おうぎ形の周りの長さを求めるときに足すものは？",
      back: "弧の長さ＋半径＋半径。半径2本分を忘れない。"
    },
    {
      front: "円周率を求める式は？",
      back: "円周率＝円周÷直径。"
    },
    {
      front: "半径1cmの円の直径は？",
      back: "2cm。直径は半径の2倍。"
    },
    {
      front: "0.724を百分率で表すと？",
      back: "72.4％。"
    },
    {
      front: "0.724を歩合で表すと？",
      back: "7割2分4厘。"
    },
    {
      front: "3/4を小数で表すと？",
      back: "0.75。"
    },
    {
      front: "3/4を百分率で表すと？",
      back: "75％。"
    },
    {
      front: "2000円の2/5は？",
      back: "2000×2/5＝800円。"
    },
    {
      front: "割合の文章題で、全部を何として考える？",
      back: "全部を1として考える。"
    },
    {
      front: "残りの割合を求める式は？",
      back: "残り＝1－使った割合。"
    }
  ],
  quizzes: [
    {
      type: "input",
      question: "半径12cmの円があります。周りの長さは何cmですか。円周率は3.14とします。",
      answer: "75.36cm",
      explanation: "円周＝半径×2×3.14なので、12×2×3.14＝75.36cmです。"
    },
    {
      type: "input",
      question: "半径12cmの円があります。面積は何cm²ですか。円周率は3.14とします。",
      answer: "452.16cm²",
      explanation: "円の面積＝半径×半径×3.14なので、12×12×3.14＝452.16cm²です。"
    },
    {
      type: "input",
      question: "半径8cm、中心角135度のおうぎ形があります。弧の長さは何cmですか。円周率は3.14とします。",
      answer: "18.84cm",
      explanation: "円周は8×2×3.14＝50.24cm。弧の長さは50.24×135÷360＝18.84cmです。"
    },
    {
      type: "input",
      question: "半径8cm、中心角135度のおうぎ形があります。周りの長さは何cmですか。円周率は3.14とします。",
      answer: "34.84cm",
      explanation: "弧の長さ18.84cmに、半径2本分の8＋8を足します。18.84＋16＝34.84cmです。"
    },
    {
      type: "input",
      question: "半径8cm、中心角135度のおうぎ形があります。面積は何cm²ですか。円周率は3.14とします。",
      answer: "75.36cm²",
      explanation: "円の面積は8×8×3.14＝200.96cm²。おうぎ形は200.96×135÷360＝75.36cm²です。"
    },
    {
      type: "input",
      question: "中心角160度のおうぎ形の面積が113.04cm²でした。円周率を3.14とすると、半径は何cmですか。",
      answer: "9cm",
      explanation: "半径×半径×3.14×160÷360＝113.04。半径×半径＝81なので、半径は9cmです。"
    },
    {
      type: "choice",
      question: "円周率とは、円の周りの長さが何の長さの何倍かを表す数ですか。",
      choices: ["半径", "直径", "面積", "中心角"],
      answer: "直径",
      explanation: "円周率＝円周÷直径です。"
    },
    {
      type: "input",
      question: "半径1cmの円の直径は何cmですか。",
      answer: "2cm",
      explanation: "直径は半径の2倍なので、1×2＝2cmです。"
    },
    {
      type: "input",
      question: "半径1cmの円の内側にある正六角形の1辺が1cmのとき、その正六角形の周りの長さは何cmですか。",
      answer: "6cm",
      explanation: "正六角形は6辺あるので、1×6＝6cmです。"
    },
    {
      type: "input",
      question: "半径1cmの円で、内側の正六角形の周りの長さから考えると、円周率は何より大きいですか。",
      answer: "3",
      explanation: "内側の正六角形の周りの長さは6cm、直径は2cmなので、6÷2＝3。円周は内側の正六角形より長いので、円周率は3より大きいです。"
    },
    {
      type: "input",
      question: "半径1cmの円で、外側の正六角形の1辺が1.155cmのとき、その周りの長さは何cmですか。",
      answer: "6.93cm",
      explanation: "1.155×6＝6.93cmです。"
    },
    {
      type: "input",
      question: "半径1cmの円で、外側の正六角形の1辺が1.155cmのとき、円周率は何より小さいですか。",
      answer: "3.465",
      explanation: "外側の正六角形の周りの長さは6.93cm、直径は2cmなので、6.93÷2＝3.465です。"
    },
    {
      type: "input",
      question: "半径1cmの円で、内側と外側の正六角形を使うと、円周率の範囲はどうなりますか。",
      answer: "3＜円周率＜3.465",
      explanation: "円周は内側の正六角形より長く、外側の正六角形より短いので、3＜円周率＜3.465です。"
    },
    {
      type: "input",
      question: "小数で表された割合0.724を百分率で表しなさい。",
      answer: "72.4％",
      explanation: "0.724×100＝72.4％です。"
    },
    {
      type: "input",
      question: "小数で表された割合0.724を歩合で表しなさい。",
      answer: "7割2分4厘",
      explanation: "0.1が1割、0.01が1分、0.001が1厘なので、0.724＝7割2分4厘です。"
    },
    {
      type: "input",
      question: "分数3/4を小数で表しなさい。",
      answer: "0.75",
      explanation: "3÷4＝0.75です。"
    },
    {
      type: "input",
      question: "分数3/4を百分率で表しなさい。",
      answer: "75％",
      explanation: "3÷4＝0.75、0.75×100＝75％です。"
    },
    {
      type: "input",
      question: "30人のクラスで21人がめがねをかけています。めがねをかけている生徒の割合を小数で表しなさい。",
      answer: "0.7",
      explanation: "21÷30＝0.7です。"
    },
    {
      type: "input",
      question: "2000円の2/5を使いました。使った金額は何円ですか。",
      answer: "800円",
      explanation: "2000×2/5＝800円です。"
    },
    {
      type: "input",
      question: "3mのテープがあります。Aさんが全体の1/6、Bさんが1/5、Cさんが1/4の長さをもらいました。残りのテープの割合は何ですか。",
      answer: "23/60",
      explanation: "1－1/6－1/5－1/4＝60/60－10/60－12/60－15/60＝23/60です。"
    },
    {
      type: "input",
      question: "あるクラスの男子は全体の1/2よりも1人多く、16人います。このクラスの女子は何人ですか。",
      answer: "14人",
      explanation: "男子16人は全体の半分より1人多いので、全体の半分は15人です。全体は30人、女子は30－16＝14人です。"
    },
    {
      type: "input",
      question: "えなさんは何円か持って買い物に行きました。最初に1/5でふで箱を買い、残りの1/3で色ペンのセットを買ったところ、1600円残りました。最初に持っていたお金は何円ですか。",
      answer: "3000円",
      explanation: "最初に1/5を使うと残りは4/5。その残りの1/3を使うので、残るのは4/5×2/3＝8/15です。8/15が1600円なので、1600÷8/15＝3000円です。"
    },
    {
      type: "input",
      question: "半径10cmの円の周りの長さは何cmですか。円周率は3.14とします。",
      answer: "62.8cm",
      explanation: "10×2×3.14＝62.8cmです。"
    },
    {
      type: "input",
      question: "半径10cmの円の面積は何cm²ですか。円周率は3.14とします。",
      answer: "314cm²",
      explanation: "10×10×3.14＝314cm²です。"
    },
    {
      type: "input",
      question: "半径6cm、中心角90度のおうぎ形の弧の長さは何cmですか。円周率は3.14とします。",
      answer: "9.42cm",
      explanation: "円周は6×2×3.14＝37.68cm。弧の長さは37.68×90÷360＝9.42cmです。"
    },
    {
      type: "input",
      question: "半径6cm、中心角90度のおうぎ形の周りの長さは何cmですか。円周率は3.14とします。",
      answer: "21.42cm",
      explanation: "弧の長さ9.42cmに半径2本分の6＋6を足して、21.42cmです。"
    },
    {
      type: "input",
      question: "半径6cm、中心角90度のおうぎ形の面積は何cm²ですか。円周率は3.14とします。",
      answer: "28.26cm²",
      explanation: "円の面積は6×6×3.14＝113.04cm²。おうぎ形は113.04×90÷360＝28.26cm²です。"
    },
    {
      type: "input",
      question: "0.35を百分率で表しなさい。",
      answer: "35％",
      explanation: "0.35×100＝35％です。"
    },
    {
      type: "input",
      question: "0.35を歩合で表しなさい。",
      answer: "3割5分",
      explanation: "0.35＝3割5分です。"
    },
    {
      type: "input",
      question: "65％を小数で表しなさい。",
      answer: "0.65",
      explanation: "65％＝65÷100＝0.65です。"
    },
    {
      type: "input",
      question: "2割4分を小数で表しなさい。",
      answer: "0.24",
      explanation: "2割は0.2、4分は0.04なので、0.24です。"
    },
    {
      type: "input",
      question: "5/8を百分率で表しなさい。",
      answer: "62.5％",
      explanation: "5÷8＝0.625、0.625×100＝62.5％です。"
    },
    {
      type: "input",
      question: "40人中28人の割合を小数で表しなさい。",
      answer: "0.7",
      explanation: "28÷40＝0.7です。"
    },
    {
      type: "input",
      question: "2400円の3/8はいくらですか。",
      answer: "900円",
      explanation: "2400×3/8＝900円です。"
    },
    {
      type: "input",
      question: "全体の1/4と1/3を使いました。残りの割合は何ですか。",
      answer: "5/12",
      explanation: "1－1/4－1/3＝12/12－3/12－4/12＝5/12です。"
    },
    {
      type: "input",
      question: "ある数の2/5が80です。ある数はいくつですか。",
      answer: "200",
      explanation: "80÷2/5＝80×5/2＝200です。"
    },
    {
      type: "input",
      question: "あるお金の3/4が1500円です。もとのお金は何円ですか。",
      answer: "2000円",
      explanation: "1500÷3/4＝1500×4/3＝2000円です。"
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
    question: quiz.question,
    answer: quiz.answer,
    steps: quiz.explanation ? [quiz.explanation] : [],
    choices: quiz.choices
  }));
}

const LEGACY_STUDY_PREP = {
  text: {
    points: [
      { title: "濃度は3つの量で考える", body: "食塩水全体の重さ、食塩の重さ、水の重さを分けて整理します。" },
      { title: "百分率は小数に直して計算する", body: "8%なら0.08のように直してから、かけ算・わり算を使います。" },
      { title: "混ぜる問題は食塩と全体を別々に足す", body: "食塩の重さを合計し、食塩水全体の重さで割って濃度を求めます。" },
      { title: "円とおうぎ形は公式を先に確認する", body: "円周、面積、弧の長さ、おうぎ形の面積を区別して使います。" }
    ],
    flashcards: [
      { front: "濃度", back: "食塩の重さ ÷ 食塩水の重さ で求めます。百分率なら最後に100をかけます。" },
      { front: "食塩の重さ", back: "食塩水の重さ × 濃度 で求めます。濃度は小数に直します。" },
      { front: "食塩水の重さ", back: "食塩の重さ ÷ 濃度 で求めます。" },
      { front: "円周", back: "直径 × 3.14 で求めます。" },
      { front: "円の面積", back: "半径 × 半径 × 3.14 で求めます。" },
      { front: "おうぎ形", back: "円全体の式に 中心角 ÷ 360 をかけます。" }
    ]
  },
  exercise: {
    points: [
      { title: "逆算問題は変わらない量を探す", body: "水を蒸発させても食塩の重さは変わらない、などの条件を使います。" },
      { title: "くり返し操作は割合で追う", body: "取り出す量が全体の何分のいくつかを見て、残る量を順に考えます。" },
      { title: "割合・百分率・歩合を変換する", body: "小数、百分率、歩合の対応をすぐ言えるようにします。" },
      { title: "分数の割合は全体を1と見る", body: "文章題では、もとにする量が何かを先に決めます。" }
    ],
    flashcards: [
      { front: "水を蒸発", back: "食塩は残るので、食塩の重さは変わりません。" },
      { front: "食塩を加える", back: "食塩の重さも、食塩水全体の重さも増えます。" },
      { front: "0.35", back: "35%、3割5分 と表せます。" },
      { front: "5/8", back: "0.625、62.5% と表せます。" },
      { front: "分数割合のコツ", back: "全体を1として、使った分を引いて残りを求めます。" }
    ]
  }
};

const STUDY_PREP = buildStudyPrep(SANSU_TEXT_DATA, SANSU_EXERCISE_DATA);
UNITS.unshift(SANSU_TEXT_DATA.title, SANSU_EXERCISE_DATA.title);
QUESTIONS.push(
  ...buildDataQuestions(SANSU_TEXT_DATA, 5000),
  ...buildDataQuestions(SANSU_EXERCISE_DATA, 6000)
);

const STORAGE_KEY = "sansu-5-1-history";
const state = { unit: "", list: [], index: 0, score: 0, wrong: [] };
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

function normalize(value) {
  return String(value)
    .replace(/\s/g, "")
    .replace(/％/g, "%")
    .replace(/²/g, "2")
    .replace(/[。、．.]/g, "")
    .replace(/平方センチメートル/g, "cm2")
    .replace(/平方cm/g, "cm2")
    .replace(/cm\^2/g, "cm2")
    .replace(/cm²/g, "cm2")
    .replace(/グラム/g, "g")
    .replace(/センチメートル/g, "cm")
    .trim();
}

function isCorrect(input, answer) {
  const a = normalize(answer);
  const b = normalize(input);
  if (a === b) return true;
  if (a.endsWith("%") && b === a.replace("%", "")) return true;
  if (a.endsWith("g") && b === a.replace("g", "")) return true;
  if (a.endsWith("cm") && b === a.replace("cm", "")) return true;
  if (a.endsWith("cm2") && b === a.replace("cm2", "")) return true;
  if (a.endsWith("円") && b === a.replace("円", "")) return true;
  if (a.endsWith("人") && b === a.replace("人", "")) return true;
  return false;
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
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
  const item = state.list[state.index];
  quizProgress.textContent = `${state.index + 1}/${state.list.length}`;
  quizUnit.textContent = item.unit;
  quizQuestion.textContent = item.question;
  if (item.choices) {
    answerArea.innerHTML = shuffle(item.choices).map((choice) => (
      `<button class="choice" type="button" data-answer="${choice}">${choice}</button>`
    )).join("");
    answerArea.querySelectorAll(".choice").forEach((button) => {
      button.addEventListener("click", () => {
        answerArea.querySelectorAll(".choice").forEach((entry) => entry.classList.remove("selected"));
        button.classList.add("selected");
      });
    });
  } else {
    answerArea.innerHTML = `
      <label class="answer-label" for="typedAnswer">答えを入力</label>
      <input class="answer-input" id="typedAnswer" type="text" autocomplete="off" inputmode="decimal" placeholder="例：8％、45g、314cm²">
    `;
    answerArea.querySelector("#typedAnswer").focus();
  }
  feedback.style.display = "none";
  feedback.innerHTML = "";
  checkAnswer.classList.remove("hidden");
  nextQuestion.classList.add("hidden");
}

function markAnswer() {
  const item = state.list[state.index];
  const input = answerArea.querySelector("#typedAnswer");
  const selected = answerArea.querySelector(".choice.selected");
  const answer = item.choices ? selected?.dataset.answer || "" : input.value;
  if (!answer.trim()) {
    feedback.style.display = "block";
    feedback.textContent = "答えを入力してから答え合わせをしてください。";
    return;
  }

  const correct = isCorrect(answer, item.answer);
  if (correct) state.score += 1;
  if (!correct) state.wrong.push(item);
  if (item.choices) {
    answerArea.querySelectorAll(".choice").forEach((button) => {
      button.disabled = true;
      if (isCorrect(button.dataset.answer, item.answer)) button.classList.add("correct");
      if (button === selected && !correct) button.classList.add("incorrect");
    });
  } else {
    input.disabled = true;
    input.classList.add(correct ? "correct-input" : "incorrect-input");
  }
  feedback.style.display = "block";
  feedback.innerHTML = `
    <strong>${correct ? "正解です。" : `答えは「${item.answer}」です。`}</strong>
    <div class="solution-box">
      ${item.steps.map((step) => `<p>${step}</p>`).join("")}
      <p>${unitNote(item.unit)}</p>
    </div>
  `;
  checkAnswer.classList.add("hidden");
  nextQuestion.classList.remove("hidden");
}

function unitNote(unit) {
  if (unit === "食塩水を混ぜる") {
    return "混ぜる問題では、「食塩水の重さ」と「食塩の重さ」を分けて考えます。";
  }
  if (unit === "食塩を加える・水を蒸発させる" || unit === "逆算問題") {
    return "水を蒸発させる問題では、食塩の重さは変わらないことに注意します。濃度の％は小数に直して計算します。";
  }
  if (["食塩の重さを求める", "食塩水・水の重さを求める", "濃度の基本", "容器問題", "まとめテスト"].includes(unit)) {
    return "濃度の計算では、％を小数に直して計算します。";
  }
  if (unit === "おうぎ形の弧・周りの長さ・面積") {
    return "円周率は3.14として計算します。おうぎ形の周りの長さは弧の長さに半径2本分を足します。";
  }
  if (unit === "円の周りの長さと面積" || unit === "円周率の考え方") {
    return "円周率は3.14として計算します。円周率は円周÷直径で考えます。";
  }
  if (unit === "割合・百分率・歩合") {
    return "割合の問題では、何をもとにする量とするかを先に考えます。";
  }
  if (unit === "分数を使った割合") {
    return "分数の文章題では、全体を1として考えます。";
  }
  return "食塩水全体の重さと、食塩の重さを整理して考えます。";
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
    ? state.wrong.map((q) => `<article class="summary-item ng"><strong>${q.unit}</strong><span>${q.question}</span><span>答え: ${q.answer}</span></article>`).join("")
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
