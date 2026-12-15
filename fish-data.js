// 魚のデータ。レア度はこのゲーム独自の設定です。
const fishData = [
  {id:1,name:"マアジ",scientific:"Trachurus japonicus",rarity:"common",color:"#8da6a5",accent:"#e0c888",shape:"slender",description:"銀色の体と黄色みのある尾びれ。"},
  {id:2,name:"マイワシ",scientific:"Sardinops melanostictus",rarity:"common",color:"#9ebdc5",accent:"#476f89",shape:"slender",description:"背中に青みがあり、体側に黒い点が並ぶ。"},
  {id:3,name:"マサバ",scientific:"Scomber japonicus",rarity:"common",color:"#82b8a3",accent:"#2e6c65",shape:"slender",description:"背中に波模様がある回遊魚。"},
  {id:4,name:"カタクチイワシ",scientific:"Engraulis japonicus",rarity:"common",color:"#b3d4da",accent:"#698baf",shape:"slender",description:"細長い体を持つ小型の魚。"},
  {id:5,name:"メバル",scientific:"Sebastes inermis",rarity:"uncommon",color:"#a98f6a",accent:"#6a574d",shape:"round",description:"大きな目と発達したひれを持つ。"},
  {id:6,name:"カサゴ",scientific:"Sebastiscus marmoratus",rarity:"uncommon",color:"#c38d6c",accent:"#8e5144",shape:"round",description:"岩礁に暮らす、まだら模様の魚。"},
  {id:7,name:"シロギス",scientific:"Sillago japonica",rarity:"uncommon",color:"#dfcfaa",accent:"#b4957c",shape:"slender",description:"砂地で暮らす淡い金色の魚。"},
  {id:8,name:"クロダイ",scientific:"Acanthopagrus schlegelii",rarity:"uncommon",color:"#949ca2",accent:"#505b65",shape:"round",description:"暗い銀色の体をしたタイの仲間。"},
  {id:9,name:"マダイ",scientific:"Pagrus major",rarity:"rare",color:"#e1928f",accent:"#c2585e",shape:"round",description:"赤みのある体と青い小さな斑点が特徴。"},
  {id:10,name:"カワハギ",scientific:"Stephanolepis cirrhifer",rarity:"rare",color:"#b2b5a2",accent:"#8c8465",shape:"diamond",description:"平たい体と小さな口が特徴。"},
  {id:11,name:"ミナミハコフグ",scientific:"Ostracion cubicum",rarity:"rare",color:"#e5c34b",accent:"#725a43",shape:"box",description:"箱のような体。幼魚は黄色と黒の水玉模様。"},
  {id:12,name:"マンボウ",scientific:"Mola mola",rarity:"legendary",color:"#c0cbd3",accent:"#718892",shape:"sun",description:"丸く平たい独特な姿の大型魚。"}
];
const rarityGroups = [
  {id:"common",label:"COMMON",ja:"コモン"},
  {id:"uncommon",label:"UNCOMMON",ja:"アンコモン"},
  {id:"rare",label:"RARE",ja:"レア"},
  {id:"legendary",label:"LEGENDARY",ja:"レジェンダリー"}
];

// レア度に応じて抽選候補を増やす。配列から1つ選ぶだけで重み付き抽選になる。
const rarityWeights = { common: 8, uncommon: 4, rare: 2, legendary: 1 };
const fishingPool = fishData.flatMap(fish =>
  Array(rarityWeights[fish.rarity]).fill(fish)
);

