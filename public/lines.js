// Key | speaker | phrase boundaries and kanji readings | romaji | Chinese | learning note | optional speech text
const lines = `
sea|m|海[うみ]が/見[み]えた。|Umi ga / mieta.|看见海了。|「見えた」は「見える」の過去形。
hi|a|初[はじ]めまして。|Hajimemashite.|初次见面。|初めて会う時のあいさつ。
aoi|a|海野[うみの] 葵[あおい]です。|Umino Aoi desu.|我叫海野葵。|名前の後に「です」を付けて名乗る。|うみの あおいです。
yor|a|よろしく/お願[ねが]いします。|Yoroshiku / onegai shimasu.|请多关照。|自己紹介の最後に添えるあいさつ。|よろしくおねがいします。
name|m|チェン・シアです。|Chen Shia desu.|我叫陈夏。|外国の名前はカタカナで書くことが多い。|チェン シアです。
me|m|私[わたし]は/留学生[りゅうがくせい]です。|Watashi wa / ryūgakusei desu.|我是留学生。|「は」は話題を示す。発音は「わ」。
from|m|中国[ちゅうごく]から/来[き]ました。|Chūgoku kara / kimashita.|我从中国来。|「から」は出発点を示す。
too|m|こちらこそ、/よろしく/お願[ねが]いします。|Kochira koso, / yoroshiku / onegai shimasu.|我也请你多多关照。|「こちらこそ」は、同じ気持ちを相手に返す言葉。
ask|a|すみません、/チェンさんですか。|Sumimasen, / Chen-san desu ka?|请问，你是陈同学吗？|知らない人に声をかける時の「すみません」。
yes|m|はい、/そうです。|Hai, / sō desu.|对，是我。|相手の言ったことを肯定する。
again|a|もう/一度[いちど]/お願[ねが]いします。|Mō / ichido / onegai shimasu.|请再说一遍。|聞き取れなかった時に、もう一度言ってもらう。
write|m|ここに/書[か]きますね。|Koko ni / kakimasu ne.|我写在这里吧。|「に」は文字を書く場所を示す。
summer|a|夏[なつ]の/「夏[なつ]」だね。|Natsu no / “natsu” da ne.|是夏天的那个「夏」啊。|「だね」は親しい話し方。丁寧に言うと「ですね」。|なつの、なつだね。
school|a|私[わたし]は/大学生[だいがくせい]です。|Watashi wa / daigakusei desu.|我是大学生。|名前と同じように、身分も「です」で伝えられる。
stu|m|私[わたし]は/学生[がくせい]です。|Watashi wa / gakusei desu.|我是学生。|「私は」で話題を示す。
teacher|a|あの人[ひと]は/先生[せんせい]です。|Ano hito wa / sensei desu.|那位是老师。|「あの人」は、二人から離れた所にいる人。
friend|m|葵[あおい]さんは/友達[ともだち]です。|Aoi-san wa / tomodachi desu.|葵是我的朋友。|誰の友達か分かる時は「私の」を省く。|あおいさんはともだちです。
also|a|私[わたし]も/学生[がくせい]です。|Watashi mo / gakusei desu.|我也是学生。|自分も同じなら、「は」を「も」に替える。
ren|r|橘[たちばな] 蓮[れん]です。|Tachibana Ren desu.|我叫橘蓮。|日本の名前は普通、名字、名前の順で言う。|たちばな れんです。
teacher2|a|佐藤[さとう]です。|Satō desu.|我姓佐藤。|自分の名前に「さん」は付けない。
before|m|去年[きょねん]は/高校生[こうこうせい]でした。|Kyonen wa / kōkōsei deshita.|去年我还是高中生。|「でした」は「です」の過去形。
now|m|今[いま]は/大学生[だいがくせい]です。|Ima wa / daigakusei desu.|现在我是大学生。|去年は高校生で、今は大学生。
bye|a|また/明日[あした]。|Mata / ashita.|明天见。|友達と別れる時のあいさつ。|またあした。
april|m|四月[しがつ]七日[なのか]。|Shigatsu nanoka.|四月七日。|四月は「しがつ」、七日は「なのか」と読む。|しがつ なのか。
day|m|今日[きょう]は/いい/天気[てんき]です。|Kyō wa / ii / tenki desu.|今天天气很好。|「今日は」はここでは「きょうは」と読む。|きょうはいいてんきです。
here|m|ここは/青凪町[あおなぎちょう]です。|Koko wa / Aonagi-chō desu.|这里是青凪町。|「ここ」は話している人がいる場所。|ここはあおなぎちょうです。
station|m|駅[えき]で/葵[あおい]さんに/会[あ]いました。|Eki de / Aoi-san ni / aimashita.|我在车站见到了葵。|「で」は場所、「に」は会った相手を示す。|えきであおいさんにあいました。
photo|a|写真[しゃしん]が/好[す]きです。|Shashin ga / suki desu.|我喜欢摄影。|好きなものには「が」を付ける。
morning|m|おはよう、/蓮[れん]。|Ohayō, / Ren.|早啊，蓮。|友達同士の朝のあいさつ。|おはよう、れん。
what|r|おはよう。/どうした？|Ohayō. / Dō shita?|早啊。怎么了？|相手の様子が気になる時に聞く言葉。
where|m|葵[あおい]、/見[み]なかった？|Aoi, / minakatta?|你有没有看见葵？|「見なかった」は「見る」の過去の否定形。|あおい、みなかった？
aoiq|r|……葵[あおい]？|…Aoi?|……葵？|名前の最後を上げて聞き返す。|あおい？
full|m|うん。/海野[うみの] 葵[あおい]。|Un. / Umino Aoi.|嗯，海野葵。|「うん」は「はい」のくだけた言い方。|うん。うみのあおい。
who|r|誰[だれ]、/それ？|Dare, / sore?|那是谁？|親しい相手に、誰のことか聞き返す。|だれ、それ？
summer2|a|夏[なつ]が/来[き]た。|Natsu ga / kita.|夏天来了。|「来た」は「来ました」の普通形。
wind|a|風鈴[ふうりん]の/音[おと]が/聞[き]こえる。|Fūrin no / oto ga / kikoeru.|能听见风铃声。|自然に耳に入る音には「聞こえる」を使う。
fire|a|花火[はなび]が/見[み]えるよ。|Hanabi ga / mieru yo.|能看到烟花哦。|「よ」は、相手がまだ知らないことを伝える時に使う。|はなびがみえるよ。
pro1|n|駅[えき]の/時計[とけい]を/見[み]た。|Eki no / tokei o / mita.|我看了一眼车站的时钟。|
pro2|n|もう/四十分[よんじゅっぷん]も/待[ま]っているのに、/葵[あおい]は/まだ/来[こ]ない。|Mō / yonjuppun mo / matte iru noni, / Aoi wa / mada / konai.|明明已经等了整整四十分钟，葵却还没来。|時間の後の「も」は、思ったより長いという気持ち。「のに」の後に予想と違うことが続く。
pro3|n|いつも/時間[じかん]に/うるさい/彼女[かのじょ]が、/こんなに/遅[おく]れるのは/珍[めずら]しい。|Itsumo / jikan ni / urusai / kanojo ga, / konna ni / okureru no wa / mezurashii.|平时那么在意时间的她，迟到这么久实在少见。|「時間にうるさい」は、約束の時間をきちんと守るように言う人のこと。
pro4|n|昨日[きのう]の/夜[よる]、/花火大会[はなびたいかい]が/終[お]わってから、/僕[ぼく]たちは/駅[えき]の/前[まえ]で/別[わか]れた。|Kinō no / yoru, / hanabi taikai ga / owatte kara, / bokutachi wa / eki no / mae de / wakareta.|昨晚烟花大会结束后，我们在车站前分别了。|「終わってから」は、終わったあとで。
pro5|a|じゃあ、/明日[あした]の/朝[あさ]、/八時[はちじ]に/ここで/会[あ]おうね。|Jā, / ashita no / asa, / hachiji ni / koko de / aō ne.|那明天早上八点，在这里见哦。|会おう＝会いましょう。親しい人を誘う言い方。
pro6|m|八時[はちじ]？/ちょっと/早[はや]くない？|Hachiji? / Chotto / hayakunai?|八点？不会有点早吗？|「早くない？」は、早いと思うけど、どう？ と相手に聞く言い方。
pro7|a|何[なに]/言[い]ってるの。/夏休[なつやす]みは/もうすぐ/終[お]わるんだよ。|Nani / itteru no. / Natsuyasumi wa / mō sugu / owaru n da yo.|你说什么呢，暑假马上就要结束了。|「何を言っているの」から「を」と「い」が消えている。
pro8|a|もっと/いろんな/ところに/行[い]きたいじゃん。|Motto / ironna / tokoro ni / ikitai jan.|我还想去更多地方玩呢。|「じゃん」は会話でよく使う。ここでは相手にも分かってほしい気持ち。
pro9|m|分[わ]かったよ。/じゃあ、/遅[おく]れた/人[ひと]が/朝[あさ]ごはんを/おごるってことで。|Wakatta yo. / Jā, / okureta / hito ga / asagohan o / ogoru tte koto de.|知道啦。那就说好了，迟到的人请吃早餐。|「ってことで」は「ということで、決まりだね」の短い形。おごる＝相手の分も払う。
pro10|a|いいよ。/絶対[ぜったい]に/負[ま]けないから！|Ii yo. / Zettai ni / makenai kara!|好啊，我绝对不会输的！|
pro11|n|そう/言[い]って、/彼女[かのじょ]は/笑[わら]いながら/手[て]を/振[ふ]った。|Sō / itte, / kanojo wa / warai nagara / te o / futta.|说完，她笑着向我挥了挥手。|笑いながら手を振る。二つの動作を同時にしている。
pro12|n|それが、/僕[ぼく]が/最後[さいご]に/見[み]た/彼女[かのじょ]の/笑顔[えがお]だった。|Sore ga, / boku ga / saigo ni / mita / kanojo no / egao datta.|那是我最后一次看见她的笑容。|「僕が最後に見た」が後ろの「彼女の笑顔」を説明する。
pro13|n|僕[ぼく]は/駅[えき]の/近[ちか]くの/パン屋[や]で、/彼女[かのじょ]が/好[す]きな/クリームパンを/二[ふた]つ/買[か]っておいた。|Boku wa / eki no / chikaku no / pan'ya de, / kanojo ga / suki na / kurīmupan o / futatsu / katte oita.|我提前在车站附近的面包店买了两个她喜欢的奶油面包。|「買っておく」は、あとで必要になるので先に買うこと。
pro14|n|まだ/少[すこ]し/温[あたた]かい。|Mada / sukoshi / atatakai.|现在还有些温热。|
pro15|n|スマホを/取[と]り出[だ]して、/もう/一度[いちど]/電話[でんわ]を/かけてみた。|Sumaho o / toridashite, / mō / ichido / denwa o / kakete mita.|我拿出手机，试着又拨了一次电话。|「〜てみる」は、どうなるか知りたくて試すこと。
pro16|n|やっぱり、/出[で]ない。|Yappari, / denai.|果然，还是没人接。|電話をかけるのは僕。電話に出ないのは葵。
pro17|n|仕方[しかた]が/ないので、/昨日[きのう]/一緒[いっしょ]に/花火[はなび]を/見[み]に/行[い]った/蓮[れん]に/電話[でんわ]することにした。|Shikata ga / nai node, / kinō / issho ni / hanabi o / mi ni / itta / Ren ni / denwa suru koto ni shita.|没办法，我决定给昨天一起去看烟花的莲打个电话。|「〜ことにした」は自分で決めたこと。長い文の中心は「蓮に電話することにした」。
pro18|m|もしもし、/蓮[れん]？/今[いま]、/大丈夫[だいじょうぶ]？|Moshimoshi, / Ren? / Ima, / daijōbu?|喂，莲？现在方便吗？|
pro19|r|おはよう。/どうしたんだよ、/こんな/朝[あさ]/早[はや]くから。|Ohayō. / Dō shita n da yo, / konna / asa / hayaku kara.|早啊。怎么了，一大清早的。|
pro20|m|葵[あおい]、/そっちに/いない？|Aoi, / sotchi ni / inai?|葵在你那边吗？|
pro21|r|……あおい？|…Aoi?|……葵？|
pro22|m|うん。/昨日[きのう]から/連絡[れんらく]が/取[と]れなくてさ。|Un. / Kinō kara / renraku ga / torenakute sa.|嗯。从昨天开始就联系不上她了。|「連絡が取れない」は、電話やメッセージで相手と話せないこと。
pro23|m|今朝[けさ]、/一緒[いっしょ]に/出[で]かける/約束[やくそく]を/してたんだけど、/まだ/来[こ]ないんだ。|Kesa, / issho ni / dekakeru / yakusoku o / shiteta n da kedo, / mada / konai n da.|我们约好今天早上一起出去的，可她到现在都还没来。|してた＝していた。「んだけど」の前で事情を説明している。
pro24|n|少[すこ]しの/間[あいだ]、/電話[でんわ]の/向[む]こうから/何[なに]も/聞[き]こえなかった。|Sukoshi no / aida, / denwa no / mukō kara / nani mo / kikoenakatta.|有那么一会儿，电话那头什么声音也没有。|
pro25|r|なあ、/チェン。|Nā, / Chen.|我说，陈。|
pro26|m|何[なに]？|Nani?|怎么了？|
pro27|r|その、/あおいって……/誰[だれ]？|Sono, / Aoi tte… / dare?|那个，你说的葵……是谁啊？|「あおいって」は「あおいという人は」。名前を話題にする「って」。
pro28|n|一瞬[いっしゅん]、/何[なに]を/言[い]っているのか/分[わ]からなかった。|Isshun, / nani o / itte iru no ka / wakaranakatta.|一瞬间，我没明白他在说什么。|「何を言っているのか」という疑問が文の中に入っている。
pro29|m|何[なん]だよ、/急[きゅう]に。/海野[うみの]葵[あおい]だよ。|Nan da yo, / kyū ni. / Umino Aoi da yo.|你突然说什么呢。海野葵啊。|
pro30|m|昨日[きのう]、/お前[まえ]が/僕[ぼく]たちの/写真[しゃしん]を/撮[と]ってくれただろ？|Kinō, / omae ga / bokutachi no / shashin o / totte kureta daro?|昨天你不是还帮我们拍了照片吗？|「〜てくれた」には相手が自分のためにしたという意味がある。
pro31|r|写真[しゃしん]？/ああ、/灯台[とうだい]の/前[まえ]で/撮[と]った/やつ？|Shashin? / Ā, / tōdai no / mae de / totta / yatsu?|照片？啊，你说在灯塔前拍的那张？|「やつ」はここでは写真のこと。くだけた会話で使う。
pro32|m|そうそう、/それ！|Sō sō, / sore!|对对，就是那张！|
pro33|r|でも、/あの/時[とき]、/そこに/いたのは/お前[まえ]/一人[ひとり]だったぞ。|Demo, / ano / toki, / soko ni / ita no wa / omae / hitori datta zo.|可是，那时候在那里的人只有你一个啊。|「そこにいたのは」でいったん止めて、答えの「お前一人」を強く言う。
pro34|n|冗談[じょうだん]だと/思[おも]った。|Jōdan da to / omotta.|我以为他在开玩笑。|
pro35|n|でも、/蓮[れん]の/声[こえ]は/いつもと/違[ちが]っていた。|Demo, / Ren no / koe wa / itsumo to / chigatte ita.|可是，莲的声音和平时不一样。|
pro36|n|僕[ぼく]は/急[いそ]いで/鞄[かばん]の/中[なか]から/黒[くろ]い/ノートを/取[と]り出[だ]した。|Boku wa / isoide / kaban no / naka kara / kuroi / nōto o / toridashita.|我急忙从包里拿出那本黑色的笔记本。|
pro37|n|昨日[きのう]/撮[と]った/写真[しゃしん]が、/その/中[なか]に/入[はい]っている/はずだ。|Kinō / totta / shashin ga, / sono / naka ni / haitte iru / hazu da.|昨天拍的照片应该就夹在里面。|「はずだ」は、理由があってきっとそうだと思うときに使う。
pro38|n|白[しろ]い/灯台[とうだい]。/暗[くら]い/海[うみ]。/夜空[よぞら]に/広[ひろ]がる/赤[あか]い/花火[はなび]。|Shiroi / tōdai. / Kurai / umi. / Yozora ni / hirogaru / akai / hanabi.|白色的灯塔。漆黑的大海。在夜空中绽放的红色烟花。|
pro39|n|全部[ぜんぶ]、/覚[おぼ]えている/通[とお]りだった。|Zenbu, / oboete iru / tōri datta.|一切都和我记忆中的一样。|「〜通り」は、何かと同じという意味。例は「地図の通りに歩く」。
pro40|n|ただ、/一[ひと]つだけ/違[ちが]っていた。|Tada, / hitotsu dake / chigatte ita.|唯独有一个地方不同。|
pro41|n|写真[しゃしん]の/中[なか]に、/葵[あおい]が/いない。|Shashin no / naka ni, / Aoi ga / inai.|照片里没有葵。|
pro42|n|僕[ぼく]は/一人[ひとり]で/笑[わら]っていた。|Boku wa / hitori de / waratte ita.|我独自一人笑着。|
pro43|n|そして、/右手[みぎて]を/誰[だれ]も/いない/場所[ばしょ]に/伸[の]ばしていた。|Soshite, / migite o / dare mo / inai / basho ni / nobashite ita.|右手伸向了一片空无一人的地方。|「誰もいない」が場所を説明する。「誰かいる」と比べてみよう。
pro44|n|じゃあ、/あの/時[とき]、/僕[ぼく]は/誰[だれ]の/手[て]を/握[にぎ]っていたんだろう。|Jā, / ano / toki, / boku wa / dare no / te o / nigitte ita n darō.|那么，那个时候，我究竟牵着谁的手呢？|「んだろう」は、ここでは自分に問いかける言い方。
pro45|n|ノートの/最初[さいしょ]の/ページを/開[ひら]いた。|Nōto no / saisho no / pēji o / hiraita.|我翻开了笔记本的第一页。|
pro46|n|そこには、/見慣[みな]れた/青[あお]い/字[じ]で、/三[みっ]つの/短[みじか]い/文[ぶん]が/書[か]いてあった。|Soko ni wa, / minareta / aoi / ji de, / mittsu no / mijikai / bun ga / kaite atta.|上面用熟悉的蓝色笔迹，写着三个简短的句子。|「書いてある」は、誰かが前に書いて、今もそこに字が残っていること。
pro47|a|はじめまして。|Hajimemashite.|初次见面。|
pro48|a|海野[うみの]葵[あおい]です。|Umino Aoi desu.|我叫海野葵。|
pro49|a|これから/よろしく/お願[ねが]いします。|Kore kara / yoroshiku / onegai shimasu.|今后请多多关照。|
pro50|n|四月[しがつ]七日[なのか]。|Shigatsu nanoka.|四月七日。|
pro51|n|僕[ぼく]たちが/初[はじ]めて/出会[であ]った/日[ひ]だ。|Bokutachi ga / hajimete / deatta / hi da.|那是我们第一次相遇的日子。|
pro52|n|あの/日[ひ]の/ことは、/今[いま]でも/はっきり/覚[おぼ]えている。|Ano / hi no / koto wa, / ima demo / hakkiri / oboete iru.|直到现在，我依然清楚地记得那天的事。|
pro53|n|あの/時[とき]の/僕[ぼく]は、/まだ/知[し]らなかった。|Ano / toki no / boku wa, / mada / shiranakatta.|那时候的我，还不知道。|
pro54|n|たった/四[よん]か月[げつ]後[ご]、/この/世界[せかい]で/彼女[かのじょ]の/ことを/覚[おぼ]えている/人[ひと]が、/僕[ぼく]/一人[ひとり]に/なってしまうなんて。|Tatta / yonkagetsu go, / kono / sekai de / kanojo no / koto o / oboete iru / hito ga, / boku / hitori ni / natte shimau nante.|仅仅四个月后，在这个世界上，还记得她的人竟然只剩下我一个。|前の「知らなかった」の内容がこの文。最後の「なんて」に驚きや悲しみが残る。
train1|n|長[なが]い/トンネルを/抜[ぬ]けると、/急[きゅう]に/車内[しゃない]が/明[あか]るくなった。|Nagai / tonneru o / nukeru to, / kyū ni / shanai ga / akaruku natta.|穿过漫长的隧道，车厢里突然明亮了起来。|「〜と」は、一つのことが起こったすぐ後に、次のことが起こるときに使う。
train2|n|窓[まど]の/外[そと]には、/青[あお]い/海[うみ]が/広[ひろ]がっていた。|Mado no / soto ni wa, / aoi / umi ga / hirogatte ita.|窗外，一片蔚蓝的大海铺展在眼前。|「広がっていた」は、その時に見えた景色の様子を表す。
train3|n|思[おも]わず、/鞄[かばん]から/カメラを/取[と]り出[だ]した。|Omowazu, / kaban kara / kamera o / toridashita.|我下意识地从包里拿出了相机。|「思わず」は、考えるより先に体が動いたときに使う。
train4|m|わあ、/きれいだな……|Wā, / kirei da na…|哇，好漂亮啊……|一人で感じたことを口にするとき、最後に「な」を付けることがある。
train5|n|海[うみ]の/近[ちか]くに/住[す]むのは、/子供[こども]の/頃[ころ]からの/夢[ゆめ]だった。|Umi no / chikaku ni / sumu no wa, / kodomo no / koro kara no / yume datta.|住在大海附近，是我从小以来的梦想。|「住むの」の「の」は、動作を名詞のように使うための言葉。
train6|n|僕[ぼく]の/故郷[ふるさと]には/海[うみ]が/ない。|Boku no / furusato ni wa / umi ga / nai.|我的家乡没有海。|
train7|n|だから、/小[ちい]さい/頃[ころ]は、/海[うみ]を/見[み]るたびに、/どうして/こんなに/たくさんの/水[みず]が/あるんだろうと/不思議[ふしぎ]に/思[おも]っていた。|Dakara, / chiisai / koro wa, / umi o / miru tabi ni, / dōshite / konna ni / takusan no / mizu ga / aru n darō to / fushigi ni / omotte ita.|所以小时候每次看见大海，我都会感到不可思议，心想，为什么这里会有这么多水呢？|「見るたびに」は「見ると、いつも」。「どうして」から「だろう」までが、子供の頃の僕の疑問。
train8|n|今[いま]は/大学[だいがく]で/物理[ぶつり]を/勉強[べんきょう]している。|Ima wa / daigaku de / butsuri o / benkyō shite iru.|现在，我在大学里学习物理。|
train9|n|もちろん、/海[うみ]が/どうやって/できたのか、/ある/程度[ていど]は/説明[せつめい]できる。|Mochiron, / umi ga / dō yatte / dekita no ka, / aru / teido wa / setsumei dekiru.|当然，对于大海究竟是如何形成的，我已经能在一定程度上作出解释了。|「どうやって」は方法を尋ねる言葉。「ある程度」は全部ではないが、いくらかは、という意味。
train10|n|それでも、/こうして/本物[ほんもの]の/海[うみ]を/目[め]の/前[まえ]にすると、/やっぱり/不思議[ふしぎ]な/気持[きも]ちに/なる。|Soredemo, / kō shite / honmono no / umi o / me no / mae ni suru to, / yappari / fushigi na / kimochi ni / naru.|即便如此，当真正的大海出现在眼前时，还是会有一种不可思议的感觉。|「それでも」は、前の文から予想したことと違う話を続けるときに使う。
train11|n|写真[しゃしん]を/撮[と]ろうとした/時[とき]、/車内[しゃない]に/アナウンスが/流[なが]れた。|Shashin o / torō to shita / toki, / shanai ni / anaunsu ga / nagareta.|正当我准备拍照的时候，车厢里响起了广播。|「撮ろうとした」は、カメラを構えて、これから撮るところ。まだ撮っていない。
train12|b|まもなく、/青凪町[あおなぎちょう]、/青凪町[あおなぎちょう]です。|Mamonaku, / Aonagichō, / Aonagichō desu.|前方即将到达青凪町，青凪町。|「まもなく」は「もうすぐ」より丁寧な言い方。駅や電車でよく聞く。
train13|b|お降[お]りの/お客様[きゃくさま]は、/お忘[わす]れ物[もの]の/ないように/ご注意[ちゅうい]ください。|Oori no / okyakusama wa, / owasuremono no / nai yō ni / gochūi kudasai.|准备下车的乘客，请注意不要遗忘随身物品。|「お降りのお客様」は、ここで電車を降りる人のこと。
train14|n|あ、/もう/着[つ]くのか。|A, / mō / tsuku no ka.|啊，这就要到了吗？|
train15|n|僕[ぼく]は/慌[あわ]てて/荷物[にもつ]を/まとめた。|Boku wa / awatete / nimotsu o / matometa.|我慌忙收拾起行李。|
bag1|n|改札[かいさつ]を/出[で]ると、/オレンジ色[いろ]の/鞄[かばん]を/持[も]った/女[おんな]の/子[こ]が、/何[なに]かを/探[さが]しているようだった。|Kaisatsu o / deru to, / orenji-iro no / kaban o / motta / onna no / ko ga, / nanika o / sagashite iru yō datta.|走出检票口后，我看见一个背着橙色挎包的女孩，似乎正在寻找什么。|「ようだった」は、その時に見た様子から判断したこと。何を探しているかはまだ分からない。
bag2|n|彼女[かのじょ]は/手[て]に/持[も]っている/紙[かみ]と/僕[ぼく]の/顔[かお]を/何度[なんど]か/見比[みくら]べてから、/こちらに/向[む]かって/歩[ある]いてきた。|Kanojo wa / te ni / motte iru / kami to / boku no / kao o / nando ka / mikurabete kara, / kochira ni / mukatte / aruite kita.|她把手里的纸和我的脸来回对照了好几次，然后朝我走来。|「紙と僕の顔を見比べる」は、二つを交互に見ること。「歩いてきた」は僕の方に近づく動き。
bag3|a|すみません。/もしかして、/中国[ちゅうごく]から/来[き]た/留学生[りゅうがくせい]の/チェンさんですか？|Sumimasen. / Moshikashite, / Chūgoku kara / kita / ryūgakusei no / Chen-san desu ka?|不好意思，请问你是不是从中国来的留学生陈同学？|「もしかして」は、自信がないときに予想を相手に確かめる言葉。
bag4|m|はい、/そうです。/えっと……|Hai, / sō desu. / Etto…|是的，没错。那个……|
bag5|a|あっ、/ごめんなさい。/自己紹介[じこしょうかい]が/まだでしたね。|A, / gomennasai. / Jikoshōkai ga / mada deshita ne.|啊，抱歉，我还没有自我介绍呢。|「まだでしたね」は、今までにしていないことに気づいた言い方。
bag6|a|海野[うみの]葵[あおい]です。/大学[だいがく]の/国際交流[こくさいこうりゅう]サークルの/メンバーです。|Umino Aoi desu. / Daigaku no / kokusai kōryū sākuru no / menbā desu.|我叫海野葵，是大学国际交流社团的成员。|
bag7|a|今日[きょう]は/チェンさんを/迎[むか]えに/来[き]ました。|Kyō wa / Chen-san o / mukae ni / kimashita.|今天是来接陈同学的。|「迎えに来る」の「に」は目的。駅まで友達を迎えに行く、とも言う。
bag8|m|わざわざ/ありがとうございます。/チェン・シアです。/よろしく/お願[ねが]いします。|Wazawaza / arigatō gozaimasu. / Chen Shia desu. / Yoroshiku / onegai shimasu.|谢谢你特意跑一趟。我叫陈夏，请多多关照。|「わざわざ」を付けると、相手が自分のために時間を使ってくれたことへの感謝が伝わる。
bag9|a|こちらこそ！/日本[にほん]に/来[く]るのは/初[はじ]めてですか？|Kochira koso! / Nihon ni / kuru no wa / hajimete desu ka?|我才要请你多多关照呢！你是第一次来日本吗？|
bag10|m|いいえ、/二回目[にかいめ]です。/三年前[さんねんまえ]に/家族[かぞく]と/一緒[いっしょ]に/東京[とうきょう]へ/旅行[りょこう]に/来[き]たことが/あります。|Iie, / nikaime desu. / Sannen mae ni / kazoku to / issho ni / Tōkyō e / ryokō ni / kita koto ga / arimasu.|不是，这是第二次。三年前，我曾经和家人一起来东京旅游过。|「二回目」は今が何回目かを表す。「来たことがある」は以前の経験。
bag11|a|へえ、/そうなんですか。/じゃあ、/東京[とうきょう]と/比[くら]べて、/この/町[まち]は/どうですか？|Hē, / sō nan desu ka. / Jā, / Tōkyō to / kurabete, / kono / machi wa / dō desu ka?|诶，是这样啊。那么，和东京相比，你觉得这座小镇怎么样？|「東京と比べて」の東京は、違いを考えるときの基準。
bag12|m|まだ/駅[えき]しか/見[み]ていないので、/よく/分[わ]からないですけど……|Mada / eki shika / mite inai node, / yoku / wakaranai desu kedo…|因为目前为止我还只看到了车站，所以也不太清楚……|「しか」は後ろに否定が続く。「駅しか見ていない」＝「見たのは駅だけ」。
bag13|n|僕[ぼく]が/そう/答[こた]えると、/彼女[かのじょ]は/急[きゅう]に/笑[わら]い出[だ]した。|Boku ga / sō / kotaeru to, / kanojo wa / kyū ni / waraidashita.|我这么回答后，她突然笑了起来。|「笑い出す」は、急に笑い始めること。
bag14|a|あはは、/それも/そうですね。/変[へん]なこと/聞[き]いちゃった。|Ahaha, / sore mo / sō desu ne. / Hen na koto / kiichatta.|哈哈哈，说的也是呢。我好像问了个奇怪的问题。|「聞いちゃった」は「聞いてしまった」。質問したあとで少し恥ずかしくなった。
bag15|m|でも、/電車[でんしゃ]から/見[み]た/海[うみ]は/本当[ほんとう]に/きれいでした。|Demo, / densha kara / mita / umi wa / hontō ni / kirei deshita.|不过，从电车上看到的大海真的很漂亮。|
bag16|a|でしょう？/私[わたし]、/この/町[まち]の/海[うみ]が/大好[だいす]きなんです。|Deshō? / Watashi, / kono / machi no / umi ga / daisuki nan desu.|对吧？我特别喜欢这座小镇的大海。|「でしょう？」と語尾を上げて、相手もそう思うかどうかを確かめる。
bag17|a|特[とく]に/夕方[ゆうがた]の/海[うみ]。/天気[てんき]が/いい/日[ひ]は、/空[そら]も/海[うみ]も/全部[ぜんぶ]/オレンジ色[いろ]に/なるんですよ。|Toku ni / yūgata no / umi. / Tenki ga / ii / hi wa, / sora mo / umi mo / zenbu / orenji-iro ni / naru n desu yo.|尤其是傍晚的大海。天气好的时候，天空和大海都会变成橙色哦。|「空も海も」で二つを並べる。色や状態の変化は「〜になる」。
bag18|m|それは/ぜひ/見[み]てみたいですね。|Sore wa / zehi / mite mitai desu ne.|那我一定想亲眼看看呢。|「見てみたい」は「見る」＋「〜てみる」＋「〜たい」。自分で試したい気持ち。
bag19|a|じゃあ、/今度[こんど]/一緒[いっしょ]に/見[み]に/行[い]きましょう！|Jā, / kondo / issho ni / mi ni / ikimashō!|那下次我们一起去看吧！|
bag20|n|初[はじ]めて/会[あ]ったばかりなのに、/ずいぶん/話[はな]しやすい/人[ひと]だと/思[おも]った。|Hajimete / atta bakari na noni, / zuibun / hanashiyasui / hito da to / omotta.|明明才刚刚认识，我却觉得她是个格外容易交谈的人。|「会ったばかり」は、会って間もないこと。「話しやすい」は、緊張せずに自然に話せるという意味。
ink1|a|ところで、/チェンさんの/名前[なまえ]って、/漢字[かんじ]で/どう/書[か]くんですか？|Tokoro de, / Chen-san no / namae tte, / kanji de / dō / kaku n desu ka?|话说回来，陈同学，你的名字用汉字怎么写啊？|「ところで」で話題を変える。「名前って」は「名前は」に近い。
ink2|m|ちょっと/待[ま]ってください。/今[いま]、/書[か]きますね。|Chotto / matte kudasai. / Ima, / kakimasu ne.|请稍等一下，我现在写给你看。|
ink3|n|僕[ぼく]は/鞄[かばん]から/黒[くろ]い/ノートと/ペンを/取[と]り出[だ]して、/自分[じぶん]の/名前[なまえ]を/書[か]いた。|Boku wa / kaban kara / kuroi / nōto to / pen o / toridashite, / jibun no / namae o / kaita.|我从包里拿出黑色笔记本和一支笔，写下了自己的名字。|
ink4|n|陳[チェン]夏[シア]。|Chen Shia.|陈夏。|
ink5|a|夏[なつ]……。/あっ、/夏休[なつやす]みの/「夏[なつ]」ですね！|Natsu… / A, / natsuyasumi no / “natsu” desu ne!|夏……啊，是暑假的那个「夏」吧！|漢字を説明するとき、相手が知っている言葉を使う。「花火の花」も同じ形。
ink6|m|そうです。/夏[なつ]に/生[う]まれたので、/父[ちち]が/この/名前[なまえ]を/つけてくれました。|Sō desu. / Natsu ni / umareta node, / chichi ga / kono / namae o / tsukete kuremashita.|是的，因为我出生在夏天，所以父亲给我取了这个名字。|「ので」の前が理由。「名前をつける」は、どんな名前にするか決めること。
ink7|a|いい/名前[なまえ]ですね。/覚[おぼ]えやすいし、/この/町[まち]にも/ぴったりだと/思[おも]います。|Ii / namae desu ne. / Oboeyasui shi, / kono / machi ni mo / pittari da to / omoimasu.|真是个好名字呢。既容易记住，我觉得也和这座小镇特别相配。|「し」で理由を並べる。「ぴったり」は、とてもよく合うこと。
ink8|m|どうしてですか？|Dōshite desu ka?|为什么呢？|
ink9|a|だって、/この/町[まち]は/夏[なつ]が/一番[いちばん]/きれいなんですよ。|Datte, / kono / machi wa / natsu ga / ichiban / kirei nan desu yo.|因为啊，这座小镇在夏天的时候最漂亮了。|「だって」は会話で理由を話し始めるときに使う。
ink10|n|彼女[かのじょ]は/そう/言[い]うと、/僕[ぼく]の/ノートを/指[ゆび]さした。|Kanojo wa / sō / iu to, / boku no / nōto o / yubisashita.|她这么说着，指了指我的笔记本。|
ink11|a|ねえ、/私[わたし]の/名前[なまえ]も/書[か]いていいですか？|Nē, / watashi no / namae mo / kaite ii desu ka?|那个，我也可以把自己的名字写上去吗？|「書いてもいいですか」の「も」を会話では省くことがある。
ink12|m|もちろんです。/どうぞ。|Mochiron desu. / Dōzo.|当然可以，请吧。|
ink13|n|彼女[かのじょ]は/僕[ぼく]から/ペンを/受[う]け取[と]って、/少[すこ]し/考[かんが]えてから、/ノートの/最初[さいしょ]の/ページに/何[なに]かを/書[か]き始[はじ]めた。|Kanojo wa / boku kara / pen o / uketotte, / sukoshi / kangaete kara, / nōto no / saisho no / pēji ni / nanika o / kakihajimeta.|她从我手中接过笔，想了一会儿，便开始在笔记本第一页写起了什么。|受け取る → 考える → 書き始める。「てから」で動作の順番が分かる。
ink14|a|はい、/できました！|Hai, / dekimashita!|好啦，写完了！|
ink15|n|そこには、/彼女[かのじょ]の/名前[なまえ]だけでなく、/簡単[かんたん]な/自己紹介[じこしょうかい]まで/書[か]いてあった。|Soko ni wa, / kanojo no / namae dake de naku, / kantan na / jikoshōkai made / kaite atta.|上面除了她的名字，甚至还写了一段简单的自我介绍。|「名前だけでなく、自己紹介まで」。予想していなかったものに「まで」を付けている。
ink16|m|名前[なまえ]だけで/よかったのに。|Namae dake de / yokatta noni.|明明只写名字就可以了。|「〜でよかった」は、それで十分だったという意味。文末の「のに」に驚きが残る。
ink17|a|いいじゃないですか。/せっかく/日本[にほん]に/来[き]たんだから、/日本語[にほんご]の/勉強[べんきょう]にも/なるし。|Ii ja nai desu ka. / Sekkaku / Nihon ni / kita n da kara, / Nihongo no / benkyō ni mo / naru shi.|有什么关系嘛。难得都来到日本了，顺便也能学学日语呀。|「せっかく」には、今の機会を大事にしたいという気持ちがある。
ink18|m|確[たし]かに。|Tashika ni.|确实。|
ink19|a|それに……|Sore ni…|而且……|
ink20|n|彼女[かのじょ]は/少[すこ]しだけ/声[こえ]を/小[ちい]さくした。|Kanojo wa / sukoshi dake / koe o / chiisaku shita.|她稍微压低了声音。|「小さくなる」は自然な変化。「小さくする」は自分で変えること。
ink21|a|こうやって/書[か]いておけば、/もし/私[わたし]のことを/忘[わす]れても、/思[おも]い出[だ]せるでしょう？|Kō yatte / kaite okeba, / moshi / watashi no koto o / wasurete mo, / omoidaseru deshō?|像这样提前写下来的话，就算以后忘记了我，也能再想起来吧？|書いておく → 書いておけば。思い出す → 思い出せる。先にしておくことと、あとでできることを結ぶ。
ink22|m|そんなに/簡単[かんたん]に/人[ひと]のことを/忘[わす]れませんよ。|Sonna ni / kantan ni / hito no koto o / wasuremasen yo.|我才不会那么轻易就忘记一个人呢。|
ink23|a|本当[ほんとう]に？|Hontō ni?|真的吗？|
ink24|m|ええ、/もちろん。|Ē, / mochiron.|嗯，当然。|
ink25|n|彼女[かのじょ]は/何[なに]も/言[い]わずに、/しばらく/僕[ぼく]の/顔[かお]を/見[み]ていた。|Kanojo wa / nani mo / iwazu ni, / shibaraku / boku no / kao o / mite ita.|她什么也没说，只是静静地看了我一会儿。|「何も言わずに」は「何も言わないで」と同じ意味。小説によく出てくる形。
ink26|n|やがて、/ホームに/電車[でんしゃ]が/入[はい]ってきた。|Yagate, / hōmu ni / densha ga / haitte kita.|不久，电车驶入了站台。|
ink27|n|風[かぜ]が/吹[ふ]いて、/彼女[かのじょ]の/短[みじか]い/髪[かみ]が/揺[ゆ]れた。|Kaze ga / fuite, / kanojo no / mijikai / kami ga / yureta.|风吹了起来，她的短发随风轻轻摆动。|
ink28|a|じゃあ、/約束[やくそく]ですよ。|Jā, / yakusoku desu yo.|那么，说好了哦。|
ink29|m|何[なに]をですか？|Nani o desu ka?|说好什么？|直前の「約束」を受けて、「何を約束するんですか」と聞き返している。
ink30|a|私[わたし]のこと、/忘[わす]れないでくださいね。|Watashi no koto, / wasurenaide kudasai ne.|不要忘记我哦。|「忘れないでください」は相手へのお願い。最後に「ね」を付けると、やわらかい響きになる。
grammar1|m|三年前[さんねんまえ]に/家族[かぞく]と/一緒[いっしょ]に/東京[とうきょう]へ/旅行[りょこう]に/来[き]たことが/あります。|Sannen mae ni / kazoku to / issho ni / Tōkyō e / ryokō ni / kita koto ga / arimasu.|三年前我曾经和家人一起来东京旅游。|
grammar2|a|日本[にほん]の/映画[えいが]を/見[み]たことが/あります。|Nihon no / eiga o / mita koto ga / arimasu.|我看过日本电影。|
grammar3|a|一人[ひとり]で/旅行[りょこう]したことが/ありますか。|Hitori de / ryokō shita koto ga / arimasu ka.|你曾经独自旅行过吗？|
grammar4|m|こんなに/美[うつく]しい/海[うみ]は/見[み]たことが/ありません。|Konna ni / utsukushii / umi wa / mita koto ga / arimasen.|我从没见过这么美的大海。|
grammar5|m|彼女[かのじょ]が/好[す]きな/クリームパンを/二[ふた]つ/買[か]っておいた。|Kanojo ga / suki na / kurīmupan o / futatsu / katte oita.|我提前买了两个她喜欢的奶油面包。|
grammar6|m|明日[あした]の/予定[よてい]を/確認[かくにん]しておきます。|Ashita no / yotei o / kakunin shite okimasu.|我会提前确认明天的安排。|
grammar7|m|忘[わす]れないように、/メモしておこう。|Wasurenai yō ni, / memo shite okō.|为了不忘记，先记下来吧。|
grammar8|a|出[で]かける/前[まえ]に、/スマホを/充電[じゅうでん]しておいてね。|Dekakeru / mae ni, / sumaho o / jūden shite oite ne.|出门之前，记得提前给手机充好电哦。|
grammar9|m|日本[にほん]に/来[き]たばかりです。|Nihon ni / kita bakari desu.|我刚来日本。|
grammar10|r|さっき/起[お]きたばかりなんだ。|Sakki / okita bakari nan da.|我刚刚才起床。|
grammar11|m|昨日[きのう]/買[か]ったばかりの/カメラです。|Kinō / katta bakari no / kamera desu.|这是昨天才买的相机。|
grammar12|m|勉強[べんきょう]したのに、/忘[わす]れてしまった。|Benkyō shita noni, / wasurete shimatta.|明明学过，却忘记了。|
grammar13|a|もう/春[はる]なのに、/まだ/寒[さむ]いですね。|Mō / haru na noni, / mada / samui desu ne.|明明已经是春天了，却还是很冷呢。|
grammar14|m|会[あ]いたいのに、/会[あ]えない。|Aitai noni, / aenai.|明明想见你，却见不到你。|
grammar15|a|忘[わす]れないように、/ノートに/書[か]いておく。|Wasurenai yō ni, / nōto ni / kaite oku.|为了不忘记，提前写在笔记本上。|
grammar16|m|毎日[まいにち]、/日本語[にほんご]を/聞[き]くように/しています。|Mainichi, / Nihongo o / kiku yō ni / shite imasu.|我尽量坚持每天听日语。|
grammar17|a|風邪[かぜ]を/ひかないように、/気[き]を/つけてね。|Kaze o / hikanai yō ni, / ki o / tsukete ne.|注意别感冒了哦。|
grammar18|m|いつか/日本語[にほんご]で/小説[しょうせつ]が/読[よ]めるように/なりたい。|Itsuka / Nihongo de / shōsetsu ga / yomeru yō ni / naritai.|希望有一天能用日语读小说。|
grammar19|m|たとえ/世界中[せかいじゅう]の/人[ひと]が/君[きみ]を/忘[わす]れても、/僕[ぼく]は/君[きみ]を/忘[わす]れない。|Tatoe / sekaijū no / hito ga / kimi o / wasurete mo, / boku wa / kimi o / wasurenai.|即使全世界的人都忘记了你，我也不会忘记你。|「たとえ〜ても」は、どんな場合でも後ろの気持ちが変わらないことを表す。
`.trim().split('\n').map(row=>row.split('|'));
