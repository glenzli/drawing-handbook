import { ProcessPlate } from '../studies/atelier/ProcessPlate';
import React from 'react';
import { ArtworkImage } from './ArtworkImage';

/**
 * Chapter 11 — 中国画 (Chinese Painting)
 *
 * A signature chapter covering the philosophy, tools, techniques,
 * genres, and aesthetic ideals of traditional Chinese painting.
 * From the Four Treasures of the Study to the splashed-ink innovations
 * of Zhang Daqian, this chapter provides a comprehensive overview
 * of one of the world's oldest continuous painting traditions.
 */
export const ChinesePaintingLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">中国画</h1>
        <div className="lesson-title-en">Chinese Painting</div>

        <p className="lesson-paragraph">
          找一枝竹子，仔细看一组叶子从哪儿生出来，再看叶尖朝向哪里。把笔尖蘸饱墨，落笔稍按，行笔渐提，送出叶尖。画过一回再看竹子，往往会发现，方才那几片叶子画得太齐了。
        </p>

        <blockquote className="lesson-quote">
          <p>外师造化，中得心源。</p>
          <div className="lesson-quote-source">—— 张璪（唐代），画论核心命题</div>
        </blockquote>

        <p className="lesson-paragraph">
          张璪说的「造化」，眼前的一枝竹便是。叶子有正有侧，有的被遮住大半。哪几片值得落墨，哪几片可以略去，却要等你把它们放进画里才知道。
        </p>

        {/* ================================================================
            SECTION 1 — 中国画的哲学与美学
            ================================================================ */}
        <h2 className="lesson-section-title">一、中国画的哲学与美学</h2>

        <h3 className="lesson-subsection-title">1.1 天人合一与山水画</h3>
        <p className="lesson-paragraph">
          读山水画，先找画里的人。有时过了桥，顺着一条山径，才看见树下有个行人。人画得这样小，一方面显出山的高大，一方面也给看画的人指了一条入山的路。
        </p>
        <p className="lesson-paragraph">
          谈到<span className="term">天人合一<span className="term-en">Unity of Heaven and Humanity</span></span>，可以回想这条山径。沿途的人怎样渡水，住在哪里？一座小桥、几间屋舍，就能把山水和人的日常起居连在一起。
        </p>

        <h3 className="lesson-subsection-title">1.2 写意与写实：似与不似之间</h3>
        <p className="lesson-paragraph">
          <span className="term">写意<span className="term-en">Xieyi / Freehand Expression</span></span>常用很少的笔墨交代物象。笔数越少，越要看准。画一尾虾，虾身弓到几分、长须如何探出去，都得从观察中来。
        </p>

        <blockquote className="lesson-quote">
          <p>作画妙在似与不似之间，太似为媚俗，不似为欺世。</p>
          <div className="lesson-quote-source">—— 齐白石</div>
        </blockquote>

        <p className="lesson-paragraph">
          看齐白石的虾，试着分辨，哪几笔让你认出那是虾，哪几笔又让你看出它在水里游动？再遮住长须，看看少了什么。
        </p>

        <h3 className="lesson-subsection-title">1.3 怎样看「气韵生动」</h3>
        <p className="lesson-paragraph">
          南齐谢赫在《古画品录》中提出
          <span className="term">六法<span className="term-en">Six Principles of Painting</span></span>，
          其中第一法便是<span className="term">气韵生动<span className="term-en">Spirit Resonance and Vitality</span></span>。
          "气韵"是指画面所传达的<b>生命力与精神共鸣</b>，"生动"则指这种气韵是流动的、活的，而非僵死的。
          一幅画可以笔法精到、墨色丰富、构图完美，但如果缺乏"气韵生动"，在中国画的评价体系中就只能算是"匠品"而非"神品"。
        </p>

        <div className="lesson-info-box">
          <p><b>谢赫六法（约公元500年）</b></p>
          <ol className="lesson-list">
            <li><b>气韵生动</b> — 画面有生命力、有精神共鸣（最高目标）</li>
            <li><b>骨法用笔</b> — 笔法有骨力、有结构感</li>
            <li><b>应物象形</b> — 根据对象描绘形态</li>
            <li><b>随类赋彩</b> — 按照类别施加色彩</li>
            <li><b>经营位置</b> — 布局构图</li>
            <li><b>传移模写</b> — 临摹学习前人作品</li>
          </ol>
          <p>
            把谢赫的六法放在一幅画上试试。画飞鸟，翼尖折向哪里关乎「应物象形」，那一笔的轻重疾徐关乎「骨法用笔」。合起来看，一只鸟能不能飞得起来，就说到「气韵生动」了。
          </p>
        </div>

        <h3 className="lesson-subsection-title">1.4 以形写神与意境</h3>
        <p className="lesson-paragraph">
          <span className="term">以形写神<span className="term-en">Using Form to Convey Spirit</span></span>
          是东晋画家顾恺之提出的核心理论。他认为人物画的关键不在于外形的精确，
          而在于通过外形传达内在的<b>神韵</b>——人物的性格、气质与精神状态。
          顾恺之画人物数年不点眼睛，认为"传神写照，正在阿堵（眼睛）之中"。
          这一观点深刻影响了后世所有画科：山水要有山水之"神"，花鸟要有花鸟之"神"。
        </p>
        <p className="lesson-paragraph">
          <span className="term">意境<span className="term-en">Poetic Mood</span></span>很难从一笔一物里单独指出来。同是一条小船，靠着村口的埠头，或横在空阔的江心，画里的情味就不同。
        </p>

        <div className="lesson-tip-box">
          <span className="tip-label">理解要点</span>
          <p>
            把纸折成两个小框，各画一叶舟，大小不变。一张添几间屋、一排柳树，另一张只在远处点两笔淡山。拿远了看，两条船给你的感觉有什么差别？
          </p>
        </div>

        {/* ================================================================
            SECTION 2 — 文房四宝
            ================================================================ */}
        <h2 className="lesson-section-title">二、文房四宝 (The Four Treasures of the Study)</h2>

        <p className="lesson-paragraph">
          <span className="term">文房四宝<span className="term-en">The Four Treasures of the Study</span></span>
          ——笔、墨、纸、砚——不仅是中国画的基本工具，更是中国文化中极具象征意义的器物。
          文人对文房四宝的讲究，本身就是一种美学实践。每一件工具都有其独特的材质特性，
          深刻影响着最终画面的效果。
        </p>

        <h3 className="lesson-subsection-title">2.1 笔（Brush）</h3>
        <p className="lesson-paragraph">
          中国画的毛笔以竹为杆、兽毛为锋，品种繁多。根据笔毫的<b>硬度</b>，
          主要分为三大类：
        </p>
        <ul className="lesson-list">
          <li>
            <b><span className="term">狼毫<span className="term-en">Wolf-hair Brush</span></span></b>
            ——实际取材于黄鼠狼尾毛，毫质<b>挺健</b>、弹性强。适合画刚劲有力的线条，
            如山石轮廓、树枝、工笔花鸟的细线。狼毫蓄墨量较少，适合短促有力的笔触。
          </li>
          <li>
            <b><span className="term">羊毫<span className="term-en">Goat-hair Brush</span></span></b>
            ——取材于山羊毛，毫质<b>柔软</b>、蓄墨量大。适合写意画中大面积的渲染与泼墨，
            以及书法中含蓄浑厚的线条。羊毫难以驾驭，初学者常觉"软绵绵"不听话，
            但高手用来可以柔中带刚，变化无穷。
          </li>
          <li>
            <b><span className="term">兼毫<span className="term-en">Mixed-hair Brush</span></span></b>
            ——以狼毫为芯、羊毫为被（或其他搭配），兼具硬毫的弹性与软毫的蓄墨量。
            是最常用的画笔类型，初学者首选。典型的兼毫如"白云笔"。
          </li>
        </ul>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>笔型</th>
                <th>材质</th>
                <th>硬度</th>
                <th>蓄墨量</th>
                <th>最佳用途</th>
                <th>代表</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>狼毫</td>
                <td>黄鼠狼尾毛</td>
                <td>硬</td>
                <td>少</td>
                <td>勾线、工笔、山石轮廓</td>
                <td>衣纹笔、叶筋笔</td>
              </tr>
              <tr>
                <td>羊毫</td>
                <td>山羊毛</td>
                <td>软</td>
                <td>大</td>
                <td>写意渲染、泼墨、大面积晕染</td>
                <td>提斗、抓笔</td>
              </tr>
              <tr>
                <td>兼毫</td>
                <td>狼毫+羊毫</td>
                <td>中</td>
                <td>中</td>
                <td>通用、初学首选</td>
                <td>白云笔、七紫三羊</td>
              </tr>
              <tr>
                <td>紫毫</td>
                <td>兔毛（紫色）</td>
                <td>硬而脆</td>
                <td>少</td>
                <td>小楷、精细工笔</td>
                <td>紫毫小楷</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">2.2 墨（Ink）</h3>
        <p className="lesson-paragraph">
          中国画用墨分为<b>固体墨锭</b>（需研磨）和<b>瓶装墨汁</b>两种。
          传统上以墨锭研磨为正宗，因为研墨的过程本身就是一种<b>静心与准备</b>——
          "磨墨如病"，研磨要缓慢、均匀，急不得。
        </p>
        <ul className="lesson-list">
          <li>
            <b><span className="term">松烟墨<span className="term-en">Pine-soot Ink</span></span></b>
            ——以松木不完全燃烧产生的烟灰制成。色泽<b>乌黑偏冷</b>，但缺少光泽。
            适合画山水中沉稳的墨色层次，以及书法作品。徽州是松烟墨的传统产地。
          </li>
          <li>
            <b><span className="term">油烟墨<span className="term-en">Oil-soot Ink</span></span></b>
            ——以桐油或猪油不完全燃烧产生的烟灰制成。色泽<b>黑亮有光泽</b>，墨色层次更丰富。
            适合画花鸟中需要表现光泽感的叶片、羽毛等。
          </li>
        </ul>
        <div className="lesson-tip-box">
          <span className="tip-label">研墨技巧</span>
          <p>
            研墨时砚面加清水不宜过多，墨锭垂直立于砚堂，以<b>顺时针方向匀速研磨</b>，
            力度均匀，不可太快（"急墨无光"）。好的墨研出来应该"细如油、光如漆"。
            磨好的墨用不完可以留在砚台上，隔日成为<b>宿墨</b>，别有一种苍茫的韵味。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.3 纸（Paper）</h3>
        <p className="lesson-paragraph">
          <span className="term">宣纸<span className="term-en">Xuan Paper</span></span>
          是中国画最重要的载体，产于安徽泾县（古属宣州，故名"宣纸"）。
          宣纸以青檀树皮和沙田稻草为主要原料，经过数十道工序制成，
          具有"韧而能润、光而不滑、洁白稠密、纹理纯净"的特点。
          根据加工程度，宣纸分为三种：
        </p>
        <ul className="lesson-list">
          <li>
            <b><span className="term">生宣<span className="term-en">Raw Xuan</span></span></b>
            ——未经加矾处理，<b>吸水性极强</b>，墨落纸上立即洇散。
            最适合<b>写意画</b>和草书，能产生淋漓酣畅的墨色效果。
            但也最难驾驭——下笔必须果断，没有修改的机会。
          </li>
          <li>
            <b><span className="term">熟宣<span className="term-en">Sized Xuan</span></span></b>
            ——经明矾水处理，<b>几乎不吸水</b>，墨线清晰锐利。
            最适合<b>工笔画</b>——需要反复渲染、层层叠加的精细画法。
            蝉翼笺、冰雪宣等都属于熟宣。
          </li>
          <li>
            <b><span className="term">半生熟<span className="term-en">Semi-sized Xuan</span></span></b>
            ——介于生宣与熟宣之间，适度洇散。兼具写意的自然和工笔的可控，
            是<b>小写意</b>和<b>兼工带写</b>风格的首选纸张。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">2.4 砚（Inkstone）</h3>
        <p className="lesson-paragraph">
          砚是研墨的工具，也是文房四宝中最经久耐用的一件——一方好砚可以传世数百年。
          中国名砚以"四大名砚"为代表：
        </p>
        <ul className="lesson-list">
          <li>
            <b><span className="term">端砚<span className="term-en">Duan Inkstone</span></span></b>
            ——产于广东肇庆（古称端州），以紫色端溪石制成。石质细腻温润，有"呵气成墨"之说，
            因石中含有独特的矿物成分，研磨时能产生极细的墨粒。自唐代以来居四大名砚之首。
          </li>
          <li>
            <b><span className="term">歙砚<span className="term-en">She Inkstone</span></span></b>
            ——产于安徽歙县与江西婺源一带，以龙尾石制成。石质坚润，纹理如罗纹、眉纹等，
            兼具实用性与观赏性。发墨细润，与端砚齐名。
          </li>
          <li><b>洮砚</b> — 产于甘肃洮河，石质绿色温润</li>
          <li><b>澄泥砚</b> — 以黄河泥沙烧制，不属于天然石材，质地均匀细密</li>
        </ul>

        <div className="lesson-info-box">
          <p><b>文房四宝的关系</b></p>
          <p>
            四宝之间有精妙的互动关系：<b>砚</b>决定墨的研磨品质，<b>墨</b>决定色调与层次，
            <b>纸</b>决定墨的扩散方式，<b>笔</b>决定墨在纸上的运动轨迹。
            四者配合得当，才能产生理想的画面效果。文人将挑选与使用文房四宝视为修养的一部分——
            "善书者不择笔"是谦辞，真正的高手对工具极为讲究。
          </p>
        </div>

        {/* ================================================================
            SECTION 3 — 墨法
            ================================================================ */}
        <h2 className="lesson-section-title">三、墨法 (Ink Methods)</h2>

        <p className="lesson-paragraph">
          墨是中国画的灵魂。西方绘画以色彩的冷暖、明暗来构建画面空间，
          而中国画则以<b>墨的浓淡干湿</b>来表现万物的形态与精神。
          古人云"墨分五色"，意思是仅用黑墨一种颜料，就能变化出不亚于五彩的丰富层次。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/ink_five_tones.png"
            alt="墨分五色"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">墨分五色：焦（Scorched）、浓（Dense）、重（Heavy）、淡（Light）、清（Clear）——以水调墨，变化无穷</div>
        </div>

        <h3 className="lesson-subsection-title">3.1 墨分五色</h3>
        <p className="lesson-paragraph">
          <span className="term">墨分五色<span className="term-en">Five Tones of Ink</span></span>
          是中国画墨法的基本框架。这五种墨色分别是：
        </p>
        <ol className="lesson-list">
          <li>
            <b>焦（Scorched）</b> — 最浓最干的墨，几乎是纯黑无水分。
            用于画面中最突出的部分，如近景山石的轮廓、苍老的树干。
            笔触粗涩，有苍劲枯老之感。
          </li>
          <li>
            <b>浓（Dense）</b> — 浓黑而仍有一定水分的墨。
            是勾线、画主体轮廓的标准墨色，清晰有力。
          </li>
          <li>
            <b>重（Heavy）</b> — 比浓墨稍淡，用于画面中重要的阴影部分和中景。
            介于浓与淡之间，起过渡衔接的作用。
          </li>
          <li>
            <b>淡（Light）</b> — 清淡的墨色，用于远景、天空、水面的渲染。
            给人以空灵、虚远之感。"淡墨难用"——看似简单，实则最考验对水墨比例的精准控制。
          </li>
          <li>
            <b>清（Clear）</b> — 几乎是清水中带一丝墨色，若有若无。
            用于最远处的远山、薄雾、水气。是"虚"的极致表现。
          </li>
        </ol>

        <div className="lesson-info-box">
          <p><b>核心原理</b></p>
          <p>
            墨分五色的本质是用<b>黑白灰的层次</b>替代色彩来构建画面的空间深度。
            焦浓在前（近），淡清在后（远），这与大气透视原理暗合——
            远处的景物因空气中的水汽与尘埃而变得模糊、发淡。
            中国画家在没有大气透视理论的情况下，凭直觉掌握了这一视觉规律。
          </p>
        </div>

        <h3 className="lesson-subsection-title">3.2 三大墨法</h3>

        <h4 className="lesson-h4">破墨法（Broken Ink Method）</h4>
        <p className="lesson-paragraph">
          <span className="term">破墨法<span className="term-en">Broken Ink Method</span></span>
          是在已有的墨色<b>未干之时</b>，以不同浓度的墨加入其中，使新旧墨色在纸面上<b>自然交融渗化</b>，
          产生丰富而不可预测的肌理效果。破墨法分为两种基本操作：
        </p>
        <ul className="lesson-list">
          <li><b>浓破淡</b> — 先画淡墨，趁湿以浓墨破入，浓墨在淡墨中扩散形成层次</li>
          <li><b>淡破浓</b> — 先画浓墨，趁湿以淡墨或清水破入，产生浓墨向外晕散的效果</li>
        </ul>
        <p className="lesson-paragraph">
          唐代王维被认为是破墨法的重要开创者。在他的水墨山水中，浓淡墨色自然交融，
          打破了此前以线条勾勒为主的绘画方式，开启了中国画"水墨为上"的新纪元。
        </p>

        <h4 className="lesson-h4">泼墨法（Splashed Ink Method）</h4>
        <p className="lesson-paragraph">
          <span className="term">泼墨法<span className="term-en">Splashed Ink Method</span></span>
          是将大量水墨直接<b>泼洒</b>在纸面上，利用墨与水的自然流淌来构建大面积的形态。
          画家在泼洒后的半干状态下，以笔适当收拾、点缀，使偶然效果转化为有意义的画面。
          泼墨法需要极大的胆魄和极强的控制力——"放得开"且"收得住"。
        </p>
        <p className="lesson-paragraph">
          传说唐代画家王洽作画时泼墨于绢上，"或挥或扫，或淡或浓，随其形状，为山为石，
          为云为水"，时人称其为"泼墨"。二十世纪的<b>张大千</b>将泼墨法发展到极致，
          创造了泼墨泼彩山水，以大面积的墨与色交融来表现云山雾海，开创了中国画的新境界。
        </p>

        <h4 className="lesson-h4">积墨法（Accumulated Ink Method）</h4>
        <p className="lesson-paragraph">
          <span className="term">积墨法<span className="term-en">Accumulated Ink Method</span></span>
          与破墨法相反——每一层墨色都要<b>等前一层完全干透</b>后再加下一层。
          层层叠加，可达十数层之多，最终产生<b>深邃浑厚</b>的墨色效果。
          积墨法的代表人物是北宋<b>范宽</b>和近现代的<b>黄宾虹</b>。
          黄宾虹晚年的山水画，以积墨法层层叠加，画面浑厚华滋、黑密而透气，
          将积墨法推向了历史的高峰。
        </p>

        <h3 className="lesson-subsection-title">3.3 宿墨的特殊韵味</h3>
        <p className="lesson-paragraph">
          <span className="term">宿墨<span className="term-en">Aged/Overnight Ink</span></span>
          是指研磨后放置过夜甚至更长时间的墨。宿墨因胶质分解，水墨分离，
          画出来会产生<b>墨色沉淀、颗粒感明显</b>的独特效果——
          笔痕边缘清晰而中心淡化，有一种苍茫、古拙的韵味。
          黄宾虹极善用宿墨，他曾说"画用宿墨，其胸次必先有寂静高洁之观，
          而后以幽淡天真出之。"宿墨的使用体现了中国画中"化腐朽为神奇"的审美智慧。
        </p>

        {/* ================================================================
            SECTION 4 — 笔法
            ================================================================ */}
        <h2 className="lesson-section-title">四、笔法 (Brush Methods)</h2>

        <p className="lesson-paragraph">
          如果说墨法决定画面的"色调与氛围"，那么笔法则决定画面的"骨骼与气格"。
          谢赫六法中的第二法"<b>骨法用笔</b>"，强调的正是笔法之于中国画的根本重要性。
          中国画的笔法体系，与<b>书法</b>一脉相承——所谓
          <span className="term">书画同源<span className="term-en">Calligraphy and Painting Share the Same Origin</span></span>。
        </p>

        <h3 className="lesson-subsection-title">4.1 基本锋法</h3>

        <h4 className="lesson-h4">中锋（Center Tip）</h4>
        <p className="lesson-paragraph">
          <span className="term">中锋<span className="term-en">Center Tip / Zhongfeng</span></span>
          是毛笔的笔尖始终在笔画的<b>中央行走</b>，产生的线条<b>圆润、均匀、有力</b>。
          中锋用笔如同"锥画沙"——想象用锥子在沙面上划线，尖端深入沙中，线条两侧自然隆起。
          中锋是中国画最基本也最重要的笔法，一切其他笔法都以中锋为基础。
          书法中的篆书几乎全部使用中锋。
        </p>

        <h4 className="lesson-h4">侧锋（Side Brush）</h4>
        <p className="lesson-paragraph">
          <span className="term">侧锋<span className="term-en">Side Brush / Cefeng</span></span>
          是笔杆倾斜，笔尖偏向笔画的一侧行走。产生的线条<b>一边光洁、一边毛糙</b>，
          宽窄变化丰富。侧锋适合表现山石的肌理、树叶的质感，以及大面积的皴擦。
          在写意花鸟画中，侧锋尤为常用——一笔下去，有浓有淡、有厚有薄，
          一片花瓣或一片叶子便可一笔完成。
        </p>

        <h4 className="lesson-h4">逆锋（Reversed Tip）</h4>
        <p className="lesson-paragraph">
          <span className="term">逆锋<span className="term-en">Reversed Tip / Nifeng</span></span>
          是将笔毫逆着运行方向推进——笔毫在前，笔杆在后。
          这样产生的线条<b>涩重、毛糙、有金石气</b>，如同"屋漏痕"——
          雨水沿墙壁缓慢流下的不规则痕迹。逆锋用笔需要与纸面较大的摩擦力，
          产生一种苍老古拙的质感，常用于画古松、老干。
        </p>

        <h4 className="lesson-h4">拖笔（Dragging Brush）</h4>
        <p className="lesson-paragraph">
          <span className="term">拖笔<span className="term-en">Dragging Brush / Tuobi</span></span>
          是将笔侧卧于纸面，以笔杆引领、笔毫拖行。产生的线条<b>松散、飘逸</b>，
          有草书般的自由与灵动。常用于画柳枝、水草、远山的轮廓线。
        </p>

        <h3 className="lesson-subsection-title">4.2 提按顿挫：用笔的四种动态</h3>
        <p className="lesson-paragraph">
          如果说中锋、侧锋、逆锋是笔法的"姿态"，那么
          <span className="term">提按顿挫<span className="term-en">Lift, Press, Pause, Twist</span></span>
          就是笔法的"呼吸"——它决定了一根线条内部的<b>粗细变化、力度起伏与节奏韵律</b>。
        </p>
        <ul className="lesson-list">
          <li>
            <b>提（Lift）</b> — 将笔提起、减轻压力，线条变<b>细</b>。
            如同音乐中的轻声。
          </li>
          <li>
            <b>按（Press）</b> — 将笔按下、增加压力，线条变<b>粗</b>。
            如同音乐中的重音。
          </li>
          <li>
            <b>顿（Pause）</b> — 在行笔中短暂停顿并微微加压，形成<b>墨点般的加重</b>。
            常用于线条的起笔和收笔处，产生"藏锋"的效果。
          </li>
          <li>
            <b>挫（Twist）</b> — 在行笔中突然改变方向、稍作扭转，
            形成<b>线条的转折</b>。表现为方角或圆角的变化，
            是线条产生骨力与节奏感的关键动作。
          </li>
        </ul>

        <div className="lesson-tip-box">
          <span className="tip-label">书画同源的练习建议</span>
          <p>
            学习中国画笔法最好的途径是<b>同步练习书法</b>。特别是临摹颜真卿的楷书（理解"提按"）、
            怀素的草书（理解"速度与节奏"）和金农的隶书（理解"逆锋与拙趣"）。
            书法中对用笔的训练远比绘画更为系统和严格，
            所谓"书法功底深的画家，画面的线条质量一定高"。
          </p>
        </div>

        <ProcessPlate kind="bamboo" />

        <h3 className="lesson-subsection-title">4.3 速度与压力的表现力</h3>
        <p className="lesson-paragraph">
          中国画用笔的<b>速度</b>和<b>压力</b>是极为重要的表达变量。
          快速行笔产生"飞白"——笔毫因速度过快来不及完全着墨，在纸上留下飞丝般的干枯痕迹，
          有速度感和苍劲感。缓慢行笔则产生沉稳厚重的效果，墨色均匀饱满。
          压力大则线条粗重有力，压力轻则线条纤细灵动。
          一幅好的中国画，线条的速度与压力变化如同音乐的旋律——有快有慢，有轻有重，有张有弛。
        </p>

        {/* ================================================================
            SECTION 5 — 皴法大全
            ================================================================ */}
        <h2 className="lesson-section-title">五、皴法大全 (Texture Stroke Methods)</h2>

        <p className="lesson-paragraph">
          <span className="term">皴法<span className="term-en">Cun Fa / Texture Strokes</span></span>
          是中国山水画中用来表现山石、土坡、树皮等表面<b>肌理与质感</b>的笔法系统。
          它是中国画最具原创性的技法发明之一——在没有西方明暗法（Chiaroscuro）的情况下，
          中国画家发展出一套以<b>线条组合</b>来暗示立体感和质感的独特方法。
          不同的皴法适合表现不同地质结构的山石，它们的发明者往往与特定的地理环境密切相关。
        </p>

        <blockquote className="lesson-quote">
          <p>山之轮廓先定，然后皴之。皴者，山之纹理也。</p>
          <div className="lesson-quote-source">—— 龚贤（清代），《龚贤画论》</div>
        </blockquote>

        <h3 className="lesson-subsection-title">5.1 披麻皴（Hemp-Fiber Strokes）</h3>
        <p className="lesson-paragraph">
          <span className="term">披麻皴<span className="term-en">Hemp-Fiber Strokes / Pima Cun</span></span>
          是最早、最基础的皴法之一，以长短参差的<b>弧形线条</b>层层排列，
          形似散开的麻纤维而得名。披麻皴最适合表现<b>江南土质丘陵</b>——
          坡面平缓、土层深厚、植被丰茂的山体。
        </p>
        <p className="lesson-paragraph">
          五代南唐画家<b>董源</b>是披麻皴的集大成者。他的《潇湘图》《龙宿郊民图》
          以绵密的长披麻皴表现江南水乡的平远景色，山体浑圆、草木葱茏，
          与北方山水画的雄奇险峻形成鲜明对比。董源的弟子<b>巨然</b>继承了这一皴法，
          进一步将长披麻皴发展为更加自由的风格。元代<b>黄公望</b>则将披麻皴推向了文人画的高峰，
          其《富春山居图》以干淡的长披麻皴表现富春江畔的山水，意境萧散，被誉为"画中兰亭"。
        </p>

        <h3 className="lesson-subsection-title">5.2 斧劈皴（Axe-Cut Strokes）</h3>
        <p className="lesson-paragraph">
          <span className="term">斧劈皴<span className="term-en">Axe-Cut Strokes / Fupi Cun</span></span>
          以侧锋猛烈下笔，如同斧头砍削岩石留下的痕迹——笔触<b>刚硬、方折、棱角分明</b>。
          斧劈皴最适合表现<b>北方花岗岩或石灰岩</b>质地的山体——坚硬、险峻、棱角锐利。
        </p>
        <p className="lesson-paragraph">
          斧劈皴又分为<b>大斧劈</b>和<b>小斧劈</b>：大斧劈笔触宽阔、气势雄浑，
          适合表现大面积的岩壁；小斧劈笔触细碎紧密，适合表现较小的石块和近景岩石细节。
          南宋<b>李唐</b>是斧劈皴的开创者，其《万壑松风图》以大斧劈皴表现嶙峋山石，
          气势磅礴。<b>马远</b>、<b>夏圭</b>继承并发展了这一皴法，
          形成了南宋院体山水"一角半边"的独特风格。
        </p>

        <h3 className="lesson-subsection-title">5.3 雨点皴与芝麻皴（Raindrop & Sesame Strokes）</h3>
        <p className="lesson-paragraph">
          <span className="term">雨点皴<span className="term-en">Raindrop Strokes / Yudian Cun</span></span>
          以密集的短笔触点满山体表面，如同雨点落在岩石上一般。
          这种皴法适合表现<b>粗糙、密实的石灰岩山体</b>。
          北宋<b>范宽</b>是雨点皴的代表人物，他的《溪山行旅图》以密如雨点的细短笔触
          堆叠出巨大山体的沉雄质感，近看是无数个小点和短线，远看则浑然一体，
          形成压迫性的山体巨制。
        </p>
        <p className="lesson-paragraph">
          <b>芝麻皴</b>（豆瓣皴）与雨点皴相似，但笔触更圆更小，
          如同芝麻或豆瓣铺撒在纸面上。常用于表现碎石坡面或远景山体的肌理。
        </p>

        <h3 className="lesson-subsection-title">5.4 折带皴（Folded-Ribbon Strokes）</h3>
        <p className="lesson-paragraph">
          <span className="term">折带皴<span className="term-en">Folded-Ribbon Strokes / Zhedai Cun</span></span>
          以笔横向运行后突然向下折转，形如折叠的绸带或书法中的横折笔画。
          这种皴法适合表现<b>层叠的页岩或水侵蚀的矮石</b>——
          水平层理明显、棱角方折的地质结构。
        </p>
        <p className="lesson-paragraph">
          元代"元四家"之一的<b>倪瓒</b>是折带皴的集大成者。
          他用极干、极淡的侧锋画出简洁的折带皴，表现太湖流域平远开阔的景色。
          倪瓒的画以<b>"简"</b>著称——往往只有近景几块石头、中景一片湖水、远景几抹远山，
          却意境无穷，被誉为"天真幽淡，逸笔草草"。
        </p>

        <h3 className="lesson-subsection-title">5.5 其他重要皴法</h3>

        <h4 className="lesson-h4">解索皴（Unraveled Rope Strokes）</h4>
        <p className="lesson-paragraph">
          <span className="term">解索皴<span className="term-en">Unraveled Rope Strokes</span></span>
          是披麻皴的变体，线条更加<b>弯曲、纠缠、蜿蜒</b>，
          如同一根绳索被拆解后散开的样子。元代<b>王蒙</b>是解索皴的代表，
          他的山水画以极密的解索皴覆盖整个山体，
          形成"牛毛"般的繁密质感，与倪瓒的简淡形成极大反差。
        </p>

        <h4 className="lesson-h4">荷叶皴（Lotus-Leaf Strokes）</h4>
        <p className="lesson-paragraph">
          <span className="term">荷叶皴<span className="term-en">Lotus-Leaf Strokes</span></span>
          线条从山顶向四周散开，如同荷叶的叶脉由中心向边缘辐射。
          适合表现<b>因水流侵蚀而形成的放射状沟壑</b>的山体。
          在实际创作中常与披麻皴结合使用。
        </p>

        <h4 className="lesson-h4">牛毛皴（Ox-Hair Strokes）</h4>
        <p className="lesson-paragraph">
          <span className="term">牛毛皴<span className="term-en">Ox-Hair Strokes</span></span>
          以极细密的短线层层交织，如同牛毛般繁密。
          实际上是解索皴和披麻皴的极端细密版本，
          多见于<b>王蒙</b>的晚期作品，画面浓密苍郁。
        </p>

        <h4 className="lesson-h4">云头皴（Cloud-Head Strokes）</h4>
        <p className="lesson-paragraph">
          <span className="term">云头皴<span className="term-en">Cloud-Head Strokes</span></span>
          以圆润的弧线层层叠加，使山石呈现<b>如云朵般卷曲隆起</b>的形态。
          北宋<b>郭熙</b>是云头皴的代表，他在《早春图》中以云头皴表现初春山体
          如云蒸霞蔚般的生机勃发之态——山石不是静止的，而是仿佛在呼吸、在涌动。
        </p>

        <h4 className="lesson-h4">米点皴（Mi Dots）</h4>
        <p className="lesson-paragraph">
          <span className="term">米点皴<span className="term-en">Mi Dots / Midian Cun</span></span>
          是北宋<b>米芾</b>及其子<b>米友仁</b>创造的独特皴法，
          完全<b>以横向的墨点代替线条</b>来表现山体，不勾轮廓，
          全以浓淡不一的湿墨横点层叠堆积，表现<b>烟雨迷蒙中的江南山水</b>。
          这是中国画史上最具革命性的皴法创新之一——
          它彻底摆脱了线条的束缚，以"点"作为唯一的造型元素。
          米氏云山对后世影响深远，被视为"文人写意画"的重要里程碑。
        </p>

        <h3 className="lesson-subsection-title">5.6 皴法总览</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>皴法名称</th>
                <th>创立/代表者</th>
                <th>朝代</th>
                <th>视觉特征</th>
                <th>适合表现</th>
                <th>代表作品</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>披麻皴</td>
                <td>董源、巨然</td>
                <td>五代</td>
                <td>长短弧线层层排列</td>
                <td>江南土质丘陵</td>
                <td>董源《潇湘图》</td>
              </tr>
              <tr>
                <td>大斧劈皴</td>
                <td>李唐</td>
                <td>南宋</td>
                <td>宽阔方折、刚硬有力</td>
                <td>花岗岩峭壁</td>
                <td>李唐《万壑松风图》</td>
              </tr>
              <tr>
                <td>小斧劈皴</td>
                <td>马远、夏圭</td>
                <td>南宋</td>
                <td>细碎紧密的方折笔触</td>
                <td>近景石块、岩石细部</td>
                <td>马远《踏歌图》</td>
              </tr>
              <tr>
                <td>雨点皴</td>
                <td>范宽</td>
                <td>北宋</td>
                <td>密集短促的点状笔触</td>
                <td>粗糙石灰岩山体</td>
                <td>范宽《溪山行旅图》</td>
              </tr>
              <tr>
                <td>折带皴</td>
                <td>倪瓒</td>
                <td>元代</td>
                <td>横向后折转下行</td>
                <td>页岩、矮石、水岸</td>
                <td>倪瓒《六君子图》</td>
              </tr>
              <tr>
                <td>解索皴</td>
                <td>王蒙</td>
                <td>元代</td>
                <td>蜿蜒纠缠的弯曲线</td>
                <td>繁密的深山老林</td>
                <td>王蒙《青卞隐居图》</td>
              </tr>
              <tr>
                <td>荷叶皴</td>
                <td>赵伯驹等</td>
                <td>宋代</td>
                <td>从山顶向四周辐射</td>
                <td>水蚀山沟</td>
                <td>常与他法混用</td>
              </tr>
              <tr>
                <td>牛毛皴</td>
                <td>王蒙</td>
                <td>元代</td>
                <td>极细密的短线交织</td>
                <td>苍郁繁密的山体</td>
                <td>王蒙《葛稚川移居图》</td>
              </tr>
              <tr>
                <td>云头皴</td>
                <td>郭熙</td>
                <td>北宋</td>
                <td>圆润弧线层叠卷曲</td>
                <td>云气涌动的山体</td>
                <td>郭熙《早春图》</td>
              </tr>
              <tr>
                <td>米点皴</td>
                <td>米芾、米友仁</td>
                <td>北宋</td>
                <td>横向湿墨点层叠</td>
                <td>烟雨迷蒙的江南山水</td>
                <td>米友仁《潇湘奇观图》</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-tip-box">
          <span className="tip-label">学习建议</span>
          <p>
            初学者应先从<b>披麻皴</b>入手——它是最基础、最易理解的皴法。
            然后学习<b>斧劈皴</b>，理解"线性"与"面性"皴法的区别。
            掌握这两种皴法后，其他皴法都可以视为它们的变体或组合。
            学习皴法时务必结合<b>临摹原作</b>——光看文字描述是远远不够的，
            必须通过笔下的实际练习来理解每一种皴法的运笔方式和节奏感。
          </p>
        </div>

        {/* ================================================================
            SECTION 6 — 工笔与写意
            ================================================================ */}
        <h2 className="lesson-section-title">六、工笔与写意 (Gongbi vs Xieyi)</h2>

        <p className="lesson-paragraph">
          中国画在技法风格上最基本的分野是
          <span className="term">工笔<span className="term-en">Gongbi / Meticulous Style</span></span>与
          <span className="term">写意<span className="term-en">Xieyi / Freehand Expressive Style</span></span>。
          这两种风格代表了中国画内在的两极——一极追求精致与细腻，一极追求奔放与意趣。
        </p>

        <h3 className="lesson-subsection-title">6.1 工笔：精微入神</h3>
        <p className="lesson-paragraph">
          工笔画以<b>精细的线条勾勒</b>和<b>层层渲染</b>为基本手法。
          其创作流程通常包括：
        </p>
        <ol className="lesson-list">
          <li><b>白描勾线</b> — 以淡墨或浓墨在熟宣上勾出精确的轮廓线描</li>
          <li><b>分染</b> — 以淡色分层渲染，逐步建立明暗关系（一支色笔，一支清水笔）</li>
          <li><b>统染</b> — 大面积统一色调，使局部分染融入整体</li>
          <li><b>罩染</b> — 以透明色薄薄覆盖，调整整体色调</li>
          <li><b>提染</b> — 在关键部位提亮或加深，增强立体感</li>
          <li><b>复勾</b> — 以深色重新勾勒关键轮廓，使线条清晰</li>
        </ol>
        <p className="lesson-paragraph">
          工笔画的极致是<b>宋代院体花鸟画</b>——宋徽宗赵佶的《芙蓉锦鸡图》、
          崔白的《双喜图》等作品，精微到每一根羽毛、每一片花瓣都真实可辨，
          但又不失诗意与格调，是工笔画的巅峰之作。
        </p>

        <h3 className="lesson-subsection-title">6.2 写意：逸笔草草</h3>
        <p className="lesson-paragraph">
          写意画追求的不是形象的精确，而是<b>笔墨本身的表现力</b>和<b>画家情感的直接表达</b>。
          写意画通常在生宣上完成，充分利用墨在生宣上的洇散效果，
          以少量的笔触捕捉对象的神韵。
        </p>
        <p className="lesson-paragraph">
          写意画又分为<b>小写意</b>和<b>大写意</b>：
        </p>
        <ul className="lesson-list">
          <li>
            <b><span className="term">小写意<span className="term-en">Small Freehand</span></span></b>
            ——在写意的自由与工笔的严谨之间取得平衡。形象仍然清晰可辨，
            但笔触比工笔自由得多。代表人物如<b>任伯年</b>、<b>恽寿平</b>。
          </li>
          <li>
            <b><span className="term">大写意<span className="term-en">Large Freehand</span></span></b>
            ——以最少的笔触、最大的概括力来表现对象的精神。
            形象可能高度简化，但精神高度凝练。
            代表人物如<b>徐渭</b>、<b>八大山人</b>、<b>齐白石</b>。
            徐渭的《墨葡萄图》以狂放的笔墨画出一串葡萄，
            "笔底明珠无处卖，闲抛闲掷野藤中"——画的不是葡萄，是画家自己的满腹才华与怀才不遇。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">6.3 兼工带写</h3>
        <p className="lesson-paragraph">
          <span className="term">兼工带写<span className="term-en">Combining Gongbi and Xieyi</span></span>
          是将工笔与写意融合的风格——在一幅画中，主体以工笔精描，
          背景或辅助部分以写意笔法挥洒，使画面既有精致的细节又有灵动的气韵。
          现代花鸟画家多采用此法，例如以工笔画花朵、以写意画枝叶。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>特征</th>
                <th>工笔</th>
                <th>小写意</th>
                <th>大写意</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>用纸</td>
                <td>熟宣</td>
                <td>半生熟</td>
                <td>生宣</td>
              </tr>
              <tr>
                <td>用笔</td>
                <td>细线勾勒、层层渲染</td>
                <td>较自由的勾勒与点染</td>
                <td>大笔挥洒、寥寥数笔</td>
              </tr>
              <tr>
                <td>用墨</td>
                <td>层次分明、控制精确</td>
                <td>浓淡兼施</td>
                <td>泼墨、破墨为主</td>
              </tr>
              <tr>
                <td>形象</td>
                <td>精确、写实</td>
                <td>介于似与不似之间</td>
                <td>高度概括、意到笔不到</td>
              </tr>
              <tr>
                <td>创作时间</td>
                <td>数日至数月</td>
                <td>数小时至数日</td>
                <td>数分钟至数小时</td>
              </tr>
              <tr>
                <td>代表画家</td>
                <td>赵佶、仇英</td>
                <td>任伯年、恽寿平</td>
                <td>徐渭、八大山人、齐白石</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ================================================================
            SECTION 7 — 三大类别
            ================================================================ */}
        <h2 className="lesson-section-title">七、三大类别 (Three Major Categories)</h2>

        <h3 className="lesson-subsection-title">7.1 山水画</h3>
        <p className="lesson-paragraph">
          看一幅<span className="term">山水画<span className="term-en">Landscape Painting / Shanshui</span></span>，不妨先顺着水走。溪涧在哪里被石头挡住，又从哪里露出来？这些断续处，常是分出前后几层山的地方。
        </p>
        <p className="lesson-paragraph">
          再将目光从水边移到山上。北宋郭熙论山水，讲到<span className="term">三远<span className="term-en">Three Distances</span></span>。
        </p>
        <ul className="lesson-list">
          <li>
            <b>高远</b> — 自山下仰望山巅，产生<b>崇高感</b>。
            代表作如范宽《溪山行旅图》。
          </li>
          <li>
            <b>深远</b> — 自山前窥望山后，产生<b>深邃感</b>。
            层层山峦递进，引人深入。
          </li>
          <li>
            <b>平远</b> — 自近处眺望远方，产生<b>开阔感</b>。
            代表作如倪瓒的太湖山水。
          </li>
        </ul>
        <p className="lesson-paragraph">
          山水画的发展脉络清晰：唐代奠基（李思训青绿山水、王维水墨山水）→
          五代北宋达到第一个高峰（荆浩、关仝、范宽、郭熙——北派雄浑；董源、巨然——南派秀润）→
          南宋转向简约（马远、夏圭"马一角、夏半边"）→
          元代文人画兴起（黄公望、倪瓒、王蒙、吴镇"元四家"，意境胜过技巧）→
          明清各有传承与突破。
        </p>

        <h3 className="lesson-subsection-title">7.2 花鸟画：生意与象征</h3>
        <p className="lesson-paragraph">
          <span className="term">花鸟画<span className="term-en">Flower-and-Bird Painting</span></span>
          以花卉、鸟类、草虫、蔬果、水族等为题材，
          是中国画三大画科中与自然生命最亲近的一科。
        </p>
        <p className="lesson-paragraph">
          花鸟画里常有借物寄意的画法。下面列出几种常见的联想，具体到一幅作品，还要看题款、时令和画里搭配的其他物象。
        </p>
        <ul className="lesson-list">
          <li><b>梅兰竹菊</b> — "四君子"，象征高洁品格。梅之傲骨、兰之幽雅、竹之气节、菊之隐逸</li>
          <li><b>松竹梅</b> — "岁寒三友"，象征坚韧不屈</li>
          <li><b>牡丹</b> — 富贵繁荣</li>
          <li><b>荷花</b> — "出淤泥而不染"，象征高洁</li>
          <li><b>鹤</b> — 长寿与仙风道骨</li>
          <li><b>鸳鸯</b> — 爱情与忠贞</li>
        </ul>
        <p className="lesson-paragraph">
          在技法上，花鸟画既有极精致的工笔传统（如宋代院体花鸟），
          也有极奔放的写意传统（如徐渭、八大山人、吴昌硕、齐白石）。
          学习花鸟画通常从"四君子"入手——画竹练线条、画兰练用笔、画梅练构图、画菊练造型。
        </p>

        <h3 className="lesson-subsection-title">7.3 人物画：传神写照</h3>
        <p className="lesson-paragraph">
          <span className="term">人物画<span className="term-en">Figure Painting</span></span>
          是中国画中最早成熟的画科——早在魏晋时期，顾恺之就以其传神的人物画闻名于世。
          中国人物画的核心追求不是解剖学的精确，而是"<b>传神</b>"——
          通过外在的姿态、表情、衣纹来传达人物的内在精神。
        </p>
        <p className="lesson-paragraph">
          中国人物画的独特技法包括：<b>十八描</b>——总结了十八种不同的衣纹线描法，
          如高古游丝描（细而均匀，如顾恺之）、铁线描（刚劲挺拔）、
          兰叶描（粗细变化如兰叶，如吴道子"吴带当风"）、
          钉头鼠尾描（起笔重、收笔尖细）等。
          每一种线描法都有其独特的表现力和美感。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/studies/nymph.webp"
            alt="顾恺之《洛神赋图》局部"
          />
          <div className="artwork-caption">
            <div className="artwork-title">洛神赋图（宋摹本局部）</div>
            <div className="artwork-meta">传顾恺之原作 · 南宋摹本局部 · 绢本设色 · 辽宁省博物馆</div>
            <div className="artwork-description">
              顾恺之以"高古游丝描"画出洛神的飘逸身姿，线条细而均匀，
              如春蚕吐丝，表现出超凡脱俗的仙姿。
              人物的"神"完全通过线条的节奏和衣纹的飘动来传达。
            </div>
          </div>
        </div>

        {/* ================================================================
            SECTION 8 — 题款、钤印与诗书画印
            ================================================================ */}
        <h2 className="lesson-section-title">八、题款、钤印与诗书画印</h2>

        <p className="lesson-paragraph">
          中国画最独特的艺术特征之一，是<b>诗、书、画、印</b>四位一体的整合。
          在世界绘画史上，没有任何其他传统将文字、书法、绘画与篆刻如此紧密地融为一体。
          西方画家在画上签名，但不会在画面中题诗；中国画家则将题诗、书法视为画面构图的
          <b>有机组成部分</b>。
        </p>

        <h3 className="lesson-subsection-title">8.1 题款的艺术</h3>
        <p className="lesson-paragraph">
          <span className="term">题款<span className="term-en">Inscription</span></span>
          包括画面上的题诗、题记、署名、年款等。题款不仅是信息的附加，
          更是<b>构图的平衡元素</b>——一幅画左侧重而右侧空，
          一行竖排题款恰好可以填补空白，使画面重心恢复平衡。
        </p>
        <p className="lesson-paragraph">
          题款的<b>字体风格</b>也必须与画面协调：工笔花鸟常配以端正的楷书或秀丽的行书，
          写意山水则常配以奔放的行草。题款的内容可以是：
        </p>
        <ul className="lesson-list">
          <li>描写画面内容的诗句</li>
          <li>抒发画家创作感受</li>
          <li>画论或艺术观点</li>
          <li>赠予对象的说明（"为某某先生雅正"）</li>
          <li>创作时间与地点</li>
        </ul>

        <h3 className="lesson-subsection-title">8.2 钤印的讲究</h3>
        <p className="lesson-paragraph">
          <span className="term">钤印<span className="term-en">Seal Stamping</span></span>
          是在画面上加盖印章。印章的<b>朱红色</b>与水墨的黑白灰形成强烈的色彩对比，
          起到"画龙点睛"的作用。中国画常用的印章类型包括：
        </p>
        <ul className="lesson-list">
          <li>
            <b>姓名印</b> — 画家的姓名章，通常盖在题款之后。
            有朱文（阳刻，字为红色）和白文（阴刻，字为白色）之分，
            一般一朱一白搭配使用。
          </li>
          <li>
            <b>斋馆印</b> — 画家书房或画室名号的印章，
            如"齐白石"的"借山吟馆"、"张大千"的"大风堂"。
          </li>
          <li>
            <b>闲章</b> — 刻有格言、诗句或座右铭的印章。
            如"师造化"、"游于艺"等。常盖在画面的角落作为"引首章"或"压角章"。
          </li>
          <li>
            <b>鉴藏印</b> — 收藏者加盖的印章。历代收藏者在经手的作品上加盖自己的印章，
            使一幅画成为它自身流传历史的"记录簿"。
            如乾隆帝在无数名画上加盖密密麻麻的鉴藏印——这在西方是不可想象的。
          </li>
        </ul>

        <div className="lesson-info-box">
          <p><b>诗书画印：中国画独有的综合艺术</b></p>
          <p>
            一幅完整的中国画，是<b>绘画</b>（视觉造型）、<b>书法</b>（线条艺术）、
            <b>诗文</b>（文学意境）、<b>篆刻</b>（金石之美）四种艺术的有机统一。
            元代赵孟頫是将诗书画印完美融合的先驱，明清以后几乎所有文人画家都以此为标准。
            这种"综合艺术"的特征使中国画成为世界画坛上独一无二的存在——
            它不仅是"画"，更是一个完整的<b>文化文本</b>。
          </p>
        </div>

        {/* ================================================================
            SECTION 9 — 中国画大师赏析
            ================================================================ */}
        <h2 className="lesson-section-title">九、中国画大师赏析</h2>

        <h3 className="lesson-subsection-title">9.1 范宽：《溪山行旅图》</h3>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/studies/travelers.webp"
            alt="范宽《溪山行旅图》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">溪山行旅图</div>
            <div className="artwork-meta">范宽（北宋，约960-1030） · 绢本墨笔 · 206.3×103.3cm · 台北故宫博物院</div>
            <div className="artwork-description">
              北宋山水画的巅峰之作。巨大的山体占据画面上部三分之二，
              以雨点皴密密层层地堆叠出坚实沉厚的质感。
              山顶密林如冠，一道瀑布自山腰飞泻而下。
              画面下部的行旅队伍渺小如蚁，极言山之高大雄伟。
              整幅画传达出一种"高山仰止"的崇高感，
              是"高远"构图法的最佳范例。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          范宽的伟大在于他<b>"师法造化"</b>的彻底性。他早年学李成，后悟"与其师人，不若师诸造化"，
          遂隐居终南山、太华山中，终日观察真山真水，最终形成了自己雄浑壮阔的画风。
          他的画面构图顶天立地，山石笔触密如雨点，创造出一种几乎是物理性的"压迫感"——
          让观者感受到山的真实重量和体积。
        </p>

        <h3 className="lesson-subsection-title">9.2 黄公望：《富春山居图》</h3>

        <div className="artwork-example">
          <a className="scroll-link" href="#chinese-art-history/fuchun">在第十六章展开《富春山居图》 →</a>
          <div className="artwork-caption">
            <div className="artwork-title">富春山居图（无用师卷）</div>
            <div className="artwork-meta">黄公望（元代，1269-1354） · 纸本墨笔 · 33×636.9cm · 台北故宫博物院</div>
            <div className="artwork-description">
              元代文人画的最高杰作。黄公望以三四年时间随身携带、随感随画，
              以干淡的长披麻皴表现富春江两岸的山水。
              画面时而密林丘壑、时而开阔水面，如同一曲舒缓的山水交响曲。
              此画被誉为"画中兰亭"，对后世影响深远。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          《富春山居图》代表了文人画的最高理想——<b>不求形似，但求意趣</b>。
          黄公望79岁开始创作此画，历时三四年，随兴之所至而画，随画而止。
          画面以干笔淡墨为主，用笔松秀、墨色清淡，
          没有范宽那种压倒性的雄浑，取而代之的是一种<b>"萧散简远"</b>的意境。
          这幅画在清代被火烧为两段，前半段《剩山图》藏于浙江省博物馆，
          后半段《无用师卷》藏于台北故宫博物院，2011年两段首次在台北合璧展出。
        </p>

        <h3 className="lesson-subsection-title">9.3 八大山人：孤愤与禅意</h3>

        <div className="artwork-example">
          <span className="art-text-only">作品笔记</span>
          <div className="artwork-caption">
            <div className="artwork-title">荷花水鸟图</div>
            <div className="artwork-meta">八大山人（清初，1626-1705） · 纸本水墨 · 上海博物馆等多处有藏</div>
            <div className="artwork-description">
              八大山人笔下的鱼鸟常以白眼向天，一副桀骜不驯的姿态。
              寥寥数笔，形象高度简化，但神态毕现。
              荷花以大写意笔法画出，墨色酣畅淋漓。
              整幅画以极少的笔墨传达了极丰富的精神内涵。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          <b>八大山人</b>（朱耷）是明朝宗室后裔，明亡后出家为僧。他画鸟，有时只把瞳仁点在眼圈的一角，留下很大一块白。用纸遮住那一点墨，再移开，鸟的神态就变了。
        </p>
        <p className="lesson-paragraph">
          在技法上，八大山人是<b>大写意</b>的极致。他的用笔极为简练——
          一条鱼可能只有五六笔，一只鸟可能只有七八笔，
          但每一笔都精确到位、无可增减。他的画面大量留白，
          但那些"空"不是真的空，而是充满了无言的<b>意味</b>。
          八大山人对后世影响巨大，齐白石曾写诗"青藤雪个远凡胎，老缶衰年别有才。
          我欲九原为走狗，三家门下转轮来"，表达对徐渭、八大山人、吴昌硕三位前辈的深切敬仰。
        </p>

        <h3 className="lesson-subsection-title">9.4 齐白石：雅俗共赏的大师</h3>
        <p className="lesson-paragraph">
          <b>齐白石</b>（1864–1957）出身湖南农家，做过木匠。他画虾蟹，也画白菜、丝瓜、蚱蜢。看他笔下的草虫，留意触须和足节用笔有多细，再和旁边一笔铺开的叶子比一比。
        </p>
        <p className="lesson-paragraph">
          齐白石画<b>虾</b>，
          以淡墨画出透明的躯体，以浓墨点出眼睛和钳足，
          寥寥数笔便将虾在水中弹跳游动的灵动感表现得淋漓尽致。
          他曾说画虾"经过了十年的观察和十年的练习"，可见其用功之深。
          1953年，齐白石被世界和平理事会授予"国际和平奖"，
          是中国画家在国际舞台上获得最高荣誉的代表。
        </p>

        <h3 className="lesson-subsection-title">9.5 张大千：从传统到创新</h3>
        <p className="lesson-paragraph">
          <b>张大千</b>（1899-1983）被徐悲鸿誉为"五百年来一大千"。
          他的艺术生涯跨越了<b>传统临摹</b>与<b>现代创新</b>两个截然不同的阶段。
          前半生，张大千遍临历代名作，仿谁像谁，甚至能以假乱真——
          他的仿石涛作品曾骗过多位鉴定大师。
        </p>
        <p className="lesson-paragraph">
          1950年代后，因眼疾导致视力下降，张大千反而开创了
          <span className="term">泼墨泼彩<span className="term-en">Splashed Ink and Color</span></span>
          的崭新画法——将大量的浓墨和石青、石绿等矿物颜料泼洒在画面上，
          利用色墨的自然流淌形成云山雾海的意象，然后以细笔适当勾画点景。
          这种画法将中国画的写意精神与西方抽象表现主义的视觉冲击力相结合，
          创造了中国画在二十世纪最具震撼力的新形式。
        </p>

        <div className="artwork-example">
          <span className="art-text-only">作品笔记</span>
          <div className="artwork-caption">
            <div className="artwork-title">庐山图</div>
            <div className="artwork-meta">张大千（1983） · 绢本泼墨泼彩 · 178.5×994.6cm · 台北故宫博物院</div>
            <div className="artwork-description">
              张大千临终前的巨制。以泼墨泼彩法表现庐山云雾缭绕的壮观景象，
              墨与色交融、流淌、叠加，产生出前所未有的视觉效果。
              这幅近十米长的巨作，是张大千一生艺术追求的最终总结。
            </div>
          </div>
        </div>

        {/* ================================================================
            SECTION 10 — 中西方绘画的根本差异
            ================================================================ */}
        <h2 className="lesson-section-title">十、对读《富春山居图》与《最后的晚餐》</h2>

        <p className="lesson-paragraph">把一卷山水和一幅壁画放在一起，先问一个很实在的问题。人站在哪里看这幅画？</p>

        <h3 className="lesson-subsection-title">10.1 手里的卷，墙上的画</h3>
        <p className="lesson-paragraph">
          打开<a href="#chinese-art-history/fuchun">《富春山居图》</a>，只展一段。等到这段山坡快收尽了，再往前展一截。刚才还靠边的树丛，这时移到了眼前。
        </p>
        <p className="lesson-paragraph">
          再看<a href="#perspective/supper">《最后的晚餐》</a>。长桌横在前面，两侧墙壁向里退。站在正面，能一眼看清整间屋子和桌旁的人。
        </p>

        <h3 className="lesson-subsection-title">10.2 视点落在哪里</h3>
        <p className="lesson-paragraph">
          沿天花板和两侧墙面向深处延长几条边线，看它们靠近谁。<span className="term">线性透视<span className="term-en">Linear Perspective</span></span>在这里既交代房间的进深，也把目光引到桌子中央。
        </p>
        <p className="lesson-paragraph">
          换回长卷，顺着近岸走一段，又能越过水面看见对岸。说手卷有<span className="term">游移的视点<span className="term-en">Shifting Viewpoint</span></span>，可以具体指出，展到哪里，你从平望江面变成了俯看山脚。
        </p>

        <h3 className="lesson-subsection-title">10.3 远近的层次</h3>
        <p className="lesson-paragraph">
          看壁画尽头的窗。窗外的山颜色浅，轮廓也比桌边的人物软。把窗遮住，屋子还在，目光却很难再走得那么远了。
        </p>
        <p className="lesson-paragraph">
          在长卷中找一处近树和远山相接的地方。比比两处用墨的浓淡，再看近树的枝叶有多密，远山的笔痕又隔得多开。两者一起交代了距离。
        </p>

        <h3 className="lesson-subsection-title">10.4 两岸之间的白</h3>
        <p className="lesson-paragraph">
          沿着江岸看，白处有时宽，有时收窄。两岸都没有画满，水面的走向却很清楚。<span className="term">留白<span className="term-en">Reserved Space</span></span>的形状，是岸边那些落了墨的地方定下来的。
        </p>

        <blockquote className="lesson-quote">
          <p>计白当黑。</p>
          <div className="lesson-quote-source">—— 清代书法理论（邓石如等）</div>
        </blockquote>

        <p className="lesson-paragraph">
          临一小段江面，先勾两岸之间那块白的外形。若江面显得局促，试着挪开一处伸进水里的坡脚，往往比在水上添几条波纹管用。
        </p>

        <h3 className="lesson-subsection-title">10.5 画两张小稿</h3>
        <p className="lesson-paragraph">
          各用半张明信片大小的纸。一张只画长桌、后窗和墙角的斜线。另一张只取长卷中的一段，涂出山的深浅，水面空着。
        </p>
        <p className="lesson-paragraph">
          把原图盖住，让旁人指指哪一处最远，再请他沿着画里的路走一走。若他在某处停住了，回到原作，看看你漏了哪一处衔接。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>看哪里</th>
                <th>《富春山居图》</th>
                <th>《最后的晚餐》</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>从近处入画</td>
                <td>看脚下的坡岸怎样转入江湾。</td>
                <td>看长桌两头离画边有多远。</td>
              </tr>
              <tr>
                <td>找远处</td>
                <td>隔江的山用了多淡的墨？</td>
                <td>穿过后窗，还能望见什么？</td>
              </tr>
              <tr>
                <td>检查小稿</td>
                <td>两岸的空隙能让水路通到远处吗？</td>
                <td>屋顶的线和墙上的线收向同一处吗？</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-warning-box">
          <p><b>比较时，先说画名</b></p>
          <p>
            「这幅壁画的边线向中间收拢」，可以指给别人看。若把这句话推广到所有欧洲绘画，换一幅画就未必合用。谈手卷也一样。
          </p>
        </div>

        {/* ================================================================
            结语
            ================================================================ */}
        <h2 className="lesson-section-title">回到一枝竹</h2>

        <p className="lesson-paragraph">
          再看开头那枝竹。这一次先别落笔，记住一组叶子的俯仰，移开目光，凭记忆画下来。少画了哪一片，添了哪一片？
        </p>

        <blockquote className="lesson-quote">
          <p>读万卷书，行万里路，胸中脱去尘浊，自然丘壑内营。</p>
          <div className="lesson-quote-source">—— 董其昌（明代），《画禅室随笔》</div>
        </blockquote>

        <p className="lesson-paragraph">
          对照<a href="#chinese-painting/study">墨竹的运笔示范</a>，挑一组叶重画。若叶尖发钝，试着在行笔中把笔锋提起来。若三片叶挤成一团，先看看叶与叶之间留下的白。
        </p>

      </div>
    </div>
  );
};
