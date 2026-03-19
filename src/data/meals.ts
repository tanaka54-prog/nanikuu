export type Category = "cook" | "restaurant" | "convenience";
export type Mood    = "がっつり" | "ふつう" | "ヘルシー";
export type Budget  = "500以下" | "1000以下" | "1000以上";
export type Energy  = "へとへと" | "普通" | "元気";

export interface Meal {
  id: string;
  name: string;
  category: Category;
  /** このメニューが合う気分（複数可） */
  mood: Mood[];
  /** このメニューが合う予算帯（複数可） */
  budget: Budget[];
  /** このメニューが合うユーザーの体力状態（複数可） */
  energy: Energy[];
  description: string;
  image?: string;
}

export const meals: Meal[] = [

  // ── 自炊 / がっつり / 500以下 ────────────────────────
  {
    id: "cook-hearty-low-1",
    name: "チャーハン",
    category: "cook", mood: ["がっつり"], budget: ["500以下"], energy: ["普通", "元気"],
    description: "冷凍ご飯と卵でパパっと完成。ボリューム満点のがっつり飯。",
    image: "/meals/chahan.png",
  },
  {
    id: "cook-hearty-low-2",
    name: "焼きそば",
    category: "cook", mood: ["がっつり"], budget: ["500以下"], energy: ["普通", "元気"],
    description: "麺とキャベツをフライパンで炒めるだけ。コスパ最強のがっつり麺飯。",
    image: "/meals/yakisoba.png",
  },
  {
    id: "cook-hearty-low-3",
    name: "ハンバーガー",
    category: "cook", mood: ["がっつり"], budget: ["500以下"], energy: ["普通", "元気"],
    description: "市販のバンズとひき肉でパパっと作るハンバーガー。チーズとソースで満足感アップ。",
  },
  {
    id: "cook-hearty-low-4",
    name: "目玉焼き丼",
    category: "cook", mood: ["がっつり"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "ご飯に目玉焼きをのせて醤油をかけるだけ。5分でできるがっつり丼。",
    image: "/meals/medamayaki-don.png",
  },
  {
    id: "cook-hearty-low-5",
    name: "ピザ",
    category: "cook", mood: ["がっつり"], budget: ["500以下"], energy: ["普通", "元気"],
    description: "トースターで焼くだけのピザ風。カット済み具材でサクッと完成してがっつり満足。",
  },
  {
    id: "cook-hearty-low-6",
    name: "豚こまキャベツ丼",
    category: "cook", mood: ["がっつり"], budget: ["500以下"], energy: ["普通", "元気"],
    description: "豚こまとキャベツを炒めてご飯にかけるだけ。安くてがっつり食べられる。",
    image: "/meals/butakoma-cabbage-don.png",
  },
  {
    id: "cook-hearty-low-7",
    name: "キムチ炒飯",
    category: "cook", mood: ["がっつり"], budget: ["500以下"], energy: ["普通", "元気"],
    description: "キムチとご飯を炒めるだけで本格チャーハンに。辛みがやみつきになる。",
    image: "/meals/kimchi-chahan.png",
  },
  {
    id: "cook-hearty-low-8",
    name: "塩焼きそば",
    category: "cook", mood: ["がっつり"], budget: ["500以下"], energy: ["普通", "元気"],
    description: "塩だれであっさり仕上げた焼きそば。シンプルだが食べ応え十分。",
  },
  {
    id: "cook-hearty-low-9",
    name: "ガーリックライス",
    category: "cook", mood: ["がっつり"], budget: ["500以下"], energy: ["普通", "元気"],
    description: "ニンニクをバターで炒めてご飯に混ぜるだけ。香りだけでご飯が進む。",
    image: "/meals/garlic-rice.png",
  },

  // ── 自炊 / がっつり / 1000以下 ───────────────────────
  {
    id: "cook-hearty-mid-1",
    name: "親子丼",
    category: "cook", mood: ["がっつり"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "鶏と卵のやさしい丼。甘辛い割り下がほっとさせてくれる。",
    image: "/meals/oyakodon.png",
  },
  {
    id: "cook-hearty-mid-2",
    name: "オムライス",
    category: "cook", mood: ["がっつり"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "ご飯と卵があれば完成。ふわとろ仕上げでがっつり満足。",
    image: "/meals/omurice.png",
  },
  {
    id: "cook-hearty-mid-3",
    name: "麻婆豆腐丼",
    category: "cook", mood: ["がっつり"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "ピリ辛の麻婆豆腐をご飯にかけるだけ。手間なしでがっつり感が出せる。",
  },
  {
    id: "cook-hearty-mid-4",
    name: "ミートソーススパゲティ",
    category: "cook", mood: ["がっつり"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "市販のミートソースでも本格的。ボリューム感のあるパスタ。",
  },
  {
    id: "cook-hearty-mid-5",
    name: "豚バラ大根煮",
    category: "cook", mood: ["がっつり"], budget: ["1000以下"], energy: ["元気"],
    description: "豚バラと大根をじっくり煮込んだ一品。旨みが染みたご飯のお供。",
  },
  {
    id: "cook-hearty-mid-6",
    name: "豚キムチ炒め定食",
    category: "cook", mood: ["がっつり"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "豚バラとキムチを炒めて、定食スタイルでご飯と一緒に。ピリ辛で最後までがっつりいける。",
  },
  {
    id: "cook-hearty-mid-7",
    name: "ネギ塩豚丼",
    category: "cook", mood: ["がっつり"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "豚肉をネギ塩だれで炒めて、ご飯にのせた丼。さっぱり塩だれでペロリと食べられる。",
  },
  {
    id: "cook-hearty-mid-8",
    name: "鶏そぼろ丼",
    category: "cook", mood: ["がっつり"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "鶏ひき肉と卵で彩り豊かな二色丼。甘辛い味付けでご飯が進む。",
  },

  // ── 自炊 / がっつり / 1000以上 ───────────────────────
  {
    id: "cook-hearty-high-1",
    name: "ハンバーグ",
    category: "cook", mood: ["がっつり"], budget: ["1000以上"], energy: ["元気"],
    description: "丁寧に焼き上げた自家製ハンバーグ。頑張った日のご褒美に。",
  },
  {
    id: "cook-hearty-high-2",
    name: "カツ丼",
    category: "cook", mood: ["がっつり"], budget: ["1000以上"], energy: ["元気"],
    description: "サクサクのカツと卵とじ。重厚な満足感が疲れを吹き飛ばす。",
    image: "/meals/katsudon.png",
  },
  {
    id: "cook-hearty-high-3",
    name: "ステーキ丼",
    category: "cook", mood: ["がっつり"], budget: ["1000以上"], energy: ["普通", "元気"],
    description: "焼いた牛肉をご飯にのせた贅沢丼。特別な夜のがっつりに。",
  },
  {
    id: "cook-hearty-high-4",
    name: "豚の角煮丼",
    category: "cook", mood: ["がっつり"], budget: ["1000以上"], energy: ["元気"],
    description: "じっくり煮込んだとろとろ角煮。手間はかかるが格別の旨さ。",
  },
  {
    id: "cook-hearty-high-5",
    name: "唐揚げ定食",
    category: "cook", mood: ["がっつり"], budget: ["1000以上"], energy: ["元気"],
    description: "外はカリッ中はジューシーな唐揚げを定食に。揚げ物の満足感は格別。",
  },
  {
    id: "cook-hearty-high-6",
    name: "すき焼き風煮",
    category: "cook", mood: ["がっつり"], budget: ["1000以上"], energy: ["元気"],
    description: "甘辛い割り下で牛肉と野菜を煮込む。特別感のある贅沢な一鍋。",
  },
  {
    id: "cook-hearty-high-7",
    name: "チーズハンバーグ丼",
    category: "cook", mood: ["がっつり"], budget: ["1000以上"], energy: ["元気"],
    description: "とろけるチーズをのせたハンバーグをご飯にのせた贅沢丼。",
  },

  // ── 自炊 / ふつう / 500以下 ──────────────────────────
  {
    id: "cook-normal-low-1",
    name: "うどん",
    category: "cook", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "温かいうどんをシンプルに。胃にやさしく、するっと食べられる。",
  },
  {
    id: "cook-normal-low-2",
    name: "卵かけご飯",
    category: "cook", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "炊きたてご飯に卵をのせるだけ。5分でできる最強の一杯。",
  },
  {
    id: "cook-normal-low-3",
    name: "納豆ご飯",
    category: "cook", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "納豆をご飯にのせるだけ。栄養価が高くコストも最小限。",
  },
  {
    id: "cook-normal-low-4",
    name: "そうめん",
    category: "cook", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "茹でて冷やしてつけるだけ。さっぱり食べたい夜の定番。",
  },
  {
    id: "cook-normal-low-5",
    name: "お茶漬け",
    category: "cook", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "ご飯にお茶をかけるだけ。胃が重い夜でもさらっと食べられる。",
  },
  {
    id: "cook-normal-low-6",
    name: "冷凍うどんアレンジ",
    category: "cook", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "冷凍うどんをレンジで温めてアレンジ。手軽なのにバリエーション豊富。",
  },
  {
    id: "cook-normal-low-7",
    name: "レトルト牛丼",
    category: "cook", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "レトルトをかけるだけで本格牛丼。疲れた夜でも手軽においしく。",
  },

  // ── 自炊 / ふつう / 1000以下 ─────────────────────────
  {
    id: "cook-normal-mid-1",
    name: "カレー",
    category: "cook", mood: ["ふつう"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "レトルトでも十分。スパイスの香りで食欲が一気に湧く。",
  },
  {
    id: "cook-normal-mid-2",
    name: "焼き魚定食",
    category: "cook", mood: ["ふつう"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "グリルに入れるだけ。手軽なのに食卓が豊かになる定食。",
  },
  {
    id: "cook-normal-mid-3",
    name: "野菜炒め定食",
    category: "cook", mood: ["ふつう"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "冷蔵庫の野菜を炒めるだけ。手軽でバランスの取れた一皿。",
  },
  {
    id: "cook-normal-mid-4",
    name: "煮込みうどん",
    category: "cook", mood: ["ふつう"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "出汁でうどんを煮込んで具だくさんに。体が温まる一杯。",
  },
  {
    id: "cook-normal-mid-5",
    name: "鮭のムニエル",
    category: "cook", mood: ["ふつう"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "バターとレモンで仕上げた鮭のムニエル。洋食気分で食卓を彩る。",
  },
  {
    id: "cook-normal-mid-6",
    name: "ペペロンチーノ",
    category: "cook", mood: ["ふつう"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "ニンニクと唐辛子のシンプルパスタ。少ない材料で本格的な味に。",
  },
  {
    id: "cook-normal-mid-7",
    name: "豆腐の味噌汁定食",
    category: "cook", mood: ["ふつう"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "味噌汁と豆腐でシンプルな定食。ほっとする普通の夜の食卓。",
  },
  {
    id: "cook-normal-mid-8",
    name: "生姜焼き定食",
    category: "cook", mood: ["ふつう"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "甘辛い生姜ダレの豚肉をご飯と一緒に。定番おかずで安定の満足感。",
  },

  // ── 自炊 / ふつう / 1000以上 ─────────────────────────
  {
    id: "cook-normal-high-1",
    name: "豚汁定食",
    category: "cook", mood: ["ふつう"], budget: ["1000以上"], energy: ["元気"],
    description: "豚汁を作れば定食になる。体が芯から温まる一汁三菜。",
  },
  {
    id: "cook-normal-high-2",
    name: "和定食",
    category: "cook", mood: ["ふつう"], budget: ["1000以上"], energy: ["元気"],
    description: "ご飯・味噌汁・おかずをそろえた和の定食。丁寧に食べたい夜に。",
  },
  {
    id: "cook-normal-high-3",
    name: "鶏の照り焼き定食",
    category: "cook", mood: ["ふつう"], budget: ["1000以上"], energy: ["普通", "元気"],
    description: "甘辛い照り焼きダレが絡んだ鶏もも肉をご飯と一緒に。",
  },
  {
    id: "cook-normal-high-4",
    name: "肉じゃが",
    category: "cook", mood: ["ふつう"], budget: ["1000以上"], energy: ["元気"],
    description: "じゃがいもと肉をじっくり煮込んだ定番おかず。懐かしい味がほっとさせる。",
  },
  {
    id: "cook-normal-high-5",
    name: "さばの味噌煮定食",
    category: "cook", mood: ["ふつう"], budget: ["1000以上"], energy: ["元気"],
    description: "さばを甘辛の味噌で煮た定番家庭料理。ご飯が進む和の一品。",
  },
  {
    id: "cook-normal-high-6",
    name: "豚しゃぶ定食",
    category: "cook", mood: ["ふつう"], budget: ["1000以上"], energy: ["元気"],
    description: "薄切り豚肉をさっと湯がいて野菜と一緒に。あっさりしているが食べ応えがある。",
  },
  {
    id: "cook-normal-high-7",
    name: "ちゃんぽん",
    category: "cook", mood: ["ふつう"], budget: ["1000以上"], energy: ["元気"],
    description: "野菜と肉介が盛りだくさんの麺料理。旨みが凝縮されたスープが絶品。",
  },

  // ── 自炊 / ヘルシー / 500以下 ────────────────────────
  {
    id: "cook-healthy-low-1",
    name: "冷奴",
    category: "cook", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "豆腐を出すだけ。なにもしたくない夜のヘルシーな夕食。",
  },
  {
    id: "cook-healthy-low-2",
    name: "サラダ",
    category: "cook", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "切って盛るだけ。野菜をしっかり摂れる、シンプルな一皿。",
  },
  {
    id: "cook-healthy-low-3",
    name: "もずく酢",
    category: "cook", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "開けるだけで食べられるヘルシーな一品。さっぱりとした酸味で口をリセット。",
  },
  {
    id: "cook-healthy-low-4",
    name: "野菜スープ",
    category: "cook", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "冷蔵庫の残り野菜を煮込むだけ。体に優しい温かい一杯。",
  },
  {
    id: "cook-healthy-low-5",
    name: "おひたし",
    category: "cook", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "茹でた葉野菜に出汁醤油をかけるだけ。シンプルなヘルシーおかず。",
  },
  {
    id: "cook-healthy-low-6",
    name: "海藻サラダ",
    category: "cook", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "袋から出して盛るだけ。ミネラル豊富な海藻でヘルシーに。",
  },
  {
    id: "cook-healthy-low-7",
    name: "豆乳スープ",
    category: "cook", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "豆乳をレンジで温めるだけ。タンパク質も摂れるやさしい一杯。",
  },

  // ── 自炊 / ヘルシー / 1000以下 ───────────────────────
  {
    id: "cook-healthy-mid-1",
    name: "そば",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "茹でてつけるだけ。さっぱりしていて、体に負担がない。",
  },
  {
    id: "cook-healthy-mid-2",
    name: "温野菜",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "電子レンジで蒸すだけ。野菜の甘みが体に染みる。",
  },
  {
    id: "cook-healthy-mid-3",
    name: "豆腐チャンプルー",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "豆腐と野菜と卵を炒めた沖縄風料理。栄養バランスが良くヘルシー。",
  },
  {
    id: "cook-healthy-mid-4",
    name: "鶏むね肉の蒸し煮",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "鶏むね肉をじっくり蒸し煮にして柔らかく。高タンパクで低カロリー。",
  },
  {
    id: "cook-healthy-mid-5",
    name: "切り干し大根の煮物",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "乾物を水で戻して煮るだけ。食物繊維豊富なヘルシー副菜。",
  },
  {
    id: "cook-healthy-mid-6",
    name: "きのこスープ＋ご飯",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "きのこをたっぷり入れたスープとご飯のシンプルな食事。体を整えたい夜に。",
  },
  {
    id: "cook-healthy-mid-7",
    name: "茶碗蒸し",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["普通", "元気"],
    description: "卵とだしのやさしい蒸し料理。胃にやさしくて栄養も摂れる。",
  },

  // ── 自炊 / ヘルシー / 1000以上 ───────────────────────
  {
    id: "cook-healthy-high-1",
    name: "サラダボウル",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["普通", "元気"],
    description: "色とりどりの野菜で食卓を豊かに。栄養バランスも満点。",
  },
  {
    id: "cook-healthy-high-2",
    name: "鶏むね肉プレート",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["普通", "元気"],
    description: "高タンパク・低カロリーの鶏むね肉を野菜と一緒に盛り付け。体を整えたい日に最適。",
  },
  {
    id: "cook-healthy-high-3",
    name: "豆腐ハンバーグ",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["元気"],
    description: "豆腐を混ぜ込んだヘルシーハンバーグ。通常より低カロリーで栄養豊富。",
  },
  {
    id: "cook-healthy-high-4",
    name: "蒸し野菜と鶏胸肉",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["元気"],
    description: "蒸してシンプルに仕上げた野菜と鶏胸肉のプレート。ダイエット中でも満足できる。",
  },
  {
    id: "cook-healthy-high-5",
    name: "白身魚の塩焼き定食",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["普通", "元気"],
    description: "白身魚をシンプルに塩焼きにした定食。低カロリーで上品な味わい。",
  },
  {
    id: "cook-healthy-high-6",
    name: "鮭の西京焼き",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["元気"],
    description: "西京味噌に漬けた鮭を焼き上げた上品な一品。ご飯との相性が抜群。",
  },
  {
    id: "cook-healthy-high-7",
    name: "アクアパッツァ",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["元気"],
    description: "白身魚とあさりをトマトと一緒に煮込んだイタリアン。贅沢な気分でヘルシーに。",
  },
  {
    id: "cook-healthy-high-8",
    name: "鶏むね肉と根菜の煮物",
    category: "cook", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["元気"],
    description: "鶏むね肉と根菜をじっくり煮込んだ和風の一皿。低カロリーで栄養バランスが抜群。",
  },

  // ── 近くのお店 / がっつり / 500以下 ──────────────────
  {
    id: "restaurant-hearty-low-1",
    name: "牛丼",
    category: "restaurant", mood: ["がっつり"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "カウンターに座ればすぐ来る。安くて早くてがっつりの三拍子。",
  },
  {
    id: "restaurant-hearty-low-2",
    name: "カレー",
    category: "restaurant", mood: ["がっつり"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "ワンコインで食べられる激安カレー。スパイシーな香りで食欲全開。",
  },
  {
    id: "restaurant-hearty-low-3",
    name: "立ち食いそば大盛り",
    category: "restaurant", mood: ["がっつり"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "立ち食いそばで大盛りを頼めばがっつり感十分。素早く腹を満たせる。",
  },
  {
    id: "restaurant-hearty-low-4",
    name: "天かすうどん大盛り",
    category: "restaurant", mood: ["がっつり"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "天かすのコクとうどんで低コストながっつり感が出せる。",
  },
  {
    id: "restaurant-hearty-low-5",
    name: "町中華チャーハン",
    category: "restaurant", mood: ["がっつり"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "近所の中華屋のチャーハンはボリューム満点で値段もお手頃。",
  },
  {
    id: "restaurant-hearty-low-6",
    name: "担々麺",
    category: "restaurant", mood: ["がっつり"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "ピリ辛ごまスープでがっつり食べられる一杯。辛みが食欲をかき立てる。",
  },

  // ── 近くのお店 / がっつり / 1000以下 ─────────────────
  {
    id: "restaurant-hearty-mid-1",
    name: "ラーメン",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "濃厚なスープが疲れを癒す。がっつりラーメンは間違いない一杯。",
    image: "/meals/ramen.png",
  },
  {
    id: "restaurant-hearty-mid-2",
    name: "唐揚げ定食",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "ジューシーな唐揚げとご飯の組み合わせ。食べ応え抜群の定食。",
  },
  {
    id: "restaurant-hearty-mid-3",
    name: "カツカレー",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "カツとカレーの最強コンビ。ボリューム満点で食べ応え抜群。",
  },
  {
    id: "restaurant-hearty-mid-4",
    name: "つけ麺",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "濃厚なつけ汁に太麺をくぐらせる。ラーメンとは違う満足感。",
  },
  {
    id: "restaurant-hearty-mid-5",
    name: "中華定食",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "メインと副菜がそろった中華の定食。ボリュームたっぷりでコスパ良し。",
  },
  {
    id: "restaurant-hearty-mid-6",
    name: "豚バラ炒め定食",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "ニンニクが効いた豚バラ炒めをご飯と一緒に。スタミナ補給にぴったり。",
  },

  // ── 近くのお店 / がっつり / 1000以上 ─────────────────
  {
    id: "restaurant-hearty-high-1",
    name: "とんかつ定食",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "サクサクのとんかつで特別な夜を。定食でバランスも取れる。",
  },
  {
    id: "restaurant-hearty-high-2",
    name: "焼肉定食",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "肉でスタミナ補給。今夜はがっつり食べて回復しよう。",
  },
  {
    id: "restaurant-hearty-high-3",
    name: "ステーキ",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "分厚い肉を鉄板で焼いた贅沢な一皿。頑張った自分へのご褒美に。",
  },
  {
    id: "restaurant-hearty-high-4",
    name: "カツ重",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "重箱に盛られたカツと卵とじ。見た目も味も特別感のある一品。",
  },
  {
    id: "restaurant-hearty-high-5",
    name: "天丼",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "サクサクの天ぷらをご飯にのせた贅沢丼。甘辛いタレが食欲をそそる。",
  },
  {
    id: "restaurant-hearty-high-6",
    name: "二郎系ラーメン",
    category: "restaurant", mood: ["がっつり"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "圧倒的なボリュームのラーメン。本気でがっつり食べたい夜の選択。",
  },

  // ── 近くのお店 / ふつう / 500以下 ────────────────────
  {
    id: "restaurant-normal-low-1",
    name: "うどん",
    category: "restaurant", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "さっぱりあっさり、胃に優しい一杯。疲れた夜でも食べやすい。",
  },
  {
    id: "restaurant-normal-low-2",
    name: "カレー",
    category: "restaurant", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "スパイスの香りで食欲倍増。外でのカレーは特別な美味しさ。",
  },
  {
    id: "restaurant-normal-low-3",
    name: "そば",
    category: "restaurant", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "手軽に食べられるシンプルなそば。コスパも良く小腹を満たすのに最適。",
  },
  {
    id: "restaurant-normal-low-4",
    name: "町中華の炒め定食",
    category: "restaurant", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "町中華のシンプルな炒め定食。量も価格もちょうどいい普通の夜の食事。",
  },
  {
    id: "restaurant-normal-low-5",
    name: "牛丼（並）",
    category: "restaurant", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "普通に食べたい夜の定番。手早く済ませられて安定のおいしさ。",
  },
  {
    id: "restaurant-normal-low-6",
    name: "冷やし中華",
    category: "restaurant", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "さっぱりとした冷やし中華で暑さをリセット。食欲がないときでも食べやすい。",
  },

  // ── 近くのお店 / ふつう / 1000以下 ───────────────────
  {
    id: "restaurant-normal-mid-1",
    name: "親子丼",
    category: "restaurant", mood: ["ふつう"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "やわらかい鶏と卵のどんぶり。ほっとする、普通の夜にぴったり。",
    image: "/meals/oyakodon.png",
  },
  {
    id: "restaurant-normal-mid-2",
    name: "ハンバーグ定食",
    category: "restaurant", mood: ["ふつう"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "洋食屋のハンバーグ定食。外でのハンバーグはいつもより特別においしい。",
  },
  {
    id: "restaurant-normal-mid-3",
    name: "パスタ",
    category: "restaurant", mood: ["ふつう"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "パスタ専門店やカフェで食べる本格パスタ。気分転換になる普通の外食。",
    image: "/meals/pasta.png",
  },
  {
    id: "restaurant-normal-mid-4",
    name: "魚定食",
    category: "restaurant", mood: ["ふつう"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "旬の魚を使った定食屋の魚定食。バランス良く食べたい普通の夜に。",
  },
  {
    id: "restaurant-normal-mid-5",
    name: "日替わり定食",
    category: "restaurant", mood: ["ふつう"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "その日の仕入れによって変わる定食屋の日替わり。おまかせで頼める気楽さが良い。",
  },
  {
    id: "restaurant-normal-mid-6",
    name: "チャーハン＋餃子",
    category: "restaurant", mood: ["ふつう"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "中華の定番コンビ。チャーハンと餃子の組み合わせは外れなし。",
  },

  // ── 近くのお店 / ふつう / 1000以上 ───────────────────
  {
    id: "restaurant-normal-high-1",
    name: "洋食プレート",
    category: "restaurant", mood: ["ふつう"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "ハンバーグやパスタなど洋食屋の満足プレート。少し贅沢な夜に。",
  },
  {
    id: "restaurant-normal-high-2",
    name: "海鮮丼",
    category: "restaurant", mood: ["ふつう"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "新鮮な海の幸をのせた贅沢丼。特別な夜の外食に。",
  },
  {
    id: "restaurant-normal-high-3",
    name: "焼き鳥定食",
    category: "restaurant", mood: ["ふつう"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "炭火で焼いた香ばしい焼き鳥が定食になって登場。少し贅沢な夜に。",
  },
  {
    id: "restaurant-normal-high-4",
    name: "釜飯",
    category: "restaurant", mood: ["ふつう"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "具材の旨みがご飯に染みた釜飯。じっくり楽しみたい夜の外食に。",
  },
  {
    id: "restaurant-normal-high-5",
    name: "鉄板ハンバーグ",
    category: "restaurant", mood: ["ふつう"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "じゅうじゅうと鉄板で焼かれるハンバーグ。目の前で仕上がる特別感がある。",
  },

  // ── 近くのお店 / ヘルシー / 500以下 ──────────────────
  {
    id: "restaurant-healthy-low-1",
    name: "ざるそば",
    category: "restaurant", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "冷たいざるそばをつけ汁につけてさっぱりと。カロリー控えめでヘルシー。",
  },
  {
    id: "restaurant-healthy-low-2",
    name: "サラダセット",
    category: "restaurant", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "カフェのサラダセットで野菜をたっぷり摂る。軽く食べたい夜の選択。",
  },
  {
    id: "restaurant-healthy-low-3",
    name: "盛りそば",
    category: "restaurant", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "香り高い手打ちそばをシンプルに。腹八分目に収まるヘルシーな一食。",
  },
  {
    id: "restaurant-healthy-low-4",
    name: "冷やし中華",
    category: "restaurant", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "野菜がたっぷりのった冷やし中華。さっぱりしていてヘルシーな選択。",
  },
  {
    id: "restaurant-healthy-low-5",
    name: "おにぎり＋みそ汁",
    category: "restaurant", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "コンビニやカフェでも食べられる軽い夕食。胃を休めたい夜に。",
  },

  // ── 近くのお店 / ヘルシー / 1000以下 ─────────────────
  {
    id: "restaurant-healthy-mid-1",
    name: "そば",
    category: "restaurant", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "手打ちそばをゆっくり味わう。外でのそばは格別の美味しさ。",
  },
  {
    id: "restaurant-healthy-mid-2",
    name: "和定食",
    category: "restaurant", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "旬の食材を使った和の定食。ヘルシーで満足度も高い。",
  },
  {
    id: "restaurant-healthy-mid-3",
    name: "野菜炒め定食",
    category: "restaurant", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "野菜たっぷりの炒め物が定食になった一皿。栄養バランスが良い外食。",
  },
  {
    id: "restaurant-healthy-mid-4",
    name: "鶏南蛮定食",
    category: "restaurant", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "甘酢タルタルの鶏南蛮が定食に。ヘルシーながらも満足感のある一品。",
  },
  {
    id: "restaurant-healthy-mid-5",
    name: "豆腐定食",
    category: "restaurant", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "豆腐メインの和の定食。低カロリーでタンパク質も摂れる体に優しい選択。",
  },

  // ── 近くのお店 / ヘルシー / 1000以上 ─────────────────
  {
    id: "restaurant-healthy-high-1",
    name: "旬魚定食",
    category: "restaurant", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "その日の旬の魚を使った本格的な魚定食。素材の味を楽しむ大人の夕食。",
  },
  {
    id: "restaurant-healthy-high-2",
    name: "サラダボウル",
    category: "restaurant", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "彩り豊かな野菜ボウル。専門店で食べるサラダは一味違う。",
  },
  {
    id: "restaurant-healthy-high-3",
    name: "玄米定食",
    category: "restaurant", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "玄米と旬のおかずを組み合わせた定食。ミネラルや食物繊維がしっかり摂れる。",
  },
  {
    id: "restaurant-healthy-high-4",
    name: "野菜鍋",
    category: "restaurant", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "野菜たっぷりのヘルシー鍋。体を温めながら栄養をたっぷり摂れる。",
  },
  {
    id: "restaurant-healthy-high-5",
    name: "割烹の煮魚定食",
    category: "restaurant", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "丁寧に煮付けた魚の定食。素材の旨みを引き出した上品な一皿。",
  },

  // ── コンビニ / がっつり / 500以下 ────────────────────
  {
    id: "convenience-hearty-low-1",
    name: "のり弁",
    category: "convenience", mood: ["がっつり"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "ごはんと揚げ物が揃ったシンプル弁当。コスパ最強のがっつり飯。",
  },
  {
    id: "convenience-hearty-low-2",
    name: "カップラーメン",
    category: "convenience", mood: ["がっつり"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "お湯を注ぐだけ。深夜のがっつりに間違いなし。",
  },
  {
    id: "convenience-hearty-low-3",
    name: "ホットドッグ",
    category: "convenience", mood: ["がっつり"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "片手で食べられる手軽ながっつり感。手早く済ませたい夜に。",
  },

  // ── コンビニ / がっつり / 1000以下 ───────────────────
  {
    id: "convenience-hearty-mid-1",
    name: "唐揚げ弁当",
    category: "convenience", mood: ["がっつり"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "定番のがっつりコンビニ飯。迷ったらこれで間違いなし。",
  },
  {
    id: "convenience-hearty-mid-2",
    name: "ハンバーグ弁当",
    category: "convenience", mood: ["がっつり"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "ボリューム満点のハンバーグ弁当。しっかり食べたい夜に。",
  },
  {
    id: "convenience-hearty-mid-3",
    name: "生姜焼き弁当",
    category: "convenience", mood: ["がっつり"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "しっかり味の生姜焼きでご飯が進む。満足度高めのコンビニ弁当。",
  },

  // ── コンビニ / がっつり / 1000以上 ───────────────────
  {
    id: "convenience-hearty-high-1",
    name: "チキン南蛮弁当",
    category: "convenience", mood: ["がっつり"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "甘酸っぱいタルタルソースがご馳走感を演出。今夜は少しリッチに。",
  },
  {
    id: "convenience-hearty-high-2",
    name: "カルボナーラ",
    category: "convenience", mood: ["がっつり"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "濃厚なクリームソースのカルボナーラ。コンビニとは思えないリッチな味。",
  },
  {
    id: "convenience-hearty-high-3",
    name: "炙り焼肉丼",
    category: "convenience", mood: ["がっつり"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "炙り香ばしい焼肉がのった贅沢丼。特別感のあるコンビニ飯。",
  },

  // ── コンビニ / ふつう / 500以下 ──────────────────────
  {
    id: "convenience-normal-low-1",
    name: "ツナマヨおにぎり",
    category: "convenience", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "手軽に食べられるコンビニの人気メニュー。定番の美味しさ。",
  },
  {
    id: "convenience-normal-low-2",
    name: "鮭おにぎり",
    category: "convenience", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "さっぱりした定番おにぎり。どこでも外れなし。",
  },
  {
    id: "convenience-normal-low-3",
    name: "おにぎり＋味噌汁",
    category: "convenience", mood: ["ふつう"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "シンプルでちょうどいい。疲れた夜の定番コンビ。",
  },

  // ── コンビニ / ふつう / 1000以下 ─────────────────────
  {
    id: "convenience-normal-mid-1",
    name: "鮭弁当",
    category: "convenience", mood: ["ふつう"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "鮭をメインにしたバランス弁当。食べやすく飽きない定番弁当。",
  },
  {
    id: "convenience-normal-mid-2",
    name: "ナポリタン",
    category: "convenience", mood: ["ふつう"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "懐かしい味のナポリタン。コンビニでも十分おいしい。",
  },
  {
    id: "convenience-normal-mid-3",
    name: "サンドイッチ＋コーヒー",
    category: "convenience", mood: ["ふつう"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "軽めだけど満足感のある夜の一択。気分転換にも最適。",
  },

  // ── コンビニ / ふつう / 1000以上 ─────────────────────
  {
    id: "convenience-normal-high-1",
    name: "幕の内弁当",
    category: "convenience", mood: ["ふつう"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "バランスよく詰まった幕の内。何を食べるか迷った夜に最適。",
  },
  {
    id: "convenience-normal-high-2",
    name: "焼きそば",
    category: "convenience", mood: ["ふつう"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "香ばしいソース香る定番コンビニ麺。ちょっと贅沢なひと皿。",
    image: "/meals/yakisoba.png",
  },
  {
    id: "convenience-normal-high-3",
    name: "サンドイッチ（アソート）",
    category: "convenience", mood: ["ふつう"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "複数の味が楽しめるアソートサンドイッチ。少し豪華な気分で楽しめる。",
  },

  // ── コンビニ / ヘルシー / 500以下 ────────────────────
  {
    id: "convenience-healthy-low-1",
    name: "サラダチキン",
    category: "convenience", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "高タンパクで低カロリー。コンビニヘルシーの王道チョイス。",
  },
  {
    id: "convenience-healthy-low-2",
    name: "明太子おにぎり",
    category: "convenience", mood: ["ヘルシー"], budget: ["500以下"], energy: ["へとへと", "普通", "元気"],
    description: "ピリッとした辛みでアクセント。軽めに食べたい夜のヘルシーな一品。",
  },

  // ── コンビニ / ヘルシー / 1000以下 ───────────────────
  {
    id: "convenience-healthy-mid-1",
    name: "サラダボウル",
    category: "convenience", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "色とりどりの野菜ボウル。体にやさしく、見た目も良い。",
  },
  {
    id: "convenience-healthy-mid-2",
    name: "おにぎり＋サラダ",
    category: "convenience", mood: ["ヘルシー"], budget: ["1000以下"], energy: ["へとへと", "普通", "元気"],
    description: "糖質と野菜のバランスが良い組み合わせ。体を整えたい夜に。",
  },

  // ── コンビニ / ヘルシー / 1000以上 ───────────────────
  {
    id: "convenience-healthy-high-1",
    name: "サラダチキン＋サラダボウル",
    category: "convenience", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "タンパク質と野菜を両立した最強ヘルシーセット。しっかり栄養を摂りたい夜に。",
  },
  {
    id: "convenience-healthy-high-2",
    name: "豆腐バー＋野菜スープ",
    category: "convenience", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "植物性タンパクと野菜スープのヘルシーコンビ。体の調子を整えたい夜に。",
  },
  {
    id: "convenience-healthy-high-3",
    name: "ゆで卵＋サラダ",
    category: "convenience", mood: ["ヘルシー"], budget: ["1000以上"], energy: ["へとへと", "普通", "元気"],
    description: "タンパク質と野菜のシンプルな組み合わせ。カロリーを抑えながら栄養を摂る。",
  },
];