// 魚種・撮影者・ライセンスを確認した予備写真（Wikimedia Commons）
const backupPhotos = {
  "1": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Trachurus_japonicus.jpg",
    "attribution": "OpenCage",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
    "source": "https://commons.wikimedia.org/wiki/File:Trachurus_japonicus.jpg",
    "provider": "Wikimedia Commons"
  },
  "2": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/0/01/Sardinops_melanostictus_Iwaki1.jpg",
    "attribution": "Totti",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Sardinops_melanostictus_Iwaki1.jpg",
    "provider": "Wikimedia Commons"
  },
  "3": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Scomber_japonicus_Mackrel%21_%285625008836%29.jpg",
    "attribution": "Brian Gratwicke",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Scomber_japonicus_Mackrel%21_%285625008836%29.jpg",
    "provider": "Wikimedia Commons"
  },
  "4": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/6/68/Engraulis_japonicus_01.JPG",
    "attribution": "Kingfisher",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Engraulis_japonicus_01.JPG",
    "provider": "Wikimedia Commons"
  },
  "5": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Sebastes_Inermis.jpg",
    "attribution": "Daiju Azuma / OpenCage",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
    "source": "https://commons.wikimedia.org/wiki/File:Sebastes_Inermis.jpg",
    "provider": "Wikimedia Commons"
  },
  "6": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/8/8b/SebastiscusMarmoratusJI2.jpg",
    "attribution": "Joi",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:SebastiscusMarmoratusJI2.jpg",
    "provider": "Wikimedia Commons"
  },
  "7": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/4/46/Sillago_japonica-01_before.jpg",
    "attribution": "Togabi",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Sillago_japonica-01_before.jpg",
    "provider": "Wikimedia Commons"
  },
  "8": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Acanthopagrus_schlegelii.JPG",
    "attribution": "TMDSA",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Acanthopagrus_schlegelii.JPG",
    "provider": "Wikimedia Commons"
  },
  "9": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Pagrus_major_ioworld.jpg",
    "attribution": "タウナギ",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Pagrus_major_ioworld.jpg",
    "provider": "Wikimedia Commons"
  },
  "10": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Stephanolepis_cirrhifer.jpg",
    "attribution": "Daiju Azuma / OpenCage",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
    "source": "https://commons.wikimedia.org/wiki/File:Stephanolepis_cirrhifer.jpg",
    "provider": "Wikimedia Commons"
  },
  "11": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Ostracion_cubicus.JPG",
    "attribution": "J. Petersen",
    "license": "CC BY 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.5/",
    "source": "https://commons.wikimedia.org/wiki/File:Ostracion_cubicus.JPG",
    "provider": "Wikimedia Commons"
  },
  "12": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/9/98/Mola_mola.jpg",
    "attribution": "NOAA",
    "license": "Public domain",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-USGov-NOAA",
    "source": "https://commons.wikimedia.org/wiki/File:Mola_mola.jpg",
    "provider": "Wikimedia Commons"
  }
};

