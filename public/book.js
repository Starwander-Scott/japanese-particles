// Spelling, romaji, gloss, Tokyo accent (UniDic), collocation, example id.
const words = `
私[わたし]|watashi|我|0|私[わたし]は学生[がくせい]です　我是学生|stu|代名詞|自分のこと。
学生[がくせい]|gakusei|学生|0|学生[がくせい]です　是学生|stu|名詞|学校で勉強する人。
留学生[りゅうがくせい]|ryūgakusei|留学生||中国[ちゅうごく]からの留学生[りゅうがくせい]　来自中国的留学生|me|名詞|外国の学校で学ぶ人。
大学生[だいがくせい]|daigakusei|大学生||日本[にほん]の大学生[だいがくせい]　日本的大学生|school|名詞|大学で学ぶ人。
高校生[こうこうせい]|kōkōsei|高中生||高校生[こうこうせい]でした　曾是高中生|before|名詞|高校で学ぶ人。
先生[せんせい]|sensei|老师|3|佐藤[さとう]先生[せんせい]　佐藤老师|teacher|名詞|人に何かを教える人。
友達[ともだち]|tomodachi|朋友|0|学校[がっこう]の友達[ともだち]　学校的朋友|friend|名詞|仲のよい人。
人[ひと]|hito|人|0|あの人[ひと]　那个人|teacher|名詞|人間のこと。
中国[ちゅうごく]|Chūgoku|中国|1|中国[ちゅうごく]から　从中国|from|名詞|東アジアの国。
駅[えき]|eki|车站|1|駅[えき]で会[あ]う　在车站见面|station|名詞|電車に乗ったり降りたりする所。
海[うみ]|umi|海|1|海[うみ]が見[み]える　能看见海|sea|名詞|塩水が広がる所。
夏[なつ]|natsu|夏天|2|夏[なつ]の海[うみ]　夏天的大海|summer2|名詞|春と秋の間の暑い季節。
写真[しゃしん]|shashin|照片、摄影|0|写真[しゃしん]を撮[と]る　拍照|photo|名詞|カメラで撮ったもの。
去年[きょねん]|kyonen|去年|1|去年[きょねん]の夏[なつ]　去年夏天|before|名詞|今年の一年前。
今[いま]|ima|现在|1|今[いま]は　现在呢|now|名詞|この瞬間。
今日[きょう]|kyō|今天|1|今日[きょう]の天気[てんき]　今天的天气|day|名詞|今、過ごしている日。
明日[あした]|ashita|明天|3|また明日[あした]　明天见|bye|名詞|今日の次の日。
天気[てんき]|tenki|天气|1|いい天気[てんき]　好天气|day|名詞|晴れや雨など、空の様子。
見[み]える|mieru|看得见|2|海[うみ]が見[み]えた　看见海了|sea|一段動詞|自然に目に入る。
書[か]く|kaku|写|1|名前[なまえ]を書[か]く　写名字|write|五段動詞|文字を紙などに残す。
会[あ]う|au|见面|1|友達[ともだち]に会[あ]う　见朋友|station|五段動詞|人と同じ場所で顔を合わせる。
来[く]る|kuru|来|1|来[き]ました　来了|from|カ変動詞|こちらに近づく。
好[す]き|suki|喜欢|2|写真[しゃしん]が好[す]き　喜欢摄影|photo|な形容詞|心がひかれる。
ここ|koko|这里|0|ここに　往这里|write|代名詞|自分がいる場所。
また|mata|再、又|0|また会[あ]おう　下次再见|bye|副詞|もう一度。
あの|ano|那个|0|あの人[ひと]　那个人|teacher|連体詞|離れた人や物を指す。
おはよう|ohayō|早上好|0|おはようございます　早上好（礼貌）|morning|挨拶|朝のあいさつ。
はい|hai|是、嗯|1|はい、そうです　对，没错|yes|感動詞|同意や返事の言葉。
風鈴[ふうりん]|fūrin|风铃|0|風鈴[ふうりん]の音[おと]　风铃声|wind|名詞|風が吹くと鳴る小さな鈴。
花火[はなび]|hanabi|烟花|1|花火[はなび]大会[たいかい]　烟花大会|fire|名詞|火を使って夜空などに色や形を作るもの。
音[おと]|oto|声音|2|音[おと]が聞[き]こえる　听得见声音|wind|名詞|耳で感じるもの。
聞[き]こえる|kikoeru|听得见|0|歌[うた]が聞[き]こえる　听见歌声|wind|一段動詞|自然に耳に入る。
時計[とけい]|tokei|钟表|0|時計[とけい]を見[み]る　看表|pro1|名詞|時間を知るための道具。
待[ま]つ|matsu|等待|1|人[ひと]を待[ま]つ　等人|pro2|五段動詞|人や物が来るまで、そのままでいる。
遅[おく]れる|okureru|迟到|0|約束[やくそく]に遅[おく]れる　赴约迟到|pro3|一段動詞|決めた時間に間に合わない。
珍[めずら]しい|mezurashii|少见|4|珍[めずら]しいこと　少见的事|pro3|い形容詞|ふだんはあまりない。
別[わか]れる|wakareru|分别|3|駅[えき]で別[わか]れる　在车站分别|pro4|一段動詞|一緒にいた人と離れる。
連絡[れんらく]|renraku|联系|0|連絡[れんらく]が取[と]れる　联系得上|pro22|名詞・する動詞|電話や手紙などで知らせること。
約束[やくそく]|yakusoku|约定|0|約束[やくそく]を守[まも]る　遵守约定|ink28|名詞・する動詞|人と何かをすると決めること。
灯台[とうだい]|tōdai|灯塔|0|白[しろ]い灯台[とうだい]　白色灯塔|pro38|名詞|海の近くで、光で船に場所を知らせる建物。
冗談[じょうだん]|jōdan|玩笑|3|冗談[じょうだん]を言[い]う　开玩笑|pro34|名詞|相手を笑わせるために言うこと。
握[にぎ]る|nigiru|握住|0|手[て]を握[にぎ]る　握手|pro44|五段動詞|指を曲げて、手の中にしっかり持つ。
覚[おぼ]える|oboeru|记住|3|名前[なまえ]を覚[おぼ]える　记住名字|pro52|一段動詞|忘れないように頭に入れる。
忘[わす]れる|wasureru|忘记|0|名前[なまえ]を忘[わす]れる　忘记名字|ink30|一段動詞|知っていたことが頭から消える。
抜[ぬ]ける|nukeru|穿过|0|トンネルを抜[ぬ]ける　穿过隧道|train1|一段動詞|中を通って向こう側に出る。
車内[しゃない]|shanai|车厢内|1|車内[しゃない]放送[ほうそう]　车内广播|train11|名詞|電車や車の中。
窓[まど]|mado|窗户|1|窓[まど]の外[そと]　窗外|train2|名詞|光や風を部屋に入れるためのもの。
思[おも]わず|omowazu|下意识地||思[おも]わず笑[わら]う　忍不住笑|train3|副詞|考える前に、自然に。
鞄[かばん]|kaban|包|0|鞄[かばん]の中[なか]　包里|train3|名詞|荷物を入れて持ち歩くもの。
故郷[ふるさと]|furusato|故乡|1|故郷[ふるさと]に帰[かえ]る　回故乡|train6|名詞|生まれたり育ったりした所。
不思議[ふしぎ]|fushigi|不可思议|0|不思議[ふしぎ]な気持[きも]ち　奇妙的心情|train10|な形容詞|どうしてそうなるのか、よく分からない様子。
物理[ぶつり]|butsuri|物理学|1|物理[ぶつり]を学[まな]ぶ　学习物理|train8|名詞|光や音、物の動きなどの決まりを調べる学問。
荷物[にもつ]|nimotsu|行李|1|荷物[にもつ]をまとめる　收拾行李|train15|名詞|出かける時に持っていく物。
改札[かいさつ]|kaisatsu|检票口|0|改札[かいさつ]を出[で]る　出检票口|bag1|名詞|駅で切符などを確かめる所。
探[さが]す|sagasu|寻找|0|鍵[かぎ]を探[さが]す　找钥匙|bag1|五段動詞|欲しい物や人を見つけようとする。
迎[むか]える|mukaeru|迎接|0|迎[むか]えに行[い]く　去接人|bag7|一段動詞|来る人を待って、会う。
比[くら]べる|kuraberu|比较|0|東京[とうきょう]と比[くら]べる　和东京比较|bag11|一段動詞|二つ以上のものの違いを調べる。
夕方[ゆうがた]|yūgata|傍晚|0|夕方[ゆうがた]の海[うみ]　傍晚的海|bag17|名詞|日が沈むころ。
名前[なまえ]|namae|名字|0|名前[なまえ]をつける　起名字|ink6|名詞|人や物を呼ぶための言葉。
受[う]け取[と]る|uketoru|接过|0|ペンを受[う]け取[と]る　接过笔|ink13|五段動詞|相手が出した物をもらう。
思[おも]い出[だ]す|omoidasu|想起|4|昔[むかし]を思[おも]い出[だ]す　想起从前|ink21|五段動詞|忘れていたことがもう一度心に浮かぶ。
揺[ゆ]れる|yureru|摇动|0|髪[かみ]が揺[ゆ]れる　头发飘动|ink27|一段動詞|右や左、前や後ろに動く。
`.trim().split('\n').map(row=>row.split('|'));


