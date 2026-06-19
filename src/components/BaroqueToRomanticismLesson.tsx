import React from 'react';
import { ArtworkImage } from './ArtworkImage';

/**
 * Chapter 13 — 巴洛克到浪漫主义 (Baroque to Romanticism)
 *
 * A comprehensive art history lesson spanning approximately 300 years,
 * from the post-Renaissance Mannerist experiments through the Realist
 * revolution of the mid-19th century. Covers Mannerism, Baroque, Rococo,
 * Neoclassicism, Romanticism, and Realism.
 */
export const BaroqueToRomanticismLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        {/* ======== Title ======== */}
        <h1 className="lesson-title">巴洛克到浪漫主义</h1>
        <div className="lesson-title-en">Baroque to Romanticism — Three Centuries of Artistic Revolution</div>

        <p className="lesson-paragraph">
          从16世纪中叶到19世纪中叶，西方艺术经历了一段波澜壮阔的演变历程。文艺复兴在达·芬奇、
          米开朗基罗和拉斐尔手中达到了完美的巅峰——但正如任何达到极致的事物一样，接下来的问题是：
          <b>在完美之后，艺术何去何从？</b>这个问题驱动了此后三百年间一个又一个艺术运动的交替更迭。
          从<span className="term">矫饰主义<span className="term-en">Mannerism</span></span>对完美的刻意扭曲，
          到<span className="term">巴洛克<span className="term-en">Baroque</span></span>的戏剧性爆发，
          从<span className="term">洛可可<span className="term-en">Rococo</span></span>的轻盈愉悦，
          到<span className="term">新古典主义<span className="term-en">Neoclassicism</span></span>的严肃回归，
          再到<span className="term">浪漫主义<span className="term-en">Romanticism</span></span>对个人情感的热烈拥抱——
          每一次转折都是对前一代的反叛，也是对艺术本质的重新追问。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>本章核心：</b>理解这三百年的艺术史，关键在于把握一个"钟摆"式的节奏——
            理性与感性、秩序与自由、理想与现实之间的反复摇摆。每个运动都不是凭空出现的，
            它既是对前一时代的回应，也植根于当时的哲学、政治与社会变革。掌握这种
            "作用力与反作用力"的逻辑，你就掌握了阅读整部西方艺术史的钥匙。
          </p>
        </div>

        {/* ================================================================
            SECTION 1: 矫饰主义
            ================================================================ */}
        <h2 className="lesson-section-title">一、矫饰主义——完美之后的焦虑</h2>

        <h3 className="lesson-subsection-title">1.1 何为矫饰主义？</h3>

        <p className="lesson-paragraph">
          <span className="term">矫饰主义<span className="term-en">Mannerism</span></span>（约1520–1600年）
          是文艺复兴盛期之后出现的一种艺术风格。"Mannerism"一词源自意大利语<em>maniera</em>，
          意为"风格"或"手法"——它暗示了一种刻意的、自觉的风格化倾向。如果说文艺复兴盛期的大师们
          追求的是<b>自然的和谐</b>，那么矫饰主义者们追求的则是<b>人工的优雅</b>。
        </p>

        <p className="lesson-paragraph">
          矫饰主义的出现有着深刻的历史背景。1520年拉斐尔英年早逝，1527年罗马遭到神圣罗马帝国军队
          的洗劫（<em>Sacco di Roma</em>），意大利的自信与乐观遭受了严重打击。宗教改革的风暴正在北方
          席卷而来，天主教世界的确定性开始动摇。在这样的氛围中，文艺复兴盛期那种对世界的从容把握
          已经难以维持——艺术家们开始用<b>拉长的人体、反常的空间、不安的色彩</b>来表达一种新的
          精神状态。
        </p>

        <div className="lesson-tip-box">
          <span className="tip-label">理解关键</span>
          <p>
            矫饰主义并非文艺复兴的"衰落"，而是一次有意识的突破。当完美的比例已经被拉斐尔穷尽，
            艺术家面临两个选择：继续模仿（成为平庸的追随者），或者打破规则（开辟新的可能）。
            矫饰主义选择了后者。这种"在大师阴影下的焦虑"在整部艺术史中反复出现。
          </p>
        </div>

        <h3 className="lesson-subsection-title">1.2 帕尔米贾尼诺——优雅的变形</h3>

        <p className="lesson-paragraph">
          <b>帕尔米贾尼诺</b>（Parmigianino，1503–1540）是矫饰主义最典型的代表之一。
          他的杰作《长颈圣母》完美体现了这一风格的所有特征：圣母的脖颈被刻意拉长，
          手指纤细得不合比例，婴儿耶稣的身体异常修长。画面右侧一根孤立的柱子
          暗示了一个无法确定的空间深度，前景的天使们拥挤在一起，空间压缩得令人不安。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fb%2Fb4%2FParmigianino_-_Madonna_with_the_Long_Neck_-_Google_Art_Project.jpg%2F800px-Parmigianino_-_Madonna_with_the_Long_Neck_-_Google_Art_Project.jpg"
            alt="帕尔米贾尼诺《长颈圣母》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">长颈圣母（Madonna with the Long Neck）</div>
            <div className="artwork-meta">帕尔米贾尼诺 · 约1535–1540年 · 木板油画 · 乌菲兹美术馆</div>
            <div className="artwork-description">
              圣母的脖颈和手指被刻意拉长至超越自然的程度，婴儿耶稣的身体也被拉长。
              右下角出现了一个微小的先知人物和一根孤立的柱子，暗示着不确定的空间深度。
              这幅画在文艺复兴的完美理想之上施加了一种蓄意的优雅变形——
              它追求的不是自然的美，而是超越自然的<em>maniera</em>（风格之美）。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">1.3 埃尔·格列柯——灵魂的烈焰</h3>

        <p className="lesson-paragraph">
          如果帕尔米贾尼诺代表了矫饰主义的"优雅"一面，那么<b>埃尔·格列柯</b>（El Greco，1541–1614）
          则代表了它最具精神性的极端。这位出生在克里特岛、成长在威尼斯、定居在西班牙托莱多的画家，
          融合了拜占庭圣像画的灵性、威尼斯画派的色彩和矫饰主义的形式变形，创造出一种
          独一无二的视觉语言。
        </p>

        <p className="lesson-paragraph">
          格列柯笔下的人物被极度拉长，仿佛在一种精神的引力下向天空升腾。他的色彩是
          超自然的——冷蓝、酸绿、闪电般的白色——与文艺复兴温暖和谐的色调形成鲜明对比。
          在他的代表作中，人物的身体不再是解剖学的容器，而成为灵魂燃烧的火焰。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fd%2Fdd%2FEl_Greco_-_The_Opening_of_the_Fifth_Seal_-_WGA10609.jpg%2F800px-El_Greco_-_The_Opening_of_the_Fifth_Seal_-_WGA10609.jpg"
            alt="埃尔·格列柯《揭开第五封印》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">揭开第五封印（The Opening of the Fifth Seal）</div>
            <div className="artwork-meta">埃尔·格列柯 · 1608–1614年 · 布面油画 · 大都会艺术博物馆</div>
            <div className="artwork-description">
              极度拉长的人体在狂风般的构图中扭曲，色彩超越了自然的范畴。这幅画曾深刻影响了
              20世纪的表现主义画家，毕加索的《亚维农少女》的灵感部分来源于此。
              格列柯证明了：变形不是技术缺陷，而是表达精神强度的有力手段。
            </div>
          </div>
        </div>

        <div className="lesson-quote">
          <p>"我之所以拉长人体，是因为灵魂本身就是拉长的——它向上伸展，渴望回到天堂。"</p>
          <div className="lesson-quote-source">—— 埃尔·格列柯（后人归纳其艺术理念）</div>
        </div>

        {/* ================================================================
            SECTION 2: 巴洛克
            ================================================================ */}
        <h2 className="lesson-section-title">二、巴洛克——戏剧、光影与激情</h2>

        <h3 className="lesson-subsection-title">2.1 巴洛克的诞生</h3>

        <p className="lesson-paragraph">
          <span className="term">巴洛克<span className="term-en">Baroque</span></span>（约1600–1750年）
          是西方艺术史上最具戏剧性和感官冲击力的运动之一。"Baroque"一词可能源自葡萄牙语
          <em>barroco</em>（形状不规则的珍珠），最初是一个贬义词，暗示这种风格过于繁复、
          夸张。但正是这种"过度"成就了巴洛克的伟大——它要让你<b>感受</b>，而不仅仅是观看。
        </p>

        <p className="lesson-paragraph">
          巴洛克艺术的兴起与<span className="term">反宗教改革<span className="term-en">Counter-Reformation</span></span>
          密切相关。面对新教对天主教权威的挑战，天主教会需要一种能够直接打动人心的艺术——
          不是文艺复兴那种理性的、沉思的美，而是一种让你在教堂中抬头仰望时感到震撼、
          被卷入神圣戏剧之中的体验。巴洛克应运而生。同时，欧洲各地的君主也发现巴洛克
          是展示王权威严的绝佳工具——从凡尔赛宫到圣彼得大教堂，巴洛克建筑和装饰
          成为权力的视觉语言。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>巴洛克的核心特征：</b>
            ① 强烈的<b>明暗对比</b>（<em>chiaroscuro</em>）和戏剧性的光线效果；
            ② <b>动态构图</b>——对角线、螺旋线取代了文艺复兴的稳定三角形；
            ③ <b>感官的丰富性</b>——肌肤的质感、织物的光泽、水果的饱满；
            ④ <b>情感的直接性</b>——人物的痛苦、狂喜和虔诚被毫不保留地呈现；
            ⑤ <b>空间的流动</b>——绘画、雕塑和建筑融为一体，创造沉浸式体验。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.2 卡拉瓦乔——黑暗中的革命</h3>

        <p className="lesson-paragraph">
          <b>卡拉瓦乔</b>（Caravaggio，1571–1610）是巴洛克绘画的奠基人，也是艺术史上最具
          颠覆性的天才之一。他的创新有两个维度：一是<span className="term">暗色调主义
          <span className="term-en">Tenebrism</span></span>——用浓重的黑暗包裹画面，
          让一束戏剧性的光线从侧面打入，像舞台聚光灯一样照亮关键的面孔和手势；
          二是<b>激进的写实主义</b>——他拒绝理想化人物，直接从街头雇佣模特，将圣经故事中的
          人物画成有着粗糙双手和肮脏指甲的普通人。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F48%2FThe_Calling_of_Saint_Matthew-Caravaggo_%25281599-1600%2529.jpg%2F1280px-The_Calling_of_Saint_Matthew-Caravaggo_%25281599-1600%2529.jpg"
            alt="卡拉瓦乔《圣马太蒙召》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">圣马太蒙召（The Calling of Saint Matthew）</div>
            <div className="artwork-meta">卡拉瓦乔 · 1599–1600年 · 布面油画 · 圣路易吉·德·弗朗切西教堂，罗马</div>
            <div className="artwork-description">
              一束神圣的光线从右上方斜射入黑暗的税务所，基督的手指（模仿米开朗基罗《创造亚当》的手势）
              指向坐在桌旁数钱的马太。光线成为神恩的隐喻，而税吏们穿着当代服装——
              卡拉瓦乔将神圣事件拉入了观者的日常生活。这是巴洛克"暗色调主义"的开山之作。
            </div>
          </div>
        </div>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fb%2Fb2%2FJudith_Beheading_Holofernes-Caravaggio_%2528c.1598-9%2529.jpg%2F800px-Judith_Beheading_Holofernes-Caravaggio_%2528c.1598-9%2529.jpg"
            alt="卡拉瓦乔《朱迪斯斩杀荷罗孚尼》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">朱迪斯斩杀荷罗孚尼（Judith Beheading Holofernes）</div>
            <div className="artwork-meta">卡拉瓦乔 · 约1598–1599年 · 布面油画 · 巴尔贝里尼宫国立古代艺术馆</div>
            <div className="artwork-description">
              极度的暴力被极度的写实呈现——这是卡拉瓦乔最令人不安的杰作之一。
              朱迪斯面露犹豫与厌恶，老仆人冷静地等待，而荷罗孚尼的面孔在临死的瞬间扭曲。
              深黑色的背景将三个人物从时空中抽离，使暴力行为具有了永恒的仪式感。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">2.3 伦勃朗——光中的灵魂</h3>

        <p className="lesson-paragraph">
          如果说卡拉瓦乔的光是一把利剑，那么<b>伦勃朗·凡·莱因</b>（Rembrandt van Rijn，
          1606–1669）的光则是一团温暖的火焰。这位荷兰黄金时代的巨匠将卡拉瓦乔的明暗法
          发展到了更为微妙的境界——他的光线不是从外部打入的聚光灯，而仿佛从人物的灵魂内部
          向外发散。伦勃朗的伟大在于他对<b>人性的深刻洞察</b>：在他笔下，无论是圣经人物、
          荷兰市民还是他自己，都拥有一种令人动容的心理深度。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F5%2F5a%2FThe_Night_Watch_-_HD.jpg%2F1280px-The_Night_Watch_-_HD.jpg"
            alt="伦勃朗《夜巡》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">夜巡（The Night Watch）</div>
            <div className="artwork-meta">伦勃朗 · 1642年 · 布面油画 · 363×437cm · 荷兰国家博物馆</div>
            <div className="artwork-description">
              这幅巨作颠覆了传统群像画的静态排列——民兵队员们正从黑暗中走出，
              动感十足，光影交织。画面中央的队长和副官被强光照亮，而一个神秘的金色女孩
              穿行在人群中。伦勃朗将一个付费的集体肖像变成了一场戏剧性的叙事，
              据说这反而引起了部分委托人的不满——他们付了钱，却被画在了暗处。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          伦勃朗一生留下了近百幅<b>自画像</b>，从意气风发的年轻画家到破产后满脸沧桑的老人，
          构成了艺术史上最诚实、最完整的视觉自传。在晚年的自画像中，他用厚重的笔触（<em>impasto</em>）
          构建面孔，远看是一张真实的面孔，近看是一片充满质感的颜料地形——
          这种绘画语言的自觉性领先了他的时代两百年。
        </p>

        <h3 className="lesson-subsection-title">2.4 维米尔——光的诗人</h3>

        <p className="lesson-paragraph">
          与伦勃朗戏剧性的明暗形成鲜明对比的是<b>约翰内斯·维米尔</b>（Johannes Vermeer，
          1632–1675），这位代尔夫特的画家以极度精微的笔触捕捉了荷兰家庭生活中
          安静而luminous的瞬间。维米尔一生只留下约35幅作品，每一幅都像是用光线本身
          编织而成的宝石。他笔下从左侧窗户流泻而入的银色北光，照亮了读信的女子、
          倒牛奶的厨娘、弹琴的少女——这些日常场景在他的注视下获得了一种永恒的静谧。
        </p>

        <div className="artwork-grid">
          <div className="artwork-example">
            <ArtworkImage
              src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fd%2Fd7%2FMeisje_met_de_parel.jpg%2F800px-Meisje_met_de_parel.jpg"
              alt="维米尔《戴珍珠耳环的少女》"
            />
            <div className="artwork-caption">
              <div className="artwork-title">戴珍珠耳环的少女（Girl with a Pearl Earring）</div>
              <div className="artwork-meta">维米尔 · 约1665年 · 布面油画 · 莫里茨之家皇家美术馆</div>
              <div className="artwork-description">
                被称为"北方的蒙娜丽莎"。少女回眸的瞬间被永远定格，
                珍珠上的那一点高光浓缩了维米尔对光线的全部理解。
              </div>
            </div>
          </div>

          <div className="artwork-example">
            <ArtworkImage
              src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F2%2F20%2FJohannes_Vermeer_-_Het_melkmeisje_-_Google_Art_Project.jpg%2F800px-Johannes_Vermeer_-_Het_melkmeisje_-_Google_Art_Project.jpg"
              alt="维米尔《倒牛奶的女仆》"
            />
            <div className="artwork-caption">
              <div className="artwork-title">倒牛奶的女仆（The Milkmaid）</div>
              <div className="artwork-meta">维米尔 · 约1658–1661年 · 布面油画 · 荷兰国家博物馆</div>
              <div className="artwork-description">
                一个极其平凡的日常动作被赋予了纪念碑般的庄重感。
                牛奶的细流、面包的粗糙质感、墙壁上的钉孔——
                维米尔在最微小的细节中发现了光的奇迹。
              </div>
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">2.5 鲁本斯——运动与丰盈</h3>

        <p className="lesson-paragraph">
          <b>彼得·保罗·鲁本斯</b>（Peter Paul Rubens，1577–1640）是巴洛克的另一个极端——
          如果说维米尔是安静的低语，鲁本斯则是华丽的交响。他的画面充满了
          <b>旋转的运动、丰腴的人体和饱满的色彩</b>。鲁本斯不仅是一位画家，
          更是一位拥有大型工作室的艺术企业家和外交官。他的工作室产出了超过一千幅作品，
          涵盖神话、宗教、肖像、风景和寓言等所有题材。
        </p>

        <p className="lesson-paragraph">
          鲁本斯对<b>人体的表现</b>深刻影响了后世。他笔下的女性人体丰满圆润，皮肤像珍珠
          般散发着光泽——这种审美后来被称为"鲁本斯式的"（<em>Rubenesque</em>）。
          他的构图总是充满能量：对角线的张力、S形曲线的运动、前景人物向画面外伸展的肢体——
          一切都在暗示画框无法容纳的无限动势。
        </p>

        <h3 className="lesson-subsection-title">2.6 委拉斯开兹——关于绘画的绘画</h3>

        <p className="lesson-paragraph">
          <b>迭戈·委拉斯开兹</b>（Diego Velázquez，1599–1660）是西班牙黄金时代最伟大的画家，
          也是西方艺术史上最具"现代性"的古典大师之一。他的笔触自由而精确，
          远处看是完美的错觉，近看则解体为大胆的色块——这种技法后来被印象派画家们奉为先驱。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F3%2F31%2FLas_Meninas%252C_by_Diego_Vel%25C3%25A1zquez%252C_from_Prado_in_Google_Earth.jpg%2F800px-Las_Meninas%252C_by_Diego_Vel%25C3%25A1zquez%252C_from_Prado_in_Google_Earth.jpg"
            alt="委拉斯开兹《宫娥》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">宫娥（Las Meninas）</div>
            <div className="artwork-meta">委拉斯开兹 · 1656年 · 布面油画 · 318×276cm · 普拉多博物馆</div>
            <div className="artwork-description">
              被福柯称为"关于再现本身的再现"。画面中委拉斯开兹正在画一幅巨大的画布（背面朝向观者），
              小公主玛格丽特被侍女们簇拥着，而国王和王后的身影出现在背景墙上的镜子中。
              谁在看谁？谁是画中的主角？这幅作品对观看行为本身的反思使其成为艺术史上
              被讨论最多的画作之一。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">2.7 贝尼尼——石头中的狂喜</h3>

        <p className="lesson-paragraph">
          巴洛克不仅属于绘画——<b>吉安·洛伦佐·贝尼尼</b>（Gian Lorenzo Bernini，1598–1680）
          在雕塑领域实现了同样的革命。如果说米开朗基罗的雕塑是永恒的静止，
          贝尼尼的雕塑则是凝固的瞬间——大理石在他的凿刀下变成了飘动的衣褶、
          飞溅的水花、柔软的肌肤和狂喜的泪水。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F6%2F6b%2FEcstasy_of_Saint_Teresa_September_2015-2a.jpg%2F800px-Ecstasy_of_Saint_Teresa_September_2015-2a.jpg"
            alt="贝尼尼《圣特蕾莎的狂喜》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">圣特蕾莎的狂喜（Ecstasy of Saint Teresa）</div>
            <div className="artwork-meta">贝尼尼 · 1647–1652年 · 大理石 · 圣母得胜教堂，罗马</div>
            <div className="artwork-description">
              圣女特蕾莎在神秘体验中仿佛失去了所有重量，衣褶像火焰一样翻卷。
              一位微笑的天使手持金箭准备刺入她的心脏。贝尼尼用金色的青铜光线、
              隐藏的窗户和云朵般的大理石底座创造了一个整合了雕塑、绘画和建筑的
              <b>综合艺术作品</b>（<em>Gesamtkunstwerk</em>）——这正是巴洛克的极致理想。
            </div>
          </div>
        </div>

        <div className="lesson-quote">
          <p>"我征服了大理石，使它像蜡一样柔顺。"</p>
          <div className="lesson-quote-source">—— 吉安·洛伦佐·贝尼尼</div>
        </div>

        {/* ================================================================
            SECTION 3: 洛可可
            ================================================================ */}
        <h2 className="lesson-section-title">三、洛可可——轻盈、愉悦与感官之美</h2>

        <h3 className="lesson-subsection-title">3.1 从宫殿到沙龙</h3>

        <p className="lesson-paragraph">
          <span className="term">洛可可<span className="term-en">Rococo</span></span>（约1720–1780年）
          是巴洛克的"轻量版"——或者说，是巴洛克从教堂和王宫走进贵族沙龙之后的产物。
          "Rococo"一词源自法语<em>rocaille</em>（岩石装饰）和<em>coquille</em>（贝壳），
          暗示了这种风格对曲线、自然形态和装饰性的偏好。
        </p>

        <p className="lesson-paragraph">
          洛可可的兴起与法国社会的变化密切相关。1715年路易十四去世后，法国宫廷从
          凡尔赛的庄严仪式中解放出来，贵族们回到巴黎的私人宅邸，追求一种更为亲密、
          轻松的生活方式。巴洛克的宏大叙事被<b>私密的享乐</b>所取代——
          洛可可的色彩从深沉转为粉嫩（粉红、天蓝、象牙白），主题从宗教和历史
          转向爱情、田园和神话中的愉快场景。
        </p>

        <h3 className="lesson-subsection-title">3.2 华托——忧伤的欢宴</h3>

        <p className="lesson-paragraph">
          <b>安托万·华托</b>（Antoine Watteau，1684–1721）是洛可可的先驱，但他的作品
          远比这一标签所暗示的更为复杂。他创造了一种被称为
          <span className="term">雅宴画<span className="term-en">Fêtes galantes</span></span>
          的新题材——穿着丝绸华服的贵族男女在理想化的花园中漫步、调情、演奏音乐。
          但华托的画面始终笼罩着一层淡淡的忧伤——派对即将散场，夕阳西下，
          青春和欢乐都是短暂的。这种苦乐交织的气质使华托超越了单纯的装饰性，
          成为一位真正的诗人画家。
        </p>

        <h3 className="lesson-subsection-title">3.3 布歇与弗拉戈纳尔——感官的盛宴</h3>

        <p className="lesson-paragraph">
          <b>弗朗索瓦·布歇</b>（François Boucher，1703–1770）是洛可可最典型的画家——
          他的画面充满了粉红色的肉体、飘浮的丘比特、柔软的云朵和缎带。他是蓬帕杜夫人
          最喜爱的画家，其作品完美体现了18世纪法国宫廷的审美趣味：装饰性、感官性、
          愉悦性。然而正是这种"一切为了美和快乐"的态度，后来招致了启蒙思想家们的猛烈批评。
        </p>

        <p className="lesson-paragraph">
          <b>让-奥诺雷·弗拉戈纳尔</b>（Jean-Honoré Fragonard，1732–1806）
          则将洛可可的感官魅力推向了巅峰。他的代表作《秋千》是整个洛可可运动的
          视觉标志——一位年轻女子在花园中荡秋千，裙子飞扬，一只绣花鞋飞出，
          而一位年轻男子从灌木丛中仰望，画面洋溢着轻佻的色情暗示和青春的活力。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F8%2F8a%2FFragonard%252C_The_Swing_%2528detail%2529_-_Getty.jpg%2F800px-Fragonard%252C_The_Swing_%2528detail%2529_-_Getty.jpg"
            alt="弗拉戈纳尔《秋千》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">秋千（The Swing）</div>
            <div className="artwork-meta">弗拉戈纳尔 · 1767年 · 布面油画 · 华莱士收藏馆，伦敦</div>
            <div className="artwork-description">
              洛可可的"名片"。粉红色调、蓬松的树丛、飘扬的裙摆、丘比特雕像——
              一切元素都在营造一种甜蜜而轻浮的欢愉氛围。当大革命来临时，
              这种艺术所代表的整个世界将灰飞烟灭。弗拉戈纳尔本人晚年穷困潦倒，
              默默无闻地死于拿破仑时代。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.4 洛可可的衰落</h3>

        <p className="lesson-paragraph">
          洛可可的衰落并非突然发生，而是被启蒙运动的理性浪潮逐渐侵蚀。百科全书派的核心人物
          <b>德尼·狄德罗</b>（Denis Diderot）在其著名的《沙龙评论》中猛烈抨击了布歇的绘画，
          认为它"只有色彩和构图的技巧，没有真理和道德"。狄德罗呼唤一种服务于美德和公民责任的
          严肃艺术——这为新古典主义的到来铺平了道路。
        </p>

        <div className="lesson-warning-box">
          <p>
            <b>历史提醒：</b>当我们用"洛可可"这个标签概括一个时代的艺术时，
            要记住这个词本身就带有贬义——它最初是19世纪的批评家用来嘲笑18世纪
            "轻浮"审美的。真正生活在那个时代的艺术家们不会称自己为"洛可可画家"。
            同样，"巴洛克"最初也是贬义的。艺术史的标签总是后人的建构，
            它们有助于我们理解历史，但也可能简化和歪曲历史。
          </p>
        </div>

        {/* ================================================================
            SECTION 4: 新古典主义
            ================================================================ */}
        <h2 className="lesson-section-title">四、新古典主义——理性、美德与古典复兴</h2>

        <h3 className="lesson-subsection-title">4.1 向古典的回归</h3>

        <p className="lesson-paragraph">
          <span className="term">新古典主义<span className="term-en">Neoclassicism</span></span>
          （约1760–1830年）是一次全面的文化转向——从洛可可的轻浮回到古希腊罗马的严肃，
          从感官的愉悦回到理性的崇高，从私人的享乐回到公民的美德。这场运动的兴起
          有多重推动力：1748年庞贝古城的发掘重新点燃了人们对古典世界的热情；
          德国学者<b>温克尔曼</b>（Johann Joachim Winckelmann）提出了"高贵的单纯，
          静穆的伟大"的古希腊艺术理想；启蒙哲学家们推崇古罗马共和国的公民美德；
          而法国大革命的领导者们更是自觉地以古罗马的英雄自居。
        </p>

        <p className="lesson-paragraph">
          在绘画技法上，新古典主义强调<b>素描高于色彩</b>（<em>dessin</em> over <em>couleur</em>）——
          清晰的轮廓线、精确的解剖结构和雕塑般的形体塑造被置于最高位置。
          色彩被认为是诉诸感官的"低级"手段，而线条则是理性思维的体现。
          这场"线条与色彩之争"将贯穿整个19世纪。
        </p>

        <h3 className="lesson-subsection-title">4.2 雅克-路易·大卫——革命的画笔</h3>

        <p className="lesson-paragraph">
          <b>雅克-路易·大卫</b>（Jacques-Louis David，1748–1825）是新古典主义的旗手，
          也是艺术史上政治介入最深的画家之一。他的艺术生涯跨越了法国最动荡的年代——
          从旧制度的衰落，经过大革命的风暴，到拿破仑帝国的辉煌与崩塌。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F3%2F35%2FJacques-Louis_David%252C_Le_Serment_des_Horaces.jpg%2F1280px-Jacques-Louis_David%252C_Le_Serment_des_Horaces.jpg"
            alt="大卫《荷拉斯兄弟之誓》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">荷拉斯兄弟之誓（Oath of the Horatii）</div>
            <div className="artwork-meta">雅克-路易·大卫 · 1784年 · 布面油画 · 330×425cm · 卢浮宫</div>
            <div className="artwork-description">
              新古典主义的宣言式作品。三兄弟向父亲宣誓为国牺牲——他们的身体笔直如柱，
              手势坚定如钢。与之对比的是右侧瘫软悲泣的女性人物——她们的曲线形成了
              对男性刚直几何的柔性对位。这幅画虽然取材古罗马历史，但其主题——
              为国家利益牺牲个人情感——恰好为五年后爆发的法国大革命提供了精神图景。
            </div>
          </div>
        </div>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fa%2Faa%2FDeath_of_Marat_by_David.jpg%2F800px-Death_of_Marat_by_David.jpg"
            alt="大卫《马拉之死》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">马拉之死（The Death of Marat）</div>
            <div className="artwork-meta">雅克-路易·大卫 · 1793年 · 布面油画 · 165×128cm · 比利时皇家美术馆</div>
            <div className="artwork-description">
              革命领袖马拉在浴缸中被刺杀后的瞬间——他的手臂无力垂落，手中仍握着
              刺客递来的请愿书。大卫借鉴了基督下十字架的古典构图，将一桩政治谋杀
              升华为殉道者的圣像。画面上半部的空白如同墓碑的沉默，
              这种极简的构图力量至今令人震撼。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">4.3 安格尔——线条的至高权威</h3>

        <p className="lesson-paragraph">
          <b>让-奥古斯特-多米尼克·安格尔</b>（Jean-Auguste-Dominique Ingres，1780–1867）
          是大卫最杰出的学生，也是新古典主义传统在19世纪的守护者。他将"线条至上"的
          原则推向了极致——在他的画中，轮廓线拥有近乎音乐般的流畅和精确，
          色彩则被严格地控制在线条划定的范围内。
        </p>

        <p className="lesson-paragraph">
          但安格尔并非一个刻板的教条主义者。他的杰作《大宫女》为了实现理想的曲线美，
          刻意给人物增加了两到三节脊椎——这种对解剖真实性的"偏离"恰恰说明，
          即使在最强调理性规则的新古典主义内部，审美判断最终也会超越科学准确性。
          这一点使安格尔与矫饰主义者帕尔米贾尼诺形成了跨越三百年的呼应。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F4a%2FJean_Auguste_Dominique_Ingres%252C_La_Grande_Odalisque%252C_1814.jpg%2F1280px-Jean_Auguste_Dominique_Ingres%252C_La_Grande_Odalisque%252C_1814.jpg"
            alt="安格尔《大宫女》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">大宫女（La Grande Odalisque）</div>
            <div className="artwork-meta">安格尔 · 1814年 · 布面油画 · 91×162cm · 卢浮宫</div>
            <div className="artwork-description">
              安格尔为了获得理想的曲线延伸，故意拉长了宫女的背部——批评家指出她多了
              两三节脊椎。但正是这种"不准确"创造了一种超越写实的优雅。
              这个姿势、这条线条，是安格尔对"线条之美高于解剖之真"的宣言。
            </div>
          </div>
        </div>

        <div className="lesson-quote">
          <p>"素描是艺术的正直。"</p>
          <div className="lesson-quote-source">—— 让-奥古斯特-多米尼克·安格尔</div>
        </div>

        {/* ================================================================
            SECTION 5: 浪漫主义
            ================================================================ */}
        <h2 className="lesson-section-title">五、浪漫主义——情感、自然与崇高</h2>

        <h3 className="lesson-subsection-title">5.1 感性的反攻</h3>

        <p className="lesson-paragraph">
          <span className="term">浪漫主义<span className="term-en">Romanticism</span></span>
          （约1790–1850年）是对启蒙理性和新古典主义的强烈反弹。如果新古典主义说
          "理性是人类最高的能力"，浪漫主义则回答"不，是情感、想象和个人体验"。
          如果新古典主义崇拜古希腊罗马的秩序与和谐，浪漫主义则迷恋中世纪的废墟、
          异域的神秘和大自然不可驯服的力量。
        </p>

        <p className="lesson-paragraph">
          浪漫主义不仅是一种艺术运动，更是一种全面的文化态度——它同时席卷了文学（雨果、拜伦、雪莱）、
          音乐（贝多芬、肖邦、舒伯特）和哲学（谢林、黑格尔）。其核心概念是
          <span className="term">崇高<span className="term-en">Sublime</span></span>——
          面对超出人类控制的力量（风暴、深渊、无穷的星空）时产生的那种混合了恐惧与敬畏的
          强烈情感。崇高是美的对立面：美令人愉悦，崇高令人震撼；美是有限的和谐，
          崇高是无限的压倒。
        </p>

        <h3 className="lesson-subsection-title">5.2 德拉克洛瓦——色彩的解放</h3>

        <p className="lesson-paragraph">
          <b>欧仁·德拉克洛瓦</b>（Eugène Delacroix，1798–1863）是法国浪漫主义绘画的领袖，
          也是安格尔的宿敌。两人之间的对立代表了19世纪法国艺术的核心冲突：
          <b>线条 vs. 色彩</b>，理性 vs. 感性，传统 vs. 创新。德拉克洛瓦的画面充满了
          翻涌的色彩、狂野的笔触和激荡的情感——他从鲁本斯那里学到了运动的力量，
          从威尼斯画派学到了色彩的魔力，又添加了属于他自己时代的政治激情。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F5%2F5d%2FEug%25C3%25A8ne_Delacroix_-_Le_28_Juillet._La_Libert%25C3%25A9_guidant_le_peuple.jpg%2F1280px-Eug%25C3%25A8ne_Delacroix_-_Le_28_Juillet._La_Libert%25C3%25A9_guidant_le_peuple.jpg"
            alt="德拉克洛瓦《自由引导人民》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">自由引导人民（Liberty Leading the People）</div>
            <div className="artwork-meta">德拉克洛瓦 · 1830年 · 布面油画 · 260×325cm · 卢浮宫</div>
            <div className="artwork-description">
              描绘1830年七月革命。半裸的自由女神高举三色旗，引领来自各阶层的市民
              翻越路障。画面充满了烟雾、血迹和前进的冲力。德拉克洛瓦打破了新古典主义
              将"高尚主题"限于古代的传统——他直接描绘了当代的政治事件，
              并且用洛可可和巴洛克式的感官激情来表达革命的理想。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">5.3 弗里德里希——崇高的风景</h3>

        <p className="lesson-paragraph">
          <b>卡斯帕·大卫·弗里德里希</b>（Caspar David Friedrich，1774–1840）是德国浪漫主义
          的巅峰代表。他的风景画不是对自然的客观记录，而是精神状态的投射——
          荒凉的海岸、迷雾中的山峰、废弃的修道院都成为了人类在无限宇宙面前
          孤独与渴望的隐喻。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fb%2Fb9%2FCaspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg%2F800px-Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg"
            alt="弗里德里希《雾海上的漫游者》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">雾海上的漫游者（Wanderer above the Sea of Fog）</div>
            <div className="artwork-meta">卡斯帕·大卫·弗里德里希 · 约1818年 · 布面油画 · 汉堡美术馆</div>
            <div className="artwork-description">
              浪漫主义最具标志性的图像。一个孤独的身影背对观者，站在岩石之巅，
              俯瞰脚下翻涌的云海与远处若隐若现的山峰。
              这个被称为<b>背影像</b>（<em>Rückenfigur</em>）的构图手法是弗里德里希的
              标志——它邀请观者认同画中人物的主观视角，从而将自然风景转化为内心体验。
              人物的渺小与自然的无垠之间的对比，完美诠释了浪漫主义的"崇高"概念。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">5.4 透纳——光与大气的先知</h3>

        <p className="lesson-paragraph">
          <b>约瑟夫·马洛德·威廉·透纳</b>（J. M. W. Turner，1775–1851）是英国最伟大的画家，
          也是艺术史上最具前瞻性的大师之一。他早年以精确的地形画和海景画成名，
          但随着年龄的增长，他的作品越来越倾向于将具体的形象溶解在光、色彩和大气之中——
          暴风雨、日出、大火、蒸汽在他的画面上化为纯粹的色彩能量。
          印象派画家莫奈后来在伦敦看到透纳的作品时深受震撼，
          称他为"这里最伟大的画家"。
        </p>

        <p className="lesson-paragraph">
          透纳的晚期作品令同时代人困惑不已——批评家拉斯金（John Ruskin）
          是少数理解并捍卫他的人之一。在这些作品中，天空与大海融为一体，
          船只和建筑只剩下隐约的暗示，画面几乎变成了纯粹的抽象。
          透纳比印象派早了半个世纪，预见了光与色彩将取代线条和形体成为绘画的主角。
        </p>

        <h3 className="lesson-subsection-title">5.5 席里柯——灾难的史诗</h3>

        <p className="lesson-paragraph">
          <b>泰奥多尔·席里柯</b>（Théodore Géricault，1791–1824）以一幅巨作在艺术史上
          留下了永恒的印记。他的《美杜莎之筏》描绘了1816年法国护卫舰"美杜莎号"
          沉没后的真实事件——149名幸存者被遗弃在一艘临时搭建的木筏上，在海上漂流了
          13天，期间发生了疯狂、谋杀和食人的惨剧，最终只有15人获救。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F1%2F15%2FJEAN_LOUIS_TH%25C3%2589ODORE_G%25C3%2589RICAULT_-_La_Balsa_de_la_Medusa_%2528Museo_del_Louvre%252C_1818-19%2529.jpg%2F1280px-JEAN_LOUIS_TH%25C3%2589ODORE_G%25C3%2589RICAULT_-_La_Balsa_de_la_Medusa_%2528Museo_del_Louvre%252C_1818-19%2529.jpg"
            alt="席里柯《美杜莎之筏》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">美杜莎之筏（The Raft of the Medusa）</div>
            <div className="artwork-meta">席里柯 · 1818–1819年 · 布面油画 · 491×716cm · 卢浮宫</div>
            <div className="artwork-description">
              巨大的画面构成了一个从死亡（左下角的尸体）到希望（右上角向远处船只挥旗的人）
              的对角线。席里柯为了准确描绘尸体，曾在停尸房中写生腐烂的肢体。
              这幅画的政治意义在于：它将政府的无能和对平民的漠视公之于众——
              "美杜莎号"的船长是一位靠关系上任的无能贵族。艺术成为政治批判的武器。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">5.6 戈雅——从宫廷画师到黑暗先知</h3>

        <p className="lesson-paragraph">
          <b>弗朗西斯科·戈雅</b>（Francisco Goya，1746–1828）是最难以归类的艺术家之一——
          他的生涯跨越了洛可可、新古典主义和浪漫主义，但他最重要的作品超越了所有这些标签。
          早年的戈雅是一位成功的宫廷画家，为西班牙王室绘制精美的肖像和挂毯设计图。
          但1793年的一场重病使他完全失聪，此后他的艺术开始转向黑暗的内心世界。
        </p>

        <p className="lesson-paragraph">
          拿破仑入侵西班牙的暴行彻底改变了戈雅。他的版画集《战争的灾难》
          （<em>Los Desastres de la Guerra</em>）以令人窒息的真实描绘了战争的残酷——
          没有英雄主义，没有崇高理想，只有纯粹的暴力和苦难。他的名画《1808年5月3日》
          是反战艺术的里程碑：一排无名士兵举起步枪，对准一群手无寸铁的平民——
          中央那个张开双臂的白衣男子，姿势令人想起十字架上的基督，
          但这里没有救赎，只有荒谬的屠杀。
        </p>

        <p className="lesson-paragraph">
          戈雅晚年在自家墙壁上创作的<span className="term">黑色绘画
          <span className="term-en">Black Paintings</span></span>
          更是令人不寒而栗。其中最著名的《农神吞噬其子》描绘了希腊神话中的
          克洛诺斯（农神萨图恩）正在吞食自己的孩子——巨大的身体、疯狂的眼睛、
          血淋淋的残肢。这不是一幅古典神话画，而是一个老人对人类暴力本质的
          最终审判。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F8%2F82%2FFrancisco_de_Goya%252C_Saturno_devorando_a_su_hijo_%25281819-1823%2529.jpg%2F800px-Francisco_de_Goya%252C_Saturno_devorando_a_su_hijo_%25281819-1823%2529.jpg"
            alt="戈雅《农神吞噬其子》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">农神吞噬其子（Saturn Devouring His Son）</div>
            <div className="artwork-meta">戈雅 · 约1819–1823年 · 壁画移植于布面 · 普拉多博物馆</div>
            <div className="artwork-description">
              戈雅"黑色绘画"系列中最令人惊骇的一幅。巨大的萨图恩用血红的双手
              抓住已经被啃食了一部分的孩子的身体，双眼圆睁，仿佛被自己的行为所惊骇。
              这幅画原本画在戈雅自己餐厅的墙壁上——一个人要怀着怎样的内心黑暗，
              才会每天在这样一幅画的注视下用餐？
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">5.7 新古典主义 vs. 浪漫主义</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>新古典主义</th>
                <th>浪漫主义</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>核心价值</td>
                <td>理性、秩序、美德</td>
                <td>情感、想象、自由</td>
              </tr>
              <tr>
                <td>灵感来源</td>
                <td>古希腊罗马</td>
                <td>中世纪、异域、大自然</td>
              </tr>
              <tr>
                <td>技法偏好</td>
                <td>线条至上、精确素描</td>
                <td>色彩至上、自由笔触</td>
              </tr>
              <tr>
                <td>构图特征</td>
                <td>稳定、对称、清晰</td>
                <td>动态、对角线、戏剧性</td>
              </tr>
              <tr>
                <td>色彩倾向</td>
                <td>克制、冷静、局部色彩</td>
                <td>丰富、饱满、氛围色彩</td>
              </tr>
              <tr>
                <td>人物表现</td>
                <td>理想化、雕塑般的形体</td>
                <td>情感化、运动中的身体</td>
              </tr>
              <tr>
                <td>主题偏好</td>
                <td>历史、神话、公民美德</td>
                <td>自然、异域、个人悲剧</td>
              </tr>
              <tr>
                <td>空间处理</td>
                <td>舞台式、浅浮雕般</td>
                <td>深远、开放、无限延伸</td>
              </tr>
              <tr>
                <td>哲学基础</td>
                <td>启蒙理性主义</td>
                <td>浪漫哲学、崇高美学</td>
              </tr>
              <tr>
                <td>代表人物</td>
                <td>大卫、安格尔</td>
                <td>德拉克洛瓦、弗里德里希、透纳</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-tip-box">
          <span className="tip-label">辩证理解</span>
          <p>
            新古典主义和浪漫主义并非简单的二元对立。许多艺术家在两极之间游走——
            戈雅的宫廷肖像具有新古典主义的精确，但他的"黑色绘画"是最极端的浪漫主义表达；
            安格尔虽然坚持线条至上，但他的东方主义题材（如《大宫女》）充满了
            浪漫主义式的异域想象。真正伟大的艺术家总是超越流派的标签。
          </p>
        </div>

        {/* ================================================================
            SECTION 6: 写实主义
            ================================================================ */}
        <h2 className="lesson-section-title">六、写实主义——回到大地</h2>

        <h3 className="lesson-subsection-title">6.1 从理想到现实</h3>

        <p className="lesson-paragraph">
          <span className="term">写实主义<span className="term-en">Realism</span></span>
          （约1840–1880年）是19世纪中叶的又一次激进转向。如果说浪漫主义逃向了遥远的中世纪和
          崇高的自然景观，写实主义则坚定地回到了<b>此时此地</b>——城市街道上的工人、
          乡村田野中的农妇、资产阶级客厅里的日常生活。写实主义画家们拒绝一切理想化：
          不画神话英雄，不画浪漫废墟，只画眼前的现实世界——包括它的丑陋、苦难和平庸。
        </p>

        <p className="lesson-paragraph">
          这场运动的背景是19世纪中叶欧洲的剧烈社会变革：工业革命改变了城乡面貌，
          1848年的革命浪潮席卷欧洲大陆，马克思和恩格斯发表了《共产党宣言》，
          达尔文的进化论动摇了人类在宇宙中的特殊地位，实证主义哲学（孔德）强调
          可观察的事实优于形而上的思辨。在这样的时代氛围中，艺术家们开始质问：
          为什么绘画只能服务于宗教、神话和贵族的荣耀？
          <b>普通人的生活难道不值得被描绘吗？</b>
        </p>

        <h3 className="lesson-subsection-title">6.2 库尔贝——"给我看一个天使"</h3>

        <p className="lesson-paragraph">
          <b>古斯塔夫·库尔贝</b>（Gustave Courbet，1819–1877）是写实主义的宣言者和实践者。
          他以一种近乎挑衅的姿态拒绝了学院派的一切规范——在他看来，绘画不应该美化世界，
          而应该<b>如实地呈现世界</b>，即使这意味着画面中出现了"不够美"的事物。
          他的名言"给我看一个天使，我就画一个天使"（<em>Show me an angel and I'll paint one</em>）
          完美概括了写实主义的宣言：艺术只描绘可以看见和触摸的事物。
        </p>

        <p className="lesson-paragraph">
          库尔贝的《奥尔南的葬礼》（<em>A Burial at Ornans</em>，1849–1850）是写实主义的
          里程碑式作品——一幅巨大的画面（3.14×6.63米）被用来描绘一场普通村庄的葬礼。
          在此之前，只有历史画和宗教画才有资格使用如此大的尺幅。库尔贝将他家乡奥尔南
          的村民们以真人大小绘制在画面上——没有英雄，没有戏剧，没有美化，
          只有一群粗犷的乡下人围绕着一个敞开的墓穴。巴黎的批评家们大为震惊，
          认为这是对"高雅艺术"的侮辱——但这正是库尔贝的意图。
        </p>

        <div className="lesson-quote">
          <p>
            "我不能画天使，因为我从来没有见过他们。给我看一个天使，我就画一个天使。
            绘画是一种本质上具体的艺术，只能由真实存在的事物的再现构成。"
          </p>
          <div className="lesson-quote-source">—— 古斯塔夫·库尔贝</div>
        </div>

        <h3 className="lesson-subsection-title">6.3 米勒——劳动的尊严</h3>

        <p className="lesson-paragraph">
          <b>让-弗朗索瓦·米勒</b>（Jean-François Millet，1814–1875）是与库尔贝同时代但
          气质截然不同的写实主义画家。如果说库尔贝的写实是挑衅式的、政治性的，
          米勒的写实则是温厚的、近乎宗教性的。他一生主要描绘法国农村的劳动场景——
          播种、收割、拾穗、祈祷——赋予最卑微的体力劳动以一种庄严的纪念碑感。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F1%2F1f%2FJean-Fran%25C3%25A7ois_Millet_-_Gleaners_-_Google_Art_Project_2.jpg%2F1280px-Jean-Fran%25C3%25A7ois_Millet_-_Gleaners_-_Google_Art_Project_2.jpg"
            alt="米勒《拾穗者》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">拾穗者（The Gleaners）</div>
            <div className="artwork-meta">米勒 · 1857年 · 布面油画 · 83.5×111cm · 奥赛博物馆</div>
            <div className="artwork-description">
              三位农妇在收割后的田野中弯腰拾取遗落的麦穗——这是当时最贫困的农民
              才会从事的劳动。米勒用温暖的金色调和庄重的构图赋予这一场景以古典的
              庄严感。远景中丰收的麦垛与近景中弯腰的贫困身影形成了含蓄的社会批判——
              丰收的果实归于地主，贫民只能拾取残余。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">6.4 杜米埃——讽刺的力量</h3>

        <p className="lesson-paragraph">
          <b>奥诺雷·杜米埃</b>（Honoré Daumier，1808–1879）是写实主义运动中最具社会批判锋芒
          的艺术家。他主要以<span className="term">石版画<span className="term-en">Lithograph</span></span>
          和讽刺漫画闻名——一生创作了超过四千幅政治讽刺画，发表在巴黎的报纸杂志上。
          他的漫画尖锐地嘲讽了路易-菲利普国王、资产阶级的虚伪以及司法系统的腐败，
          为此曾入狱六个月。
        </p>

        <p className="lesson-paragraph">
          杜米埃证明了一个重要的观点：<b>艺术不必局限于油画和大理石</b>。
          印刷在报纸上的版画、漫画和讽刺画同样可以具有深刻的艺术价值和社会影响力。
          他的油画虽然在生前较少受到关注，但其粗犷有力的笔触和对底层人民生活的
          深切同情，深深影响了后来的表现主义者。
        </p>

        <h3 className="lesson-subsection-title">6.5 前拉斐尔派——另一条路径</h3>

        <p className="lesson-paragraph">
          在英国，一群年轻画家选择了写实主义的另一种表达方式。1848年，
          <b>约翰·埃弗里特·米莱</b>（John Everett Millais）、<b>但丁·加百列·罗塞蒂</b>
          （Dante Gabriel Rossetti）和<b>威廉·霍尔曼·亨特</b>（William Holman Hunt）
          成立了<span className="term">前拉斐尔兄弟会
          <span className="term-en">Pre-Raphaelite Brotherhood</span></span>。
          他们认为自拉斐尔以来的学院派艺术已经变得僵化和虚假，主张回到拉斐尔之前的
          中世纪和早期文艺复兴时期，以极度精细的写实技法描绘自然——
          每一片叶子、每一块苔藓都要如实再现。
        </p>

        <p className="lesson-paragraph">
          前拉斐尔派的"写实"与库尔贝式的写实有着根本的不同：库尔贝描绘的是当代社会的
          平凡现实，前拉斐尔派则用写实的技法描绘中世纪传说和文学场景——
          他们的现实主义服务于一种浪漫的怀旧。尽管如此，他们对自然的精确观察
          和对学院成规的反叛精神，使他们在19世纪英国艺术中占有独特的位置。
        </p>

        {/* ================================================================
            SECTION 7: 时代精神与艺术演变
            ================================================================ */}
        <h2 className="lesson-section-title">七、时代精神与艺术演变——三百年的钟摆</h2>

        <h3 className="lesson-subsection-title">7.1 反叛的逻辑</h3>

        <p className="lesson-paragraph">
          回顾这三百年的艺术史，一个清晰的模式浮现出来：<b>每一个运动都是对前一个运动的反叛</b>。
          矫饰主义反叛文艺复兴的完美均衡；巴洛克将矫饰主义的不安转化为宏大的戏剧性；
          洛可可将巴洛克的沉重转化为轻盈的愉悦；新古典主义以理性的严肃回击洛可可的轻浮；
          浪漫主义以情感的激烈回击新古典主义的冰冷；写实主义则以现实的平凡回击浪漫主义的幻想。
        </p>

        <p className="lesson-paragraph">
          这个钟摆运动可以被概括为几对核心张力的反复交替：
        </p>

        <ul className="lesson-list">
          <li><b>理性 ↔ 感性</b>：新古典主义（理性）→ 浪漫主义（感性）→ 写实主义（理性的另一种形式——实证）</li>
          <li><b>理想 ↔ 现实</b>：巴洛克（理想化的戏剧）→ 洛可可（理想化的享乐）→ 新古典主义（理想化的美德）→ 写实主义（直面现实）</li>
          <li><b>线条 ↔ 色彩</b>：新古典主义/安格尔（线条）→ 浪漫主义/德拉克洛瓦（色彩）→ 印象派将进一步解放色彩</li>
          <li><b>宏大 ↔ 日常</b>：巴洛克的宏大叙事 → 维米尔的日常诗意 → 新古典主义的英雄史诗 → 写实主义的日常现实</li>
        </ul>

        <h3 className="lesson-subsection-title">7.2 艺术是社会的镜子</h3>

        <p className="lesson-paragraph">
          这些风格的更替并非纯粹的美学游戏——它们深深植根于社会、政治和哲学的变革之中。
          巴洛克与反宗教改革和绝对君主制相伴；洛可可反映了旧制度末期贵族的享乐主义；
          新古典主义与启蒙运动和法国大革命同步；浪漫主义是工业革命时代对机器文明的抗议；
          写实主义则是工人阶级兴起和实证主义哲学的艺术回响。
          <b>理解一幅画，不仅要看它画了什么，还要问它为什么在那个时刻被画出来。</b>
        </p>

        <h3 className="lesson-subsection-title">7.3 三百年艺术运动总览</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>运动</th>
                <th>时期</th>
                <th>核心特征</th>
                <th>代表艺术家</th>
                <th>反叛对象</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>矫饰主义</td>
                <td>约1520–1600</td>
                <td>拉长变形、不安色彩、复杂空间</td>
                <td>帕尔米贾尼诺、埃尔·格列柯</td>
                <td>文艺复兴的完美均衡</td>
              </tr>
              <tr>
                <td>巴洛克</td>
                <td>约1600–1750</td>
                <td>戏剧性光影、运动感、情感强度</td>
                <td>卡拉瓦乔、伦勃朗、维米尔、鲁本斯、委拉斯开兹、贝尼尼</td>
                <td>矫饰主义的知性游戏</td>
              </tr>
              <tr>
                <td>洛可可</td>
                <td>约1720–1780</td>
                <td>轻盈、粉嫩、装饰性、感官愉悦</td>
                <td>华托、布歇、弗拉戈纳尔</td>
                <td>巴洛克的沉重与庄严</td>
              </tr>
              <tr>
                <td>新古典主义</td>
                <td>约1760–1830</td>
                <td>线条至上、古典题材、道德严肃</td>
                <td>大卫、安格尔</td>
                <td>洛可可的轻浮与享乐</td>
              </tr>
              <tr>
                <td>浪漫主义</td>
                <td>约1790–1850</td>
                <td>情感、崇高、色彩、个人表达</td>
                <td>德拉克洛瓦、弗里德里希、透纳、席里柯、戈雅</td>
                <td>新古典主义的理性克制</td>
              </tr>
              <tr>
                <td>写实主义</td>
                <td>约1840–1880</td>
                <td>日常题材、社会关注、反理想化</td>
                <td>库尔贝、米勒、杜米埃</td>
                <td>浪漫主义的幻想逃避</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">7.4 走向现代——未完的故事</h3>

        <p className="lesson-paragraph">
          到19世纪中叶，写实主义将艺术带回了对日常现实的直接面对。但下一个问题已经在酝酿：
          如果绘画的目的是忠实地再现眼前的世界，那么刚刚发明的<b>照相术</b>（1839年）
          不是能够做得更好吗？这个挑战将推动艺术走上一条全新的道路——
          从<span className="term">印象派<span className="term-en">Impressionism</span></span>
          开始，艺术将不再以"再现"为最高目标，而是探索色彩、光线、形式和观看本身的
          无穷可能。这将是下一章的故事。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>章末思考：</b>在这三百年间，从矫饰主义到写实主义，艺术经历了一个巨大的循环。
            它从文艺复兴的完美出发，经过各种变形、爆发、收缩和转向，最终在写实主义中
            回到了对"眼前所见"的忠实——但此时的"忠实"已经与文艺复兴完全不同。
            文艺复兴的忠实是理想化的，写实主义的忠实是社会性的。
            这个差异暗示了一个深刻的真理：<b>我们永远无法"客观地"看世界——
            我们总是透过自己时代的精神棱镜在观看。</b>
          </p>
        </div>

        <div className="lesson-quote">
          <p>
            "每一代人都必须重新从自己的经验出发，去理解艺术的意义。
            没有任何传统可以被不加反思地继承。"
          </p>
          <div className="lesson-quote-source">—— 恩斯特·贡布里希《艺术的故事》</div>
        </div>

      </div>
    </div>
  );
};

export default BaroqueToRomanticismLesson;
