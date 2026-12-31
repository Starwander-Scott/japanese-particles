// Key | speaker | phrase boundaries and kanji readings | romaji | Chinese | learning note | optional speech text
const lines = `
sea|m|海[うみ]が/見[み]えた。|Umi ga / mieta.|看见海了。|見えた 是 見える 的过去式。电车驶出隧道，海一下子出现在眼前。
hi|a|初[はじ]めまして。|Hajimemashite.|初次见面。|第一次见面时用。第二天再遇见，换成 おはよう 或 こんにちは。
aoi|a|海野[うみの] 葵[あおい]です。|Umino Aoi desu.|我叫海野葵。|自报姓名时，直接说「姓名＋です」就很自然。|うみの あおいです。
yor|a|よろしく/お願[ねが]いします。|Yoroshiku / onegai shimasu.|请多关照。|初次见面时，常把这句放在自我介绍的末尾。|よろしくおねがいします。
name|m|チェン・シアです。|Chen Shia desu.|我叫陈夏。|这里用片假名近似记录中文姓名的发音。|チェン シアです。
me|m|私[わたし]は/留学生[りゅうがくせい]です。|Watashi wa / ryūgakusei desu.|我是留学生。|は 提出话题，读 wa。留学生 一词说明身份。
from|m|中国[ちゅうごく]から/来[き]ました。|Chūgoku kara / kimashita.|我从中国来。|から 表示起点。来ました 表示已经来到了这里，先把整句读熟。
too|m|こちらこそ、/よろしく/お願[ねが]いします。|Kochira koso, / yoroshiku / onegai shimasu.|我也请你多多关照。|こちらこそ 用来回应对方的客气话。
ask|a|すみません、/チェンさんですか。|Sumimasen, / Chen-san desu ka?|请问，你是陈同学吗？|开口搭话先说 すみません。姓名后加 さん 表示礼貌。
yes|m|はい、/そうです。|Hai, / sō desu.|对，是我。|そうです 是对对方猜测的肯定。
again|a|もう/一度[いちど]/お願[ねが]いします。|Mō / ichido / onegai shimasu.|请再说一遍。|没听清名字时就用这句。もう一度 是「再一次」。
write|m|ここに/書[か]きますね。|Koko ni / kakimasu ne.|我写在这里吧。|に 标出落笔的位置。句尾的 ね 让语气更柔和。
summer|a|夏[なつ]の/「夏[なつ]」だね。|Natsu no / “natsu” da ne.|是夏天的那个「夏」啊。|だね 是比较亲近的说法。刚认识的人也可以说 ですね。|なつの、なつだね。
school|a|私[わたし]は/大学生[だいがくせい]です。|Watashi wa / daigakusei desu.|我是大学生。|把名字换成身份，句尾仍是 です。
stu|m|私[わたし]は/学生[がくせい]です。|Watashi wa / gakusei desu.|我是学生。|介绍自己时，先把「私は」作为一个语块读出来。
teacher|a|あの人[ひと]は/先生[せんせい]です。|Ano hito wa / sensei desu.|那位是老师。|换掉 は 前面的话题，介绍的就成了另一个人。
friend|m|葵[あおい]さんは/友達[ともだち]です。|Aoi-san wa / tomodachi desu.|葵是我的朋友。|对方知道是谁的朋友时，「我的」可以省略。|あおいさんはともだちです。
also|a|私[わたし]も/学生[がくせい]です。|Watashi mo / gakusei desu.|我也是学生。|回应「我是学生」时，用 も 替换 は。
ren|r|橘[たちばな] 蓮[れん]です。|Tachibana Ren desu.|我叫橘蓮。|日语姓名一般先说姓，再说名。|たちばな れんです。
teacher2|a|佐藤[さとう]です。|Satō desu.|我姓佐藤。|向他人介绍自己时，自己的名字后面不加 さん。
before|m|去年[きょねん]は/高校生[こうこうせい]でした。|Kyonen wa / kōkōsei deshita.|去年我还是高中生。|说过去的身份，用 でした。这里的 きょ 只占一拍。
now|m|今[いま]は/大学生[だいがくせい]です。|Ima wa / daigakusei desu.|现在我是大学生。|和上一句对照着读，留意 でした 和 です 的区别。
bye|a|また/明日[あした]。|Mata / ashita.|明天见。|同龄朋友间轻松的道别。|またあした。
april|m|四月[しがつ]七日[なのか]。|Shigatsu nanoka.|四月七日。|日期里的「七日」读 なのか。|しがつ なのか。
day|m|今日[きょう]は/いい/天気[てんき]です。|Kyō wa / ii / tenki desu.|今天天气很好。|「今日は」在这里读 kyō wa，意思是「今天」。问好时的 こんにちは 读 konnichiwa。|きょうはいいてんきです。
here|m|ここは/青凪町[あおなぎちょう]です。|Koko wa / Aonagi-chō desu.|这里是青凪町。|话题也可以是地点。ここ 指说话人所在的地方。|ここはあおなぎちょうです。
station|m|駅[えき]で/葵[あおい]さんに/会[あ]いました。|Eki de / Aoi-san ni / aimashita.|我在车站见到了葵。|駅で 交代见面的地方，葵さんに 说明见到了谁。|えきであおいさんにあいました。
photo|a|写真[しゃしん]が/好[す]きです。|Shashin ga / suki desu.|我喜欢摄影。|好きです 表示喜欢，喜欢的对象用 が 标出。
morning|m|おはよう、/蓮[れん]。|Ohayō, / Ren.|早啊，蓮。|两个好朋友在通话，所以用了简短的 おはよう。|おはよう、れん。
what|r|おはよう。/どうした？|Ohayō. / Dō shita?|早啊。怎么了？|朋友察觉不对劲时常问 どうした？
where|m|葵[あおい]、/見[み]なかった？|Aoi, / minakatta?|你有没有看见葵？|見なかった 是 見る 的过去否定形。在这里用疑问语气向对方打听。|あおい、みなかった？
aoiq|r|……葵[あおい]？|…Aoi?|……葵？|名字末尾声调上扬，表示疑惑。|あおい？
full|m|うん。/海野[うみの] 葵[あおい]。|Un. / Umino Aoi.|嗯，海野葵。|うん 是朋友间的肯定回答。|うん。うみのあおい。
who|r|誰[だれ]、/それ？|Dare, / sore?|那是谁？|很随意的口语。对陌生人可问「どなたですか」。|だれ、それ？
summer2|a|夏[なつ]が/来[き]た。|Natsu ga / kita.|夏天来了。|来た 是 来ました 的普通体。一句短话也能交代季节变化。
wind|a|風鈴[ふうりん]の/音[おと]が/聞[き]こえる。|Fūrin no / oto ga / kikoeru.|能听见风铃声。|風鈴の音 是一个整体。聞こえる 表示声音自然传到耳边。
fire|a|花火[はなび]が/見[み]えるよ。|Hanabi ga / mieru yo.|能看到烟花哦。|把「海が見えた」里的海换成烟花，见到的景色就变了。|はなびがみえるよ。
`.trim().split('\n').map(row=>row.split('|'));