// 実在する魚種の生態情報。釣果の出現率・レア度とは別のデータ。
const fishProfiles = {
  "1": {
    "english": "Japanese horse mackerel",
    "family": "アジ科",
    "size": "体長 約40 cm",
    "type": "回遊型",
    "habitat": "沿岸〜沖合の中層・底層",
    "range": "日本沿岸・朝鮮半島・台湾・中国沿岸",
    "diet": "小魚、オキアミ、甲殻類、イカ",
    "behavior": "群れをつくって回遊し、成長に伴い生息する水深が変わる。",
    "appearance": "背中は青褐色、腹部は銀白色。尾に向かって硬い鱗が並ぶ。",
    "fact": "稚魚は成長すると海底に近い層へ移る。",
    "sources": [
      [
        "国土交通省・さかな図鑑",
        "https://www.hrr.mlit.go.jp/shinage/kaigan/seibutsu/zukan/fish17.html"
      ],
      [
        "東京大学大気海洋研究所",
        "https://www.aori.u-tokyo.ac.jp/research/news/2022/20221012.html"
      ]
    ]
  },
  "2": {
    "english": "Japanese sardine",
    "family": "ニシン科",
    "size": "全長 約20 cm（大きい個体は約30 cm）",
    "type": "群泳型",
    "habitat": "沿岸の表層",
    "range": "日本周辺・オホーツク海・朝鮮半島・中国・台湾",
    "diet": "植物・動物プランクトン",
    "behavior": "大きな群れを形成し、餌を求めて回遊する。",
    "appearance": "細長い銀色の体。体側には黒い点が一列に並ぶ。",
    "fact": "黒い斑点の数や目立ち方には個体差がある。",
    "sources": [
      [
        "WEB魚図鑑",
        "https://zukan.com/fish/internal577"
      ],
      [
        "水産庁・資源評価資料",
        "https://www.jfa.maff.go.jp/j/council/seisaku/kanri/attach/pdf/bunkakai_68-21.pdf#page=5"
      ]
    ]
  },
  "3": {
    "english": "Chub mackerel",
    "family": "サバ科",
    "size": "全長 約50 cm",
    "type": "回遊型",
    "habitat": "沿岸・沖合の表層",
    "range": "日本周辺を含む太平洋の温帯・亜熱帯海域",
    "diet": "小魚、動物プランクトン、オキアミ",
    "behavior": "春から夏に北上し、秋から冬に南下する群れがある。",
    "appearance": "青緑色の背に波状の模様。腹側にゴマ状の斑点がない。",
    "fact": "腹側の斑点は、ゴマサバと見分ける手掛かりになる。",
    "sources": [
      [
        "福岡市・生物多様性ふくおか",
        "https://seibutsutayousei.city.fukuoka.lg.jp/learning/867/"
      ],
      [
        "国土交通省・さかな図鑑",
        "https://www.hrr.mlit.go.jp/shinage/kaigan/seibutsu/zukan/fish32.html"
      ]
    ]
  },
  "4": {
    "english": "Japanese anchovy",
    "family": "カタクチイワシ科",
    "size": "標準体長 約14 cm",
    "type": "群泳型",
    "habitat": "沿岸から沖合の表層",
    "range": "北海道以南・朝鮮半島〜南シナ海北部",
    "diet": "カイアシ類、珪藻などのプランクトン",
    "behavior": "表層を群れで移動する。春と秋は産卵が盛んになる。",
    "appearance": "細い筒状の体で、口が大きく下側に開く。",
    "fact": "水中のプランクトンを濾し取って食べる。",
    "sources": [
      [
        "国土交通省・さかな図鑑",
        "https://www.hrr.mlit.go.jp/shinage/kaigan/seibutsu/zukan/fish04.html"
      ]
    ]
  },
  "5": {
    "english": "Black rockfish",
    "family": "メバル科",
    "size": "全長 約30 cm",
    "type": "岩礁型",
    "habitat": "沿岸の藻場・岩礁・魚礁（水深70〜80 mほどまで）",
    "range": "北海道南部〜九州・朝鮮半島",
    "diet": "小魚、甲殻類、貝類など",
    "behavior": "岩礁や海藻の周辺で過ごす。冬に仔魚を産む。",
    "appearance": "大きな目、卵形の体。黒っぽい色から赤褐色まで変化がある。",
    "fact": "卵を体内で発育させ、仔魚を産み出す。",
    "sources": [
      [
        "宮城県・南三陸のさかな図鑑",
        "https://www.pref.miyagi.jp/soshiki/mtsc/mebaru.html"
      ],
      [
        "瀬戸内海魚類目録",
        "https://www.seto.or.jp/etc/fish/fish_141.html"
      ]
    ]
  },
  "6": {
    "english": "Marbled rockfish",
    "family": "メバル科",
    "size": "体長 約30 cm",
    "type": "岩礁型",
    "habitat": "岩場の隙間や岩陰",
    "range": "北海道南部以南〜東シナ海",
    "diet": "エビ、カニなどの甲殻類",
    "behavior": "岩陰に身を寄せて獲物を捕らえる。冬から春に仔魚を産む。",
    "appearance": "赤褐色や茶色の体に白っぽい斑点。発達したひれを持つ。",
    "fact": "多くの魚と異なり、体内で孵化した仔魚を産む。",
    "sources": [
      [
        "マリンピア日本海・生物図鑑",
        "https://www.marinepia.or.jp/picturebook/fish/entry-11171.html"
      ],
      [
        "大阪府立環境農林水産総合研究所",
        "https://www.knsk-osaka.jp/zukan/zukan_database/osakawan/8050b3250f4abcc/2850c05c2876ee0.html"
      ],
      [
        "瀬戸内海魚類目録",
        "https://www.seto.or.jp/etc/fish/fish_136.html"
      ]
    ]
  },
  "7": {
    "english": "Japanese whiting",
    "family": "キス科",
    "size": "全長 約20 cm（大型は30 cm超）",
    "type": "砂底型",
    "habitat": "内湾・海岸の砂地",
    "range": "北海道南部〜九州・東シナ海・台湾",
    "diet": "ゴカイ、小型甲殻類",
    "behavior": "砂地の海底近くで餌を探して移動する。",
    "appearance": "淡いあめ色の細長い体。腹側のひれは半透明。",
    "fact": "海底近くのわずかな高さを主な生活空間とする。",
    "sources": [
      [
        "国土交通省・さかな図鑑",
        "https://www.hrr.mlit.go.jp/shinage/kaigan/seibutsu/zukan/fish15.html"
      ],
      [
        "DAIWA・釣魚図鑑",
        "https://www.daiwa.com/jp/column/fish_field_guide/sea/030"
      ]
    ]
  },
  "8": {
    "english": "Black sea bream",
    "family": "タイ科",
    "size": "全長 約60 cm",
    "type": "沿岸型",
    "habitat": "内湾・沿岸・河口の汽水域",
    "range": "北海道南部以南（奄美以南を除く）・朝鮮半島・中国・台湾",
    "diet": "甲殻類、貝類、ゴカイ、海藻",
    "behavior": "幼魚は河口にも集まり、寒い季節は湾内へ移動する。",
    "appearance": "銀灰色で体高が高い。幼魚には明瞭な横縞がある。",
    "fact": "成長過程で雄から雌へ性転換する個体がいる。関西ではチヌとも呼ばれる。",
    "sources": [
      [
        "国土交通省・太田川の生き物",
        "https://www.cgr.mlit.go.jp/ootagawa/Bio/fishes/index264.htm"
      ]
    ]
  },
  "9": {
    "english": "Red sea bream",
    "family": "タイ科",
    "size": "体長 約100 cm",
    "type": "岩礁・沿岸型",
    "habitat": "沿岸の藻場・砂礫地（稚幼魚期）",
    "range": "日本周辺・朝鮮半島南部・黄海・東シナ海など",
    "diet": "甲殻類、貝類、イカ、小魚",
    "behavior": "稚魚は浅い沿岸で成長し、成魚は小動物を捕食する。",
    "appearance": "淡紅色の体、青い小斑点、長めの胸びれ。",
    "fact": "養殖や稚魚の放流も盛んに行われる魚。",
    "sources": [
      [
        "国土交通省・さかな図鑑",
        "https://www.hrr.mlit.go.jp/shinage/kaigan/seibutsu/zukan/fish20.html"
      ],
      [
        "WEB魚図鑑",
        "https://zukan.com/fish/internal38"
      ],
      [
        "Yahoo!きっず図鑑",
        "https://kids.yahoo.co.jp/zukan/animal/kind/fish/0101.html"
      ]
    ]
  },
  "10": {
    "english": "Thread-sail filefish",
    "family": "カワハギ科",
    "size": "全長 約25 cm",
    "type": "砂底・沿岸型",
    "habitat": "沿岸の砂地や岩礁",
    "range": "北海道以南〜東シナ海",
    "diet": "甲殻類、ゴカイ、貝類",
    "behavior": "砂に水を吹きかけ、埋もれた餌を探す。夏が産卵期。",
    "appearance": "平たい体、小さな口、丈夫でざらついた皮。",
    "fact": "皮をはがす調理法が名前の由来。",
    "sources": [
      [
        "下関市立しものせき水族館 海響館",
        "https://www.kaikyokan.com/cms/cp_sealife/%E3%82%AB%E3%83%AF%E3%83%8F%E3%82%AE/"
      ],
      [
        "WEB魚図鑑",
        "https://zukan.com/fish/internal116"
      ]
    ]
  },
  "11": {
    "english": "Yellow boxfish",
    "family": "ハコフグ科",
    "size": "全長 約40 cm",
    "type": "サンゴ礁型",
    "habitat": "潮間帯・サンゴ礁",
    "range": "和歌山県以南の暖かい海",
    "diet": "カイメン、藻類、小さな底生動物",
    "behavior": "硬い体を小さなひれで動かし、サンゴ礁などを泳ぐ。",
    "appearance": "幼魚は黄色に黒い点。体の大部分は硬い骨板で覆われる。",
    "fact": "幼魚と成魚では見た目が大きく変化する。",
    "sources": [
      [
        "沖縄美ら海水族館",
        "https://churaumi.okinawa/fishbook/00000449/"
      ],
      [
        "宇久井ビジターセンター",
        "https://www.ugui-vc.jp/zukan/detail/949/"
      ],
      [
        "WEB魚図鑑",
        "https://zukan.com/fish/internal4112"
      ]
    ]
  },
  "12": {
    "english": "Ocean sunfish",
    "family": "マンボウ科",
    "size": "最大体長 約333 cm（資料値）",
    "type": "外洋型",
    "habitat": "熱帯〜温帯の外洋（資料では水深30〜480 m）",
    "range": "世界の暖海・温帯海域",
    "diet": "クラゲ、小型の甲殻類、小魚",
    "behavior": "成魚は主に単独。海面に横たわる行動も知られている。",
    "appearance": "円盤に近い平たい体と大きな背びれ・尻びれ。",
    "fact": "海面に横たわる理由については複数の説があり、解明されていない。",
    "sources": [
      [
        "国立科学博物館・マンボウの生態と分布",
        "https://www.kahaku.go.jp/research/db/zoology/uodas/ocean_sunfish/eco.html"
      ],
      [
        "水産研究・教育機構 JAMARC",
        "https://www.fra.go.jp/jamarc/archive/jyoho/hakusei/manbou/manbou.htm"
      ]
    ]
  }
};
