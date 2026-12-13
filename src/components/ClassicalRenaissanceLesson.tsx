import { DetailStudy } from '../studies/atelier/DetailStudy';
import React from 'react';
import { ArtworkImage } from './ArtworkImage';

/**
 * Chapter 12 — 古典到文艺复兴 (Classical to Renaissance)
 *
 * A comprehensive art history lesson spanning roughly two millennia,
 * from the idealised forms of ancient Greece through the revolutionary
 * achievements of the Renaissance. Covers Greek idealism, Roman realism,
 * Byzantine/Romanesque/Gothic medieval art, the Early and High
 * Renaissance in Italy, and the Northern Renaissance.
 */
export const ClassicalRenaissanceLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        {/* ======== Title ======== */}
        <h1 className="lesson-title">古典到文艺复兴</h1>
        <div className="lesson-title-en">From Classical Antiquity to the Renaissance</div>

        <p className="lesson-paragraph">
          先看一双脚。古希腊雕像中，两脚一实一虚，肩胯跟着一高一低。壁画里的人若也这样站，画家还须想办法让人看出脚下有地，身后有路。
        </p>

        <p className="lesson-paragraph">
          从陶瓶上的侧影到教堂里的马赛克，再到画着拱顶的壁画，脚与地面的关系很不一样。换一件作品，先看看人站在哪里，再看他的身体怎样转向周围的人。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>看图时可以做个记号。</b>用一笔标出肩线，一笔标出胯线，再从颈窝向下垂一条线。它落在两脚之间，还是靠近一只脚？可以在<a href="#figure-and-gesture/study">人体练习</a>里先试一遍。
          </p>
        </div>

        {/* ================================================================
            SECTION 1: 古希腊罗马美术
            ================================================================ */}
        <h2 className="lesson-section-title">一、古希腊与古罗马的人像和空间</h2>

        <h3 className="lesson-subsection-title">1.1 希腊理想主义与人体典范</h3>

        <p className="lesson-paragraph">
          说古希腊雕塑中的<span className="term">理想化<span className="term-en">Idealism</span></span>，可以先看雕刻家怎样安排各部分的比例。肩有多宽，腿有多长，站着不动时，身体两侧的轮廓又有什么差别？
        </p>

        <p className="lesson-paragraph">
          <b>波利克莱托斯</b>（Polykleitos，活跃于公元前5世纪）是这一理想主义美学的最伟大
          实践者之一。他撰写了一部名为《
          <span className="term">法则<span className="term-en">Canon</span></span>》的论文，
          系统阐述了人体各部分之间应遵循的数学比例关系——例如，头部应为身高的七分之一，
          躯干与腿部有着特定的黄金比例。他的雕塑《
          <span className="term">持矛者<span className="term-en">Doryphoros</span></span>》
          正是这套理论的具象化：人物微微弯曲一腿、重心偏移，形成了著名的
          <span className="term">对立平衡式<span className="term-en">Contrapposto</span></span>
          姿态——一种自然而优雅的S形曲线，赋予静态雕塑以生命的律动感。
        </p>

        <p className="lesson-paragraph">
          到了公元前4世纪，<b>普拉克西特列斯</b>（Praxiteles）将希腊雕塑推向了一个新的高度。
          与波利克莱托斯的阳刚力量感不同，普拉克西特列斯偏爱一种<b>柔美而感性</b>的表达。
          他的《克尼多斯的阿芙洛狄忒》是已知西方美术史上最早的大型女性裸体雕塑，
          开创了此后两千年来女性裸体作为艺术主题的传统。希腊晚期（
          <span className="term">希腊化时期<span className="term-en">Hellenistic Period</span></span>，
          约前323–前31年）的雕塑则愈发追求戏剧性与情感张力，如著名的
          《拉奥孔与儿子们》和《萨莫色雷斯的胜利女神》。
        </p>

        <div className="artwork-example">
          <span className="art-text-only">作品笔记</span>
          <div className="artwork-caption">
            <div className="artwork-title">米洛的维纳斯（Venus de Milo）</div>
            <div className="artwork-meta">
              佚名 · 约前130–前100年 · 大理石 · 高204cm · 巴黎卢浮宫
            </div>
            <div className="artwork-description">
              这件发现于米洛斯岛的雕塑是希腊化时期的杰作，完美融合了古典时期的理想化比例
              与晚期的柔和感性。尽管双臂已失，其微妙的身体扭转和衣褶的流畅处理依然令人叹为观止。
              注意对立平衡式（Contrapposto）的姿态如何赋予石头以生命的呼吸感——
              这正是希腊雕塑最核心的美学成就。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">1.2 希腊瓶画：黑绘与红绘</h3>

        <p className="lesson-paragraph">
          希腊雕塑之外，<b>瓶画</b>（Vase Painting）是我们了解古希腊绘画艺术的最重要来源——
          因为希腊壁画几乎无一幸存。希腊陶瓶不只是日用器皿，更是精美的艺术载体，上面描绘了
          神话故事、运动竞技、日常生活与战争场面。瓶画经历了两个主要阶段：
        </p>

        <ul className="lesson-list">
          <li>
            <b>黑绘风格</b>（<span className="term">Black-Figure<span className="term-en">约前7–前5世纪</span></span>）：
            用黑色釉料在红色陶土上描绘人物剪影，然后用尖笔刻出细节线条。
            代表画家有<b>埃克塞基亚斯</b>（Exekias），其作品《阿贾克斯与阿喀琉斯对弈》
            展现了惊人的叙事能力与构图才华。
          </li>
          <li>
            <b>红绘风格</b>（<span className="term">Red-Figure<span className="term-en">约前530年后</span></span>）：
            技法逆转——背景涂黑而人物保留陶土的红色，用画笔而非刻刀描绘细节。
            这一革新极大地解放了线条的表现力，使画家能够描绘更加复杂的姿态、
            透视缩短（foreshortening）和衣纹质感。
          </li>
        </ul>

        <div className="lesson-tip-box">
          <span className="tip-label">观察要点</span>
          <p>
            黑绘在深色剪影上刻线，红绘则在留出的陶土色上用笔画线。找一个弯着的膝盖，比较两种画法怎样交代膝头的骨节和腿肚的转折。
          </p>
        </div>

        <h3 className="lesson-subsection-title">1.3 罗马美术：肖像写实与装饰壁画</h3>

        <p className="lesson-paragraph">
          罗马肖像中，有些老人脸上的皱纹、松弛的皮肤刻得很细。换到皇帝的肖像，面容和身材又常经过修饰。两种做法都见于罗马，选哪一种，与像是为谁做的、摆在哪里有关。
        </p>

        <p className="lesson-paragraph">
          罗马绘画最令人惊叹的遗存来自<b>庞贝</b>（Pompeii）和<b>赫库兰尼姆</b>
          （Herculaneum）——这两座城市在公元79年被维苏威火山爆发的火山灰瞬间封存，
          为我们保留了大量精美的壁画。这些壁画展示了惊人的技巧：
          <span className="term">错觉主义<span className="term-en">Illusionism</span></span>
          ——通过绘制假窗户、假柱廊和虚构的花园景色，在平坦的墙壁上创造三维空间的幻觉。
          庞贝壁画的风格被学者分为四个阶段，其中"第二风格"（约前80–前20年）的
          建筑错觉尤其令人叹为观止。
        </p>

        <div className="artwork-example">
          <span className="art-text-only">作品笔记</span>
          <div className="artwork-caption">
            <div className="artwork-title">秘仪庄园壁画（Villa of the Mysteries）</div>
            <div className="artwork-meta">
              佚名 · 约前60年 · 壁画 · 庞贝秘仪庄园（Villa dei Misteri）
            </div>
            <div className="artwork-description">
              这组壁画描绘了酒神狄俄尼索斯秘密入教仪式的场景，人物几乎真人大小，
              以深红色背景衬托出庄严而神秘的氛围。注意人物的体量感和空间表现——
              罗马画家已经掌握了相当成熟的明暗法和空间暗示技巧，
              这些技巧在中世纪几乎完全失传，直到文艺复兴才被重新"发现"。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          除壁画外，罗马人还是
          <span className="term">镶嵌画<span className="term-en">Mosaic</span></span>
          的大师。镶嵌画用数以千万计的细小彩色石块（
          <span className="term">嵌片<span className="term-en">Tesserae</span></span>）
          拼组出复杂的图案和叙事场景。庞贝的"亚历山大镶嵌画"描绘了亚历山大大帝在伊苏斯
          战役中的英姿，其构图之复杂、动态之生动，堪称古代镶嵌画的巅峰之作。
          镶嵌画这一技术后来被拜占庭帝国继承并发扬光大，成为中世纪最重要的视觉艺术形式之一。
        </p>

        <div className="lesson-quote">
          <p>
            "艺术不是模仿自然，而是与自然竞赛。"
          </p>
          <div className="lesson-quote-source">
            —— 老普林尼（Pliny the Elder），《自然史》
          </div>
        </div>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>希腊美术</th>
                <th>罗马美术</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>核心追求</td>
                <td>理想化的完美（Idealism）</td>
                <td>个体化的真实（Verism）</td>
              </tr>
              <tr>
                <td>人物表现</td>
                <td>概括的、类型化的面貌</td>
                <td>个人化的、写实的肖像</td>
              </tr>
              <tr>
                <td>主要题材</td>
                <td>神话、体育竞技、理想人体</td>
                <td>肖像、历史叙事、建筑装饰</td>
              </tr>
              <tr>
                <td>雕塑材料</td>
                <td>青铜、大理石</td>
                <td>大理石（大量复制希腊青铜原作）</td>
              </tr>
              <tr>
                <td>绘画遗存</td>
                <td>陶瓶画（壁画几乎全部失传）</td>
                <td>庞贝壁画、镶嵌画</td>
              </tr>
              <tr>
                <td>空间观念</td>
                <td>从平面装饰走向三维暗示</td>
                <td>成熟的建筑错觉与空间深度</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ================================================================
            SECTION 2: 中世纪美术
            ================================================================ */}
        <h2 className="lesson-section-title">二、中世纪美术——通向天国的窗口</h2>

        <p className="lesson-paragraph">
          长久以来，中世纪艺术被文艺复兴以降的批评家们视为一个"黑暗"的低谷——
          一个古典技巧被遗忘、自然主义倒退为"笨拙平面"的漫长时期。这一观点是<b>严重的误解</b>。
          中世纪艺术之所以"看起来平面"，不是因为画家不会画得更"立体"，
          而是因为他们根本不想画得更立体。在基督教神学的框架中，物质世界是短暂和虚幻的，
          唯有<b>精神的真实</b>才是永恒的。中世纪艺术的任务不是描绘眼睛看到的世界，
          而是<b>呈现灵魂应当仰望的天国</b>。
        </p>

        <div className="lesson-warning-box">
          <p>
            <b>常见误解：</b>"中世纪艺术家不懂透视和比例，所以画得很平。"事实上，中世纪美术
            采用的是一套完全不同的视觉逻辑——<b>等级透视</b>（Hieratic Scale）。
            画面中人物的大小取决于其精神重要性，而非在空间中的物理位置。基督和圣母
            被画得最大，普通信徒最小。这不是"错误"，而是一套自洽的表意系统。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.1 拜占庭艺术：金色的永恒</h3>

        <p className="lesson-paragraph">
          <span className="term">拜占庭艺术<span className="term-en">Byzantine Art</span></span>
          （约330–1453年）是中世纪最持久、最辉煌的艺术传统。以君士坦丁堡（今伊斯坦布尔）
          为中心的东罗马帝国，将古典遗产与基督教精神熔铸为一种独特的视觉语言。
          拜占庭艺术的三大特征是：
        </p>

        <ol className="lesson-list">
          <li>
            <b>金色背景</b>——不是装饰，而是神学象征。金色代表上帝的光芒，
            取消了自然空间和时间的暗示，将场景置于永恒之中。
          </li>
          <li>
            <b>正面性</b>（Frontality）——圣像中的基督和圣人几乎总是正面朝向观者，
            目光直视你的灵魂。这不是肖像，而是
            <span className="term">显灵<span className="term-en">Theophany</span></span>
            ——神圣存在的显现。
          </li>
          <li>
            <b>镶嵌画</b>——拜占庭将罗马镶嵌画传统发展到了极致。
            无数微小的彩色玻璃嵌片（包括贴金箔的嵌片）被以微妙的角度嵌入灰泥，
            当烛光照射其上时，整面墙壁闪烁出超凡的光芒。
          </li>
        </ol>

        <div className="artwork-example">
          <span className="art-text-only">作品笔记</span>
          <div className="artwork-caption">
            <div className="artwork-title">三圣像镶嵌画（Deësis Mosaic）</div>
            <div className="artwork-meta">
              佚名 · 约1261年 · 镶嵌画 · 伊斯坦布尔圣索菲亚大教堂
            </div>
            <div className="artwork-description">
              这幅位于圣索菲亚大教堂南廊的晚期拜占庭镶嵌画堪称中世纪艺术的巅峰之作。
              基督居中，圣母和施洗者约翰分列两侧，为人类向基督祈求怜悯。
              注意基督面部的微妙明暗变化——尽管整体风格仍然是平面化的，但嵌片的精细排列
              创造了一种几乎如绘画般的质感过渡，暗示着拜占庭晚期已经在朝自然主义方向探索。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">2.2 罗马式艺术与手抄本插图</h3>

        <p className="lesson-paragraph">
          在西欧，<span className="term">罗马式艺术<span className="term-en">Romanesque Art</span></span>
          （约1000–1200年）标志着古典传统在经历了几个世纪的衰微之后重新获得了纪念性和力量感。
          这一时期的教堂建筑以厚重的石墙、半圆拱券和简洁而有力的雕刻装饰为特征——
          "Romanesque"之名正暗示了它与古罗马建筑的渊源关系。
        </p>

        <p className="lesson-paragraph">
          然而，罗马式时期最精美的艺术成就或许并不在教堂的石墙上，
          而在修道院缮写室中一页页精心绘制的
          <span className="term">手抄本插图<span className="term-en">Manuscript Illumination</span></span>
          之中。中世纪的修士们用矿物颜料和金箔在羊皮纸上绘制出令人眩目的彩饰首字母
          （Historiated Initials）和整页插图，将文字与图像编织成一个有机的整体。
          这些作品虽然不追求三维空间的幻觉，却在线条的精妙、色彩的丰富和图案的复杂性上
          达到了令人叹为观止的高度。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/studies/kells.webp"
            alt="凯尔斯书中Chi Rho页"
          />
          <div className="artwork-caption">
            <div className="artwork-title">凯尔斯书 Chi-Rho 页（Book of Kells, Folio 34r）</div>
            <div className="artwork-meta">
              佚名修士 · 约800年 · 矿物颜料、墨水、金箔、犊皮纸 · 都柏林三一学院图书馆
            </div>
            <div className="artwork-description">
              凯尔斯书是爱尔兰-撒克逊手抄本艺术的巅峰之作。这一页描绘的是基督名号缩写
              "XPI"（Chi-Rho-Iota），但字母已被无限复杂的螺旋纹、编织图案和微型动物形象
              所覆盖，几乎消融在装饰的海洋中。每一平方厘米都充满了令人难以置信的精密细节——
              据说需要用放大镜才能完全欣赏其全部精妙之处。这种将文字化为纯粹视觉音乐的做法，
              与其说是"插图"，不如说是一种冥想性的视觉祈祷。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">2.3 哥特式艺术：光的神学</h3>

        <p className="lesson-paragraph">
          <span className="term">哥特式艺术<span className="term-en">Gothic Art</span></span>
          （约1140–1500年）诞生于法兰西岛（Île-de-France），其核心革新在于建筑技术的突破——
          <b>尖拱</b>（Pointed Arch）、<b>肋拱穹顶</b>（Ribbed Vault）和
          <b>飞扶壁</b>（Flying Buttress）的组合使用，让教堂的墙壁可以被大面积的窗户所取代。
          这一技术革新的背后是一种深刻的神学理念：
          <span className="term">光的形而上学<span className="term-en">Metaphysics of Light</span></span>
          ——上帝就是光，而教堂应当成为沐浴在神圣之光中的天国意象。
        </p>

        <p className="lesson-paragraph">
          <span className="term">彩色玻璃窗<span className="term-en">Stained Glass</span></span>
          由此成为哥特式教堂最重要的艺术媒介。沙特尔大教堂（Chartres Cathedral）的
          彩色玻璃窗是中世纪彩色玻璃艺术的最高成就——176扇窗户、总面积超过2600平方米，
          描绘了从《创世纪》到末日审判的整部基督教救赎史。当阳光透过这些深蓝、宝红和翡翠绿
          的玻璃窗照射进来时，整个教堂内部被笼罩在一片超凡的彩色光辉之中，
          信众仿佛置身于天国的边界。
        </p>

        <div className="artwork-example">
          <span className="art-text-only">作品笔记</span>
          <div className="artwork-caption">
            <div className="artwork-title">沙特尔大教堂彩色玻璃窗——圣尤斯塔斯生平</div>
            <div className="artwork-meta">
              佚名 · 约1210年 · 彩色玻璃 · 法国沙特尔大教堂
            </div>
            <div className="artwork-description">
              哥特式彩色玻璃窗不仅是装饰，更是面向不识字信众的"石头圣经"。
              每个圆形或菱形格子中都讲述着圣经故事或圣徒传记的一个场景。
              沙特尔特有的"沙特尔蓝"（Chartres Blue）——一种深邃而通透的钴蓝色——
              至今仍无法被完全复制。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          到了14世纪晚期和15世纪初，哥特式风格演变为优雅而精致的
          <span className="term">国际哥特式<span className="term-en">International Gothic</span></span>
          风格。这一风格横跨整个欧洲宫廷，特征是修长纤细的人物、华丽的衣饰细节、
          丰富的金色装饰和精致的自然观察（花卉、鸟类、风景）。林堡兄弟（Limbourg Brothers）
          为贝里公爵创作的《<em>极美时祷书</em>》（Très Riches Heures du Duc de Berry）
          是国际哥特式风格的巅峰，其中的十二月历画以梦幻般的色彩描绘了中世纪法国的四季景色，
          细腻入微地记录了从农民耕作到贵族狩猎的一切生活场景。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>金底的画，空间在哪里？</b>先把背景遮住，看袍袖的褶线怎样绕过胳膊，看谁的衣摆挡住了旁人的脚。即使身后没有画出通往远方的路，画家仍能用遮挡和衣纹交代体积与前后。
          </p>
        </div>

        <div className="lesson-quote">
          <p>
            "物质之光是神圣之光最完美的世俗类比。"
          </p>
          <div className="lesson-quote-source">
            —— 叙热院长（Abbot Suger），圣丹尼修道院教堂改建者，哥特式建筑的创始推动者
          </div>
        </div>

        {/* ================================================================
            SECTION 3: 早期文艺复兴
            ================================================================ */}
        <h2 className="lesson-section-title">三、早期文艺复兴的壁画与透视</h2>

        <p className="lesson-paragraph">
          <span className="term">文艺复兴<span className="term-en">Renaissance</span></span>有「再生」之意。古代的雕像、建筑和文献又成了研究的对象。<span className="term">人文主义<span className="term-en">Humanism</span></span>者研读古典著作，画家也从古代人物像中揣摩身体的比例与姿势。教堂里的故事仍有人画，讲故事的手法却在变化。
        </p>

        <h3 className="lesson-subsection-title">3.1 乔托画中的人物与场地</h3>

        <p className="lesson-paragraph">
          <b>乔托·迪·邦多纳</b>（Giotto di Bondone，约1267–1337）被瓦萨里称为
          "意大利绘画复兴的第一人"。在他之前的拜占庭风格画家们——被统称为
          <em>maniera greca</em>（"希腊风格"）——画中的人物是平面的符号，
          悬浮在金色的虚空之中。乔托第一次让人物<b>站在了坚实的地面上</b>，
          拥有了体积和重量，置身于可以辨认的空间之中，并且流露出真实的人类情感。
        </p>

        <p className="lesson-paragraph">
          他在帕多瓦<b>斯克罗维尼礼拜堂</b>（Scrovegni Chapel / Arena Chapel，约1305年完成）
          的壁画系列是这一革命性转变的纪念碑。在描绘基督生平和圣母故事的38个场景中，
          乔托用简洁而有力的构图、浑厚的人物造型和令人信服的情感表达，
          开创了一种全新的绘画语言。尤其是《哀悼基督》（Lamentation）中，
          围绕基督遗体的悲痛人群——每个人物以不同的姿态和面部表情传达着各自的哀伤——
          被公认为西方艺术史上最动人的叙事性场景之一。
        </p>

        <div className="artwork-example">
          <ArtworkImage src="/images/studies/lamentation.webp" alt="乔托，哀悼基督" />
          <div className="artwork-caption">
            <div className="artwork-title">哀悼基督（Lamentation）</div>
            <div className="artwork-meta">
              乔托（Giotto） · 约1305年 · 壁画 · 帕多瓦斯克罗维尼礼拜堂
            </div>
            <div className="artwork-description">
              乔托的革命性在于他让画中的人物第一次拥有了真实的情感和物理存在感。
              注意圣母抱住基督遗体时的绝望姿态，左侧背对观者的两个蹲伏人物的厚重体量感，
              以及天空中悲恸飞舞的天使——每一个都以不同的姿势传达着痛苦。
              对角线下降的山坡构图将所有视线引向基督的面部，形成了强烈的叙事焦点。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.2 布鲁内莱斯基与线性透视法</h3>

        <p className="lesson-paragraph">
          乔托虽然让画面拥有了前所未有的空间感，但他所使用的仍然是一种凭直觉的空间处理方式。
          真正将三维空间的再现变为一门<b>精确科学</b>的，是建筑师
          <b>菲利波·布鲁内莱斯基</b>（Filippo Brunelleschi，1377–1446）。约在1413年，
          他通过在佛罗伦萨洗礼堂前进行的一项著名实验，证明了
          <span className="term">线性透视法<span className="term-en">Linear Perspective</span></span>
          的数学原理：所有平行线在画面中汇聚于一个
          <span className="term">灭点<span className="term-en">Vanishing Point</span></span>，
          就像我们的眼睛实际感知的那样。
        </p>

        <p className="lesson-paragraph">
          建筑师兼理论家<b>莱昂·巴蒂斯塔·阿尔贝蒂</b>（Leon Battista Alberti）
          在1435年的论文《<em>论绘画</em>》（De Pictura）中系统阐述了透视法的理论基础，
          提出了一个影响深远的比喻：绘画是一扇<b>"打开的窗户"</b>（an open window），
          透过它我们看到窗外的世界。这一比喻定义了此后五百年西方绘画的基本范式——
          直到现代主义画家们决定"关上窗户"。
        </p>

        <h3 className="lesson-subsection-title">3.3 马萨乔怎样画出拱顶的深度</h3>

        <p className="lesson-paragraph">
          <b>马萨乔</b>（Masaccio，1401–1428）虽然年仅27岁便英年早逝，
          却在极其短暂的生涯中完成了文艺复兴绘画技法的关键性飞跃。
          他在佛罗伦萨新圣母大殿（Santa Maria Novella）绘制的
          《<span className="term">圣三位一体<span className="term-en">The Holy Trinity</span></span>》
          （约1427年）是线性透视法在绘画中最早的完美应用之一。
          画中描绘了一座严格遵循几何透视法的罗马式拱形壁龛，十字架上的基督身后站立着上帝，
          圣灵以鸽子的形象出现在两者之间。壁龛的透视效果如此逼真，
          以至于16世纪的瓦萨里报道说，初次看到这幅壁画的人都以为墙上真的开了一个洞。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/studies/trinity.webp"
            alt="马萨乔《圣三位一体》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">圣三位一体（The Holy Trinity）</div>
            <div className="artwork-meta">
              马萨乔（Masaccio） · 约1427年 · 壁画 · 佛罗伦萨新圣母大殿
            </div>
            <div className="artwork-description">
              这幅壁画是透视法应用的里程碑。马萨乔精确计算了灭点的位置（位于画面底部、
              大约观者眼睛的高度），使整座虚构建筑的空间深度达到了惊人的真实感。
              画面最底部的骷髅铭文写道："我曾是你现在的样子，而你将成为我现在的样子"
              （Io fu già quel che voi sete e quel ch'i' son voi anco sarete）——
              将神学主题与视觉幻觉完美结合。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.4 波提切利——诗意与古典神话</h3>

        <p className="lesson-paragraph">
          <b>桑德罗·波提切利</b>（Sandro Botticelli，1445–1510）代表了早期文艺复兴的
          另一个面向——不是马萨乔那样对科学透视和体量感的探索，而是对<b>线条之美</b>
          和<b>诗意想象</b>的极致追求。波提切利的线条流畅而富有韵律感，
          有一种独特的音乐性质，这使他的画面在科学理性的时代保留了中世纪的梦幻气质。
        </p>

        <p className="lesson-paragraph">
          他的杰作《<span className="term">维纳斯的诞生<span className="term-en">The Birth of Venus</span></span>》
          （约1485年）是文艺复兴时期第一批以古典神话为题材的大型独立画作之一——
          这本身就是一个标志性的文化事件。在基督教统治了视觉艺术近千年之后，
          异教女神再次以全裸之姿出现在画布之上。然而波提切利笔下的维纳斯并非感官性的，
          而是精神性的——她的姿态借鉴了古典"端庄的维纳斯"（Venus Pudica）类型，
          面部表情忧郁而超然，仿佛一个柏拉图式理念的化身。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/downloads/1280px-Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg"
            alt="波提切利《维纳斯的诞生》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">维纳斯的诞生（The Birth of Venus）</div>
            <div className="artwork-meta">
              波提切利（Botticelli） · 约1485年 · 蛋彩画布 · 172.5×278.9cm · 佛罗伦萨乌菲兹美术馆
            </div>
            <div className="artwork-description">
              维纳斯从海中贝壳上升起，左侧风神泽菲罗斯将她吹向岸边，
              右侧"时序女神"伸出花斗篷迎接她。注意波提切利标志性的流畅线条——
              头发的飘动、衣纹的飞舞、海浪的波纹——整个画面如同一首可见的诗歌。
              解剖学上维纳斯的脖颈略长、左肩的衔接不甚自然，但这些"不准确"恰恰是
              波提切利有意为之的风格化处理，服务于整体的优美韵律。
            </div>
          </div>
        </div>

        <div className="lesson-tip-box">
          <span className="tip-label">发展线索</span>
          <p>
            把乔托、马萨乔和波提切利的人物放在一起看。乔托笔下衣袍的褶子，马萨乔画里的地面，波提切利笔下飞动的衣带，各自怎样帮你看出身体的姿势？
          </p>
        </div>

        {/* ================================================================
            SECTION 4: 盛期文艺复兴
            ================================================================ */}
        <h2 className="lesson-section-title">四、盛期文艺复兴的三位画家</h2>

        <p className="lesson-paragraph">
          <span className="term">盛期文艺复兴<span className="term-en">High Renaissance</span></span>通常指十五世纪末至十六世纪初的这段时期。看达·芬奇、米开朗基罗和拉斐尔的群像时，可以追着一个人的手势，看下一双手如何应答。
        </p>

        <h3 className="lesson-subsection-title">4.1 列奥纳多·达·芬奇——科学与神秘</h3>

        <p className="lesson-paragraph">
          <b>列奥纳多·达·芬奇</b>（Leonardo da Vinci，1452–1519）是人类历史上最接近
          "全能天才"（<em>uomo universale</em>）这一文艺复兴理想的人物。他同时是画家、
          雕塑家、建筑师、工程师、解剖学家、地质学家、植物学家和发明家——
          他的笔记本中充满了飞行器、坦克、潜水服和液压机械的设计图。
          然而在绘画领域，他最大的贡献是一种名为
          <span className="term">晕涂法<span className="term-en">Sfumato</span></span>
          的技法——字面意思是"如烟般消散"。
        </p>

        <p className="lesson-paragraph">
          晕涂法的原理是<b>用极其透明的多层油彩取代清晰的轮廓线</b>，
          使形状之间的过渡如同薄雾中的景物一样柔和而不确定。列奥纳多认为，
          在自然界中没有什么东西的边缘是"硬"的——我们看到的一切都沐浴在大气之中，
          边界在光线中微微溶解。这一发现不仅是视觉技巧的革新，
          更赋予了他的画作一种独特的<b>心理深度</b>——正是那些模糊的边界，
          让蒙娜丽莎的微笑永远在不同的表情之间游移，让我们永远无法确切把握她在想什么。
        </p>

        <div className="artwork-grid">
          <div className="artwork-example">
            <ArtworkImage
              src="/images/studies/mona.webp"
              alt="列奥纳多·达·芬奇《蒙娜丽莎》"
            />
            <div className="artwork-caption">
              <div className="artwork-title">蒙娜丽莎（Mona Lisa）</div>
              <div className="artwork-meta">
                达·芬奇 · 约1503–1519年 · 油画木板 · 77×53cm · 巴黎卢浮宫
              </div>
              <div className="artwork-description">
                晕涂法的极致运用：眼角和嘴角的阴影区域被刻意模糊化，
                使面部表情在"微笑"与"沉思"之间不断变化。
                背景中的岩石风景同样弥漫着蓝灰色的大气透视效果，
                暗示着无穷的空间深度。
              </div>
            </div>
          </div>
          <div className="artwork-example">
            <ArtworkImage
              src="/images/downloads/1280px-The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg"
              alt="列奥纳多·达·芬奇《最后的晚餐》"
            />
            <div className="artwork-caption">
              <div className="artwork-title">最后的晚餐（The Last Supper）</div>
              <div className="artwork-meta">
                达·芬奇 · 约1495–1498年 · 蛋彩/油彩壁画 · 460×880cm · 米兰感恩圣母堂
              </div>
              <div className="artwork-description">
                一点透视的完美范例：所有建筑线条汇聚于基督头部后方的灭点，
                使基督成为构图的绝对中心。十二使徒被分为四组三人，
                每组以戏剧性的手势和表情回应基督宣布"你们中间有一个人要出卖我"
                的惊人瞬间。列奥纳多将几何秩序与心理戏剧完美统一。
              </div>
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">4.2 米开朗基罗——人体的史诗</h3>

        <p className="lesson-paragraph">
          <b>米开朗基罗·博纳罗蒂</b>（Michelangelo Buonarroti，1475–1564）既作雕塑，也画壁画。他笔下的身体常在转动。先看胸口朝哪边，再看膝盖指向哪里，两者之间的扭转使坐着的人物也有了动势。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/downloads/1280px-Creaci_n_de_Ad_m.jpg"
            alt="米开朗基罗《创造亚当》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">创造亚当（The Creation of Adam）</div>
            <div className="artwork-meta">
              米开朗基罗 · 约1508–1512年 · 壁画 · 梵蒂冈西斯廷礼拜堂天顶
            </div>
            <div className="artwork-description">
              西斯廷天顶画的核心场景：上帝从天上伸出有力的右手，即将触及亚当慵懒伸出的左手——
              两指之间的微小间隙成为了艺术史上最著名的视觉符号，象征着神圣与人性之间
              永恒的联系与距离。注意上帝身后的红色斗篷，其形状暗示了人脑的解剖结构——
              这是米开朗基罗的解剖学知识和神学思考的惊人融合。
              整座天顶画包含300多个人物，米开朗基罗几乎独自一人在四年内完成了这项
              不可思议的工程。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          米开朗基罗的雕塑《<b>大卫</b>》（1501–1504年）同样是文艺复兴英雄主义的象征。
          与多纳泰罗的少年大卫不同，米开朗基罗的大卫是一位体格健硕、肌肉紧绷、
          目光锐利的青年战士——他正站在战斗前的瞬间，蓄势待发。这座高达5.17米的大理石巨像
          最初被放置在佛罗伦萨市政厅（Palazzo Vecchio）前的广场上，
          成为了佛罗伦萨共和国力量与自由精神的象征。
        </p>

        <h3 className="lesson-subsection-title">4.3 拉斐尔——和谐的理想</h3>

        <p className="lesson-paragraph">
          <b>拉斐尔·桑西</b>（Raphael Sanzio，1483–1520）画《雅典学院》，在几级台阶上安放了许多人物。有的成群交谈，有的独自倚坐。试着找找其中的空隙，它们把哪些人分成了一组？
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/downloads/1280px-_The_School_of_Athens__by_Raffaello_Sanzio_da_Urbino.jpg"
            alt="拉斐尔《雅典学院》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">雅典学院（The School of Athens）</div>
            <div className="artwork-meta">
              拉斐尔 · 约1509–1511年 · 壁画 · 约500×770cm · 梵蒂冈宗座宫签署室
            </div>
            <div className="artwork-description">
              文艺复兴精神的最高视觉宣言。画面中心的宏伟拱顶建筑中，
              柏拉图（以达·芬奇为模特）手指天空代表唯心主义，
              亚里士多德手掌向下代表经验主义——两位哲学巨人并肩而行，
              象征着文艺复兴人文主义对古典智慧的全面拥抱。
              前景中沉思的人物被认为是以米开朗基罗为模特的赫拉克利特——
              拉斐尔据说在看到西斯廷天顶画后，特意将这个形象加入了画面中，
              向他的伟大对手致敬。整幅画中约50个人物各具姿态，
              却在严格的建筑透视框架中达到了完美的统一。
            </div>
          </div>
        </div>

        <div className="lesson-quote">
          <p>
            "优秀的画家画他所看到的，伟大的画家画他所理解的。"
          </p>
          <div className="lesson-quote-source">
            —— 列奥纳多·达·芬奇（Leonardo da Vinci）
          </div>
        </div>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>列奥纳多</th>
                <th>米开朗基罗</th>
                <th>拉斐尔</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>核心追求</td>
                <td>自然的科学观察</td>
                <td>人体的精神表达</td>
                <td>和谐的完美综合</td>
              </tr>
              <tr>
                <td>标志技法</td>
                <td>晕涂法（Sfumato）</td>
                <td>英雄化人体、可怖崇高</td>
                <td>清晰构图、色彩和谐</td>
              </tr>
              <tr>
                <td>自我认同</td>
                <td>科学家-画家</td>
                <td>雕塑家（不情愿的画家）</td>
                <td>画家中的画家</td>
              </tr>
              <tr>
                <td>代表作</td>
                <td>蒙娜丽莎、最后的晚餐</td>
                <td>西斯廷天顶画、大卫</td>
                <td>雅典学院、西斯廷圣母</td>
              </tr>
              <tr>
                <td>影响</td>
                <td>大气透视、心理表达</td>
                <td>人体力量感、雄伟构图</td>
                <td>学院派"理想美"标准</td>
              </tr>
              <tr>
                <td>完成作品数量</td>
                <td>极少（约15幅确认作品）</td>
                <td>大量（雕塑+壁画+建筑）</td>
                <td>丰富（大量祭坛画和壁画）</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ================================================================
            SECTION 5: 北方文艺复兴
            ================================================================ */}
        <h2 className="lesson-section-title">五、北方文艺复兴的油画</h2>

        <p className="lesson-paragraph">
          在<a href="#classical-renaissance/study">《阿尔诺芬尼夫妇像》的凸面镜</a>里，还能看见画框这边的房间。留意镜面有多小，再找找窗户、人物的背影和门口的身影。画家把一间屋子的两面放在同一幅画里。
        </p>

        <h3 className="lesson-subsection-title">5.1 扬·凡·艾克——油画的先驱</h3>

        <p className="lesson-paragraph">
          <b>扬·凡·艾克</b>（Jan van Eyck，约1390–1441）并非油画的"发明者"——
          油性媒介在他之前已有人使用——但他是第一位将
          <span className="term">油画技法<span className="term-en">Oil Painting</span></span>
          发展到前所未有高度的大师。他发现，通过反复叠加极薄的透明油彩层（
          <span className="term">罩染法<span className="term-en">Glazing</span></span>），
          可以创造出蛋彩画（Tempera）无法企及的<b>光学深度和色彩饱和度</b>——
          颜色层层叠加，光线穿透表面、在底层反射后再穿出，产生一种宝石般的内发光效果。
        </p>

        <div className="artwork-example">
          <DetailStudy work="arnolfini" />
          <div className="artwork-caption">
            <div className="artwork-title">阿尔诺芬尼夫妇像（Arnolfini Portrait）</div>
            <div className="artwork-meta">
              扬·凡·艾克 · 1434年 · 油画木板 · 82.2×60cm · 伦敦国家美术馆
            </div>
            <div className="artwork-description">
              这幅画是一部视觉百科全书：每一个物件都被以照相般的精度描绘，
              同时承载着丰富的象征含义。背景中央的凸面镜是整幅画的点睛之笔——
              它不仅反映出房间的全貌（包括两个站在门口的人物，其中一个可能是画家本人），
              镜框周围还镶嵌着十个微型受难场景。吊灯上只有一支蜡烛在燃烧，
              有时被解读为神圣见证的象征。凡·艾克在镜子上方写下"扬·凡·艾克在此"
              （Johannes de eyck fuit hic, 1434），似乎是以法律见证人的身份签署这幅画——
              这一做法在当时极为罕见。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">5.2 丢勒——版画的巅峰</h3>

        <p className="lesson-paragraph">
          <b>阿尔布雷希特·丢勒</b>（Albrecht Dürer，1471–1528）是北方文艺复兴中
          最具国际视野的艺术家。他是一位纽伦堡金匠的儿子，曾两度远赴意大利学习，
          成为沟通南北方艺术传统的关键桥梁。丢勒在<b>版画</b>（
          <span className="term">木刻<span className="term-en">Woodcut</span></span>和
          <span className="term">铜版画<span className="term-en">Engraving</span></span>）
          领域达到了前无古人的高度——他用刻刀在金属板上创造出的线条精细度和调子丰富度，
          几乎令人难以置信。
        </p>

        <div className="artwork-grid">
          <div className="artwork-example">
            <ArtworkImage
              src="/images/downloads/The_Rhinoceros__NGA_1964.8.697__enhanced.png"
              alt="丢勒《犀牛》"
            />
            <div className="artwork-caption">
              <div className="artwork-title">犀牛（Rhinoceros）</div>
              <div className="artwork-meta">
                丢勒 · 1515年 · 木刻版画 · 约21.4×29.8cm
              </div>
              <div className="artwork-description">
                丢勒从未亲眼见过犀牛，仅凭一份文字描述和草图就创作了这幅版画。
                他将犀牛想象为一身铠甲的战斗机器——布满鳞片般的皮肤纹理、
                螺旋状的角和盔甲般的护板。尽管解剖学上并不准确，
                这幅版画却影响了此后两百多年欧洲人对犀牛的想象。
              </div>
            </div>
          </div>
          <div className="artwork-example">
            <ArtworkImage
              src="/images/studies/melencolia.webp"
              alt="丢勒《忧郁 I》"
            />
            <div className="artwork-caption">
              <div className="artwork-title">忧郁 I（Melencolia I）</div>
              <div className="artwork-meta">
                丢勒 · 1514年 · 铜版画 · 约24×18.8cm
              </div>
              <div className="artwork-description">
                西方版画艺术的最高杰作之一。一位带翼的忧郁天使沉思着，
                周围散落着几何工具、沙漏、天平和一个神秘的魔方阵。
                这幅作品是对创造性天才之痛苦的深刻冥想——
                知识的无限性与人类能力的有限性之间的永恒矛盾。
                铜版画的线条精度达到了极致，明暗调子的微妙变化令人叹为观止。
              </div>
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">5.3 博斯与勃鲁盖尔——奇幻与日常</h3>

        <p className="lesson-paragraph">
          <b>耶罗尼米斯·博斯</b>（Hieronymus Bosch，约1450–1516）是艺术史上最神秘、
          最不可思议的画家之一。他的画面充满了从未见过的怪诞生物、超现实的变形和
          梦魇般的场景——令人难以相信这些出自一位15世纪的虔诚天主教徒之手。
          他的三联画巨作《
          <span className="term">人间乐园<span className="term-en">The Garden of Earthly Delights</span></span>》
          是一部关于人类堕落的视觉百科全书：左扇描绘伊甸园，中幅展现一个充满裸体人群和
          巨大水果的感官幻境，右扇则是令人毛骨悚然的地狱景象——在那里，
          乐器变成了折磨罪人的刑具，骰子桌旁恶鬼豪赌，一只巨大的耳朵中间插着刀刃。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/downloads/1280px-El_jard_n_de_las_Delicias__de_El_Bosco.jpg"
            alt="博斯《人间乐园》三联画"
          />
          <div className="artwork-caption">
            <div className="artwork-title">人间乐园（The Garden of Earthly Delights）</div>
            <div className="artwork-meta">
              博斯（Bosch） · 约1490–1510年 · 油画木板三联画 · 220×389cm · 马德里普拉多博物馆
            </div>
            <div className="artwork-description">
              这幅三联画至今仍是艺术史上最具争议性的作品之一——
              学者们对其含义的解读五花八门，从道德教训到炼金术象征，从异端秘仪到纯粹的幻想。
              唯一确定的是，博斯的想象力超越了他的时代数百年——
              超现实主义者们在400年后将他视为自己的先驱。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          如果说博斯的世界是超自然的梦境，那么<b>老彼得·勃鲁盖尔</b>
          （Pieter Bruegel the Elder，约1525–1569）则是将目光投向了最朴素的人间日常。
          勃鲁盖尔被誉为"<b>农民画家</b>"（虽然他本人是一位有教养的城市知识分子），
          因为他以空前的热情和同情心描绘了尼德兰乡村的四季景色和农民的劳作与节庆。
          他的风景画是北方艺术中最宏大的全景式构图——在这些画面中，
          人类不是宇宙的中心，而是广阔自然中的渺小存在。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/downloads/1280px-Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow__Winter__-_Google_Art_Project.jpg"
            alt="勃鲁盖尔《雪中猎人》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">雪中猎人（Hunters in the Snow）</div>
            <div className="artwork-meta">
              勃鲁盖尔 · 1565年 · 油画木板 · 117×162cm · 维也纳艺术史博物馆
            </div>
            <div className="artwork-description">
              月令系列六幅画作中最著名的一幅，描绘了十二月/一月的冬日景色。
              三个猎人和一群疲倦的猎犬从左侧山坡走向画面深处——他们的身影将我们的视线
              引向下方广阔的冰冻山谷，那里有人在滑冰、打陀螺。
              远处是尖峭的阿尔卑斯山峰（勃鲁盖尔在意大利旅行时见到过）。
              整个画面笼罩在一种静谧、清冷、略带忧郁的冬日氛围中——
              你几乎可以感受到冰冷的空气和脚下嘎吱作响的积雪。
            </div>
          </div>
        </div>

        <div className="lesson-tip-box">
          <span className="tip-label">南北方的不同道路</span>
          <p>
            意大利文艺复兴和北方文艺复兴代表了两种不同的视觉真实观。意大利人从<b>结构</b>
            出发——先建立空间的数学框架（透视），再在其中安排人体的解剖结构。
            北方人从<b>表面</b>出发——先精确描绘每个物体的质感和光泽，再让这些细节
            逐渐积累成整体的空间感。两者最终都追求"真实"，但出发点截然不同。
            这两条路径在16世纪逐渐融合：丢勒将意大利的透视理论带回了北方，
            而威尼斯画家则从北方学习了油画技法。
          </p>
        </div>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>意大利文艺复兴</th>
                <th>北方文艺复兴</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>核心方法</td>
                <td>线性透视、解剖学</td>
                <td>极致写实、质感描绘</td>
              </tr>
              <tr>
                <td>主要媒介</td>
                <td>壁画（湿壁画）、蛋彩</td>
                <td>油画（木板）、版画</td>
              </tr>
              <tr>
                <td>人物处理</td>
                <td>理想化、英雄化</td>
                <td>个体化、日常化</td>
              </tr>
              <tr>
                <td>空间感</td>
                <td>数学化的建筑空间</td>
                <td>经验性的大气空间</td>
              </tr>
              <tr>
                <td>题材偏好</td>
                <td>宗教、古典神话、人体</td>
                <td>宗教、肖像、风俗、风景</td>
              </tr>
              <tr>
                <td>象征手法</td>
                <td>古典寓言、姿态语言</td>
                <td>"伪装的象征"——日常物品承载含义</td>
              </tr>
              <tr>
                <td>代表人物</td>
                <td>达·芬奇、米开朗基罗、拉斐尔</td>
                <td>凡·艾克、丢勒、博斯、勃鲁盖尔</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ================================================================
            SECTION 6: 文艺复兴的遗产
            ================================================================ */}
        <h2 className="lesson-section-title">六、从画面到画家</h2>

        <p className="lesson-paragraph">
          前面看过的作品，有些很适合拿来临一小段。遇到拱顶、转身的人物或一块发亮的织物，动笔的方法也要跟着变。
        </p>

        <h3 className="lesson-subsection-title">6.1 拱顶与地面</h3>

        <p className="lesson-paragraph">
          临马萨乔的建筑，先用<span className="term">线性透视<span className="term-en">Linear Perspective</span></span>找出视平线。格子顶向远处一排排收窄，最容易画错的是间隔。先定最近和最远的一排，再分中间几排。
        </p>

        <h3 className="lesson-subsection-title">6.2 转身的人物</h3>

        <p className="lesson-paragraph">
          临一段手臂，先摸摸自己的肘关节。屈伸时，外侧有一处始终摸得到的骨点，内侧却会折出皱褶。学一点<span className="term">解剖<span className="term-en">Anatomy</span></span>，下笔时就知道哪些地方该交代清楚。
        </p>

        <h3 className="lesson-subsection-title">6.3 油彩的薄与厚</h3>

        <p className="lesson-paragraph">
          在<span className="term">油画<span className="term-en">Oil Painting</span></span>里，织物暗处的深红和折角处的一小笔亮色，可以用不同厚薄的颜料来画。把凡·艾克的衣褶和提香的衣褶放在一起看，哪一处能看见笔走过的痕迹？
        </p>

        <h3 className="lesson-subsection-title">6.4 谁留下了画家的名字</h3>

        <p className="lesson-paragraph">
          一幅祭坛画往往由作坊里好几个人合作完成。今天我们多半只记得一位画家的名字。签名、委托文书和后来写成的传记，各自留下了哪些人的工作？
        </p>

        <div className="lesson-info-box">
          <p>
            乔尔乔·瓦萨里（Giorgio Vasari）在 1550 年出版的《艺苑名人传》（Le Vite）中，把许多画家、雕塑家和建筑师的生平串在一起。他欣赏米开朗基罗，也常把前人写成一步步向这位后辈靠近。读这部书时，记得把传记中的记载与作者的品评分开。
          </p>
        </div>

        <h3 className="lesson-subsection-title">6.5 从文艺复兴到矫饰主义</h3>

        <p className="lesson-paragraph">
          十六世纪的意大利，有些画家把人物的颈项、手指和躯干拉得很长。看帕尔米贾尼诺的《长颈圣母》，试着顺着肩头向下比一比身长。到了下一章，我们还会在<span className="term">矫饰主义<span className="term-en">Mannerism</span></span>作品里看到这样的比例。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>合上书之前，回看一双脚。</b>找一尊立像，再找一幅多人壁画。即使把脸遮住，仍能分出谁站得稳，谁正要迈步吗？
          </p>
        </div>

      </div>
    </div>
  );
};

export default ClassicalRenaissanceLesson;