const chapters=[
 ['出会い','君と出会った春','君の名前','これは何？','僕の友達','好きな人'],
 ['いつもの一日','今、何時？','朝から夜まで','昨日と明日','一緒に食べよう','どこへ行く？'],
 ['町の風景','私の部屋','町を歩こう','今日の天気','好きな町','どっちがいい？'],
 ['願いとお願い','日本に行きたい','一緒に行こう','ちょっと待って','今、何してる？','いいですか？'],
 ['気持ちを伝える','僕にもできる','諦めたくない','行ったことがある','好きだから','夏の約束']
];
const blocks={
  "pro": [
    "pro1 pro2 pro3 pro4 pro5 pro6 pro7 pro8 pro9 pro10 pro11 pro12",
    "pro13 pro14 pro15 pro16 pro17 pro18 pro19 pro20 pro21 pro22 pro23 pro24 pro25 pro26 pro27 pro28 pro29 pro30 pro31 pro32 pro33",
    "pro34 pro35 pro36 pro37 pro38 pro39 pro40 pro41 pro42 pro43 pro44",
    "pro45 pro46 pro47 pro48 pro49 pro50 pro51 pro52 pro53 pro54"
  ],
  "train": [
    "train1 train2 train3 train4 train5 train6 train7",
    "train8 train9 train10 train11 train12 train13 train14 train15"
  ],
  "bag": [
    "bag1 bag2 bag3 bag4 bag5 bag6 bag7 bag8 bag9 bag10",
    "bag11 bag12 bag13 bag14 bag15 bag16 bag17 bag18 bag19 bag20"
  ],
  "ink": [
    "ink1 ink2 ink3 ink4 ink5 ink6 ink7 ink8 ink9",
    "ink10 ink11 ink12 ink13 ink14 ink15 ink16 ink17 ink18",
    "ink19 ink20 ink21 ink22 ink23 ink24 ink25 ink26 ink27 ink28 ink29 ink30"
  ],
  "grammar": [
    "grammar1 grammar2 grammar3 grammar4",
    "grammar5 grammar6 grammar7 grammar8",
    "grammar9 grammar10 grammar11",
    "grammar12 grammar13 grammar14",
    "grammar15 grammar16 grammar17 grammar18",
    "grammar19"
  ]
};
const scenes={
 pro:blocks.pro.join(' '),train:blocks.train.join(' '),bag:blocks.bag.join(' '),ink:blocks.ink.join(' '),
 grammar:blocks.grammar.flatMap((v,i)=>[i===2?'bag20 ':i===3?'pro2 ':'',v].join('')).join(' '),

 intro:'hi aoi yor name me from too',
 call:'morning what where aoiq full who',
 platform:'ask yes hi aoi yor name too again write summer',
 chunks:'stu me teacher friend school also name ren teacher2 before now',
 diary:'april day here station photo bye',
 seaside:'sea summer2 wind fire'
};
const kana=[
 ['あいうえお','アイウエオ','a i u e o'],['かきくけこ','カキクケコ','ka ki ku ke ko'],['さしすせそ','サシスセソ','sa shi su se so'],['たちつてと','タチツテト','ta chi tsu te to'],['なにぬねの','ナニヌネノ','na ni nu ne no'],['はひふへほ','ハヒフヘホ','ha hi fu he ho'],['まみむめも','マミムメモ','ma mi mu me mo'],['や ゆ よ','ヤ ユ ヨ','ya - yu - yo'],['らりるれろ','ラリルレロ','ra ri ru re ro'],['わ   を','ワ   ヲ','wa - - - o'],['ん','ン','n']
];
