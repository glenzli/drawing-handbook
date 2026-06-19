import React from 'react';
import { ArtworkImage } from './ArtworkImage';

/**
 * Chapter 1 — 线条与形状 (Line & Shape)
 *
 * The foundational chapter of the drawing education system.
 * Covers line as mark-making, expressive qualities, line types,
 * geometric & organic shape, positive/negative space, master analysis,
 * and line across different painting mediums.
 */
export const LineAndShapeLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        {/* ===== Title ===== */}
        <h1 className="lesson-title">线条与形状</h1>
        <div className="lesson-title-en">Line &amp; Shape — The Foundation of All Visual Art</div>

        {/* ================================================================
            SECTION 1 — 线条的本质 The Nature of Line
            ================================================================ */}
        <h2 className="lesson-section-title">一、线条的本质</h2>

        <p className="lesson-paragraph">
          当你拿起一支笔，在纸面上留下第一道痕迹——那就是一条<b>线</b>。
          <span className="term">线条<span className="term-en">Line</span></span>是视觉艺术中最原始、最本质的元素。
          从婴儿握笔涂鸦的那一刻起，人类便与线条建立了不可分割的联系。
          它是所有造型语言的起点，是画家与世界之间最直接的桥梁。
        </p>

        <p className="lesson-paragraph">
          在欧几里得几何学中，线被定义为"没有宽度的长度"——一个纯粹的数学抽象。
          然而在艺术中，线条远比这丰富得多。一条艺术家画出的线，携带着<b>力度</b>、<b>速度</b>、<b>情感</b>和<b>意图</b>。
          它既是工具，也是表达；既是描述，也是创造。正如保罗·克利所说：
        </p>

        <blockquote className="lesson-quote">
          <p>一条线是一个点去散步。</p>
          <div className="lesson-quote-source">—— 保罗·克利（Paul Klee），《教学笔记》</div>
        </blockquote>

        <p className="lesson-paragraph">
          克利的这句话揭示了线条最迷人的本质：它是<b>运动的痕迹</b>。
          每一条线都是时间和空间的记录——记录了画家的手从一个点移动到另一个点的过程。
          这意味着线条天生就包含<b>方向感</b>、<b>节奏感</b>和<b>时间性</b>。
        </p>

        <h3 className="lesson-subsection-title">线、边缘与轮廓的区别</h3>

        <p className="lesson-paragraph">
          初学者往往将"线"与"边缘"混为一谈，但在严谨的艺术理论中，三者有明确的区别：
        </p>

        <ul className="lesson-list">
          <li>
            <b><span className="term">线条<span className="term-en">Line</span></span></b>
            ——由工具在表面留下的实际痕迹。它可以独立存在，不必依附于任何物体。
            一条自由挥洒的墨线本身就是一个完整的艺术表达。
          </li>
          <li>
            <b><span className="term">边缘<span className="term-en">Edge</span></span></b>
            ——两个形状、色域或明度区域之间的交界。边缘不一定需要画出来——
            当一块深色形状紧贴一块浅色形状时，它们之间自然产生边缘。
            写实绘画中的"边缘控制"（Edge Control）是衡量技巧的重要标尺。
          </li>
          <li>
            <b><span className="term">轮廓<span className="term-en">Contour</span></span></b>
            ——描述物体外形的线。它是线条的一种特定用途：用来界定形状的边界。
            轮廓是对边缘的一种人为提取和强化。
          </li>
        </ul>

        <div className="lesson-info-box">
          <p>
            <b>关键概念：</b>现实世界中并不存在"线条"。
            你看到的桌子边缘、山的轮廓、人脸的侧面——这些都是<b>边缘</b>，
            而非真正的线。线条是艺术家发明的一种<b>抽象符号</b>，
            用来代替和简化我们看到的复杂视觉信息。
            理解这一点，是从初学者走向成熟画家的关键一步。
          </p>
        </div>

        <h3 className="lesson-subsection-title">从洞穴到当代：线条的历史演变</h3>

        <p className="lesson-paragraph">
          线条是人类最早的艺术语言。约<b>四万年前</b>，我们的祖先在法国拉斯科洞穴（Lascaux）
          和西班牙阿尔塔米拉洞穴（Altamira）的岩壁上，用炭条和赭石画下了第一批线条——
          那些奔跑的野牛、鹿和马的轮廓线，至今仍令人惊叹。
          这些线条简洁有力，用最少的笔触捕捉了动物的神态与动势。
        </p>

        <p className="lesson-paragraph">
          古埃及艺术中，线条被赋予了严格的程式化规则——正面律（Frontalism）要求人物面部呈侧面、
          肩膀呈正面，所有轮廓线都清晰分明、均匀统一。
          古希腊的红绘陶器（Red-figure pottery）则展示了线条刻画人体解剖结构的惊人能力。
        </p>

        <p className="lesson-paragraph">
          中国艺术从一开始就将线条提升到了至高的地位。东晋顾恺之的
          <span className="term">高古游丝描<span className="term-en">Archaic Gossamer Stroke</span></span>
          细若游丝却绵延不绝，唐代吴道子的<em>兰叶描</em>则粗细起伏如兰叶飘动。
          在中国传统绘画中，<b>线条本身就是艺术</b>，而非仅仅服务于造型。
        </p>

        <p className="lesson-paragraph">
          文艺复兴时期，达·芬奇用精密的轮廓线构建了完美的人体解剖，
          而他的<em>晕涂法</em>（Sfumato）又刻意模糊了轮廓线，创造出如梦似幻的朦胧感。
          到了19世纪，印象派几乎放弃了线条，转而用色彩和笔触来表现光影。
          然而在20世纪，马蒂斯用极度简化的线条证明了一条线的力量可以超越千笔万刷。
          当代艺术中，线条以各种面貌重新回到舞台中央——
          从赛·托姆布雷（Cy Twombly）的狂草式涂鸦到草间弥生（Yayoi Kusama）的无限网点。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F1%2F1e%2FLascaux_painting.jpg"
            alt="法国拉斯科洞穴壁画"
          />
          <div className="artwork-caption">
            <div className="artwork-title">拉斯科洞穴壁画（局部）</div>
            <div className="artwork-meta">约公元前 17,000 年 · 岩壁上的矿物颜料 · 法国多尔多涅省</div>
            <div className="artwork-description">
              人类最早的线条艺术之一。史前画家用简洁的轮廓线捕捉了动物的形态和动势，
              线条时粗时细，展现出惊人的观察力和表现力。注意线条如何随动物的身体结构变化——
              背部的弧线流畅有力，腿部的线条则快速果断。
            </div>
          </div>
        </div>

        {/* ================================================================
            SECTION 2 — 线条的表现力 Expressive Qualities of Line
            ================================================================ */}
        <h2 className="lesson-section-title">二、线条的表现力</h2>

        <p className="lesson-paragraph">
          线条不仅仅是描绘形状的工具——它本身就是一种<b>表达媒介</b>。
          同样一条线，因为粗细、快慢、方向和质感的不同，
          能传达出截然不同的情感和意义。理解线条的表现力，
          是控制画面情绪和氛围的关键技能。
        </p>

        <h3 className="lesson-subsection-title">粗细 (Weight)</h3>

        <p className="lesson-paragraph">
          <span className="term">线条粗细<span className="term-en">Line Weight</span></span>
          是线条最直接的表现变量。粗线给人<b>厚重、有力、近距离</b>的感觉；
          细线则传达<b>精致、轻盈、远距离</b>的氛围。
          在单幅画面中，通过粗细的变化可以创造出空间层次和视觉节奏。
        </p>

        <p className="lesson-paragraph">
          许多大师在一根线条中就包含了丰富的粗细变化——这就是
          <span className="term">压力变化<span className="term-en">Pressure Variation</span></span>。
          用毛笔或蘸水笔画出的线条，会随着手部压力的变化而产生自然的粗细起伏，
          赋予线条独特的生命力。日本书法中的"飞白"效果、中国画的"锥画沙"用笔，
          都是对压力变化的精妙运用。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 练习建议</div>
          <p>
            尝试用铅笔画同一条曲线，第一遍轻按、第二遍重压、第三遍在起止处加重中间减轻。
            感受不同压力带来的不同"表情"。这是训练手部控制力的基础练习。
          </p>
        </div>

        <h3 className="lesson-subsection-title">速度 (Speed)</h3>

        <p className="lesson-paragraph">
          画线的速度直接影响线条的性格。
          <b>快速</b>画出的线条充满能量和动感，边缘可能粗糙不齐，
          但正是这种"毛糙"赋予了它生命力——这就是
          <span className="term">动态线<span className="term-en">Gestural Line</span></span>的本质。
          <b>缓慢</b>、谨慎画出的线条则精确、可控，适合精密的轮廓描绘和工程制图。
        </p>

        <p className="lesson-paragraph">
          速写大师往往偏爱快速的线条。伦勃朗的速写寥寥数笔就能勾勒出一个人物的全部神态，
          那些看似潦草的线条实际上包含了极其敏锐的观察和高度提炼的信息。
          相比之下，安格尔的线条则是缓慢、精确、经过反复推敲的——
          每一根线都光洁优雅、无懈可击。
        </p>

        <h3 className="lesson-subsection-title">方向 (Direction)</h3>

        <p className="lesson-paragraph">
          线条的方向具有强烈的心理暗示效果，这源于人类对重力和空间的本能感受：
        </p>

        <ul className="lesson-list">
          <li>
            <b>水平线</b>——与地平线同向，唤起<b>平静、稳定、开阔</b>的感觉。
            大地、水面、地平线都是水平的。风景画中强调水平线条，会增强宁静和永恒的氛围。
          </li>
          <li>
            <b>垂直线</b>——与重力抗衡，暗示<b>力量、庄严、挺拔</b>。
            树木、建筑、站立的人体都是垂直的。哥特式教堂大量使用垂直线来营造崇高感。
          </li>
          <li>
            <b>斜线</b>——打破水平和垂直的平衡，产生<b>动感、不安、戏剧性</b>。
            巴洛克绘画中大量使用斜线构图来制造动态张力。
          </li>
          <li>
            <b>曲线</b>——模拟自然界的有机形态，传达<b>优雅、柔和、流动</b>。
            新艺术运动（Art Nouveau）几乎将曲线崇拜推向了极致。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">质感与性格 (Quality & Character)</h3>

        <p className="lesson-paragraph">
          除了物理属性外，线条还具有独特的<b>性格</b>——
          如同笔迹反映书写者的个性，画线的方式也深深烙印着画家的气质。
          <span className="term">光滑线条<span className="term-en">Smooth Line</span></span>
          给人精致、克制、理性的感觉；
          <span className="term">粗糙线条<span className="term-en">Rough Line</span></span>
          则充满原始力量和情感张力。
          <b>连续线条</b>暗示流畅和确定；<b>断续线条</b>则暗示犹豫、探索或光影的闪烁。
        </p>

        <p className="lesson-paragraph">
          我们还可以将线条分为<span className="term">机械线条<span className="term-en">Mechanical Line</span></span>
          和<span className="term">有机线条<span className="term-en">Organic Line</span></span>。
          机械线条用尺规画出，精确、均匀、冷峻——适合建筑制图和工业设计。
          有机线条则由手部自由挥洒，带着微妙的颤动和不规则——
          正是这些"不完美"让线条拥有了人性的温度。
        </p>

        <h3 className="lesson-subsection-title">线条表现力速查表</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>线条属性</th>
                <th>变量 A</th>
                <th>情感效果 A</th>
                <th>变量 B</th>
                <th>情感效果 B</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>粗细 (Weight)</b></td>
                <td>粗线</td>
                <td>力量、厚重、前景感</td>
                <td>细线</td>
                <td>精致、轻盈、远景感</td>
              </tr>
              <tr>
                <td><b>速度 (Speed)</b></td>
                <td>快速</td>
                <td>活力、动感、即兴</td>
                <td>缓慢</td>
                <td>精确、克制、沉稳</td>
              </tr>
              <tr>
                <td><b>方向 (Direction)</b></td>
                <td>水平/垂直</td>
                <td>稳定、静态、庄严</td>
                <td>斜线/曲线</td>
                <td>动感、不安、优雅</td>
              </tr>
              <tr>
                <td><b>连续性 (Continuity)</b></td>
                <td>连续线</td>
                <td>流畅、确定、整体</td>
                <td>断续线</td>
                <td>犹豫、闪烁、呼吸感</td>
              </tr>
              <tr>
                <td><b>质感 (Texture)</b></td>
                <td>光滑</td>
                <td>理性、精致、冷静</td>
                <td>粗糙</td>
                <td>原始、情感、温暖</td>
              </tr>
              <tr>
                <td><b>性格 (Character)</b></td>
                <td>机械</td>
                <td>精准、规范、秩序</td>
                <td>有机</td>
                <td>自然、生动、人性</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ================================================================
            SECTION 3 — 线条的类型 Types of Lines
            ================================================================ */}
        <h2 className="lesson-section-title">三、线条的类型</h2>

        <p className="lesson-paragraph">
          在实际绑画实践中，线条根据其功能和表现方式可以细分为多种类型。
          理解这些类型不仅有助于分析大师作品，更能帮助你在自己的画面中
          有意识地选择和运用不同的线条语言。
        </p>

        <h3 className="lesson-subsection-title">轮廓线 (Contour Lines)</h3>

        <p className="lesson-paragraph">
          <span className="term">轮廓线<span className="term-en">Contour Line</span></span>
          是最基础的线条类型——它描绘物体的外部边界，界定形状的范围。
          当我们说"画出一个苹果的形状"时，我们首先想到的就是轮廓线。
        </p>

        <p className="lesson-paragraph">
          轮廓线又可细分为两种：
        </p>

        <ul className="lesson-list">
          <li>
            <b><span className="term">外轮廓线<span className="term-en">Outer Contour</span></span></b>
            ——描绘物体最外侧的边界线，是物体与背景之间的分界。
            这是最直觉的线条类型，也是初学者最先掌握的。
          </li>
          <li>
            <b><span className="term">截面轮廓线<span className="term-en">Cross-Contour Line</span></span></b>
            ——沿物体表面横截方向的线条，揭示物体的<b>三维起伏和体积</b>。
            想象一根绳子缠绕在圆柱体上——那些绳子的走向就是截面轮廓线。
            它们不标记边缘，而是标记<b>表面的地形</b>。
          </li>
        </ul>

        <div className="lesson-info-box">
          <p>
            <b>盲画轮廓练习（Blind Contour Drawing）：</b>
            这是经典的绘画训练方法——眼睛注视对象，手在纸上画线，
            <b>全程不看画纸</b>。画出的线条往往扭曲变形，
            但这个练习的目的不是画出"像"的结果，
            而是训练你的眼和手之间的<b>协调性</b>，
            迫使你真正<b>观察</b>对象而非依赖记忆中的符号。
          </p>
        </div>

        <h3 className="lesson-subsection-title">结构线 (Structural Lines)</h3>

        <p className="lesson-paragraph">
          <span className="term">结构线<span className="term-en">Structural Line / Construction Line</span></span>
          是画家在构建画面时使用的辅助线——它们通常是轻淡的，
          在最终作品中可能会被擦除或覆盖。结构线的目的是确立物体的
          <b>比例</b>、<b>位置</b>和<b>空间关系</b>。
        </p>

        <p className="lesson-paragraph">
          在人体素描中，结构线包括确定头身比例的等分线、
          标记肩线和髋线的倾斜角度线、贯穿人体的
          <span className="term">动态轴线<span className="term-en">Line of Action</span></span>等。
          在静物写生中，结构线帮助你确定各物体之间的空间关系和相对大小。
          建筑绘画中的透视辅助线也属于结构线的范畴。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 实用技巧</div>
          <p>
            画结构线时使用<b>硬铅笔（H/2H）</b>轻轻画出，这样在后续步骤中容易擦除。
            不要省略结构线的步骤——即使是经验丰富的画家，
            也会在心中或纸上先建立结构框架。跳过结构直接画细节，
            是初学者最常犯的错误之一。
          </p>
        </div>

        <h3 className="lesson-subsection-title">动态线 (Gesture Lines)</h3>

        <p className="lesson-paragraph">
          <span className="term">动态线<span className="term-en">Gesture Line</span></span>
          也许是最难掌握却最富生命力的线条类型。
          它不追求准确的外形描绘，而是试图在极短时间内（通常30秒到2分钟）
          捕捉对象的<b>整体动势、能量流向和本质姿态</b>。
        </p>

        <p className="lesson-paragraph">
          动态线的关键词是<b>"流动"</b>和<b>"连贯"</b>。
          当一个芭蕾舞者做出一个姿势时，你不需要画出每一块肌肉——
          你需要画出那个贯穿全身的<b>能量弧线</b>。
          一根从头顶流畅扫到脚尖的曲线，比一百根精确的解剖轮廓线
          更能传达舞者的优雅和力量。
        </p>

        <p className="lesson-paragraph">
          动态速写是每一位画家日常训练的核心。
          许多艺术学院要求学生每天进行至少30分钟的动态速写——
          画活人模特、画街头行人、画运动中的动物。
          速度迫使你放弃细节，抓住本质。
        </p>

        <h3 className="lesson-subsection-title">排线 (Hatching & Cross-Hatching)</h3>

        <p className="lesson-paragraph">
          <span className="term">排线<span className="term-en">Hatching</span></span>
          是用平行线条组来构建<b>明暗调子</b>的技法。
          线条越密集，区域越暗；线条越稀疏，区域越亮。
          当两组不同方向的排线交叉叠加时，就形成了
          <span className="term">交叉排线<span className="term-en">Cross-Hatching</span></span>，
          能够创造出更深的暗部和更丰富的层次。
        </p>

        <p className="lesson-paragraph">
          排线的方向本身也承载着信息。高明的画家会让排线方向跟随物体的
          <b>表面走向</b>——沿着球体的弧面弯曲、沿着圆柱的纵向排列——
          这样排线不仅表现明暗，还同时揭示了物体的三维形体。
          丢勒（Dürer）和伦勃朗的版画是排线艺术的巅峰典范。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>排线类型</th>
                <th>英文名称</th>
                <th>特征描述</th>
                <th>适用场景</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>平行排线</b></td>
                <td>Hatching</td>
                <td>单方向平行线，通过疏密控制明度</td>
                <td>快速建立大面积调子</td>
              </tr>
              <tr>
                <td><b>交叉排线</b></td>
                <td>Cross-Hatching</td>
                <td>两组以上不同方向线条交叉</td>
                <td>表现深暗部和丰富层次</td>
              </tr>
              <tr>
                <td><b>随形排线</b></td>
                <td>Contour Hatching</td>
                <td>排线方向跟随物体表面弧度</td>
                <td>同时表现明暗和体积</td>
              </tr>
              <tr>
                <td><b>点彩排线</b></td>
                <td>Stippling</td>
                <td>用密集的点代替线构建调子</td>
                <td>极细腻的质感表现</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">暗示线 (Implied Lines)</h3>

        <p className="lesson-paragraph">
          <span className="term">暗示线<span className="term-en">Implied Line</span></span>
          是并未被实际画出、却能被观者"感知"到的线条。
          它们由视觉元素的排列、人物的目光方向、肢体的指向、
          或形状边缘的延伸所暗示。暗示线是构图中最精妙的工具之一。
        </p>

        <p className="lesson-paragraph">
          暗示线的常见形式包括：
        </p>

        <ul className="lesson-list">
          <li>
            <b>目光线</b>——人物注视的方向自然形成一条无形的线，
            引导观者的视线跟随。达·芬奇的《最后的晚餐》中，
            使徒们的目光和手势共同编织出一张复杂的暗示线网络，
            所有线索都指向中央的耶稣。
          </li>
          <li>
            <b>指向线</b>——手指、手臂、武器等的指向创造的方向感。
          </li>
          <li>
            <b>排列线</b>——多个物体排列形成的虚拟连线。
            三棵树排成一排，即使它们之间有空隙，
            你的大脑也会自动将它们"连接"成一条线。
          </li>
          <li>
            <b>延续线</b>——一条线被中断后，观者倾向于在心中将其延续。
            这是格式塔心理学中<b>连续性原则</b>（Law of Continuity）的体现。
          </li>
        </ul>

        <div className="lesson-info-box">
          <p>
            <b>暗示线在构图中的力量：</b>
            成熟的画家深知，有时候<b>不画出来</b>的线比画出来的线更有力量。
            暗示线激活了观者的想象力，让观者参与到画面的"完成"过程中，
            从而创造出更深层的互动和更持久的观看体验。
          </p>
        </div>

        {/* ================================================================
            SECTION 4 — 形状 Shape
            ================================================================ */}
        <h2 className="lesson-section-title">四、形状</h2>

        <p className="lesson-paragraph">
          如果说线条是绘画的"语言"，那么<span className="term">形状<span className="term-en">Shape</span></span>
          就是绘画的"词汇"。当线条封闭或颜色区域形成独立区域时，
          <b>形状</b>就诞生了。形状是二维的——它有长度和宽度，但没有深度。
          当形状获得了体积感（通过明暗和透视），它就变成了
          <span className="term">形体<span className="term-en">Form</span></span>——
          一个三维的概念。
        </p>

        <h3 className="lesson-subsection-title">几何形状 (Geometric Shapes)</h3>

        <p className="lesson-paragraph">
          <span className="term">几何形状<span className="term-en">Geometric Shape</span></span>
          是数学可定义的规则形状。艺术中最基本的三种几何形状是：
        </p>

        <ul className="lesson-list">
          <li>
            <b>圆形 (Circle)</b> —— 所有方向等距的形状。象征完整、和谐、无限。
            三维中对应<span className="term">球体<span className="term-en">Sphere</span></span>。
          </li>
          <li>
            <b>三角形 (Triangle)</b> —— 最稳定的几何结构。三个方向的力互相抗衡。
            文艺复兴绘画中大量使用三角形构图来营造庄严稳定的感觉。
            三维中对应<span className="term">锥体<span className="term-en">Cone</span></span>。
          </li>
          <li>
            <b>矩形/正方形 (Rectangle/Square)</b> —— 暗示秩序、理性、人造。
            建筑、家具、书本都以矩形为基础。
            三维中对应<span className="term">立方体<span className="term-en">Cube</span></span>
            和<span className="term">圆柱体<span className="term-en">Cylinder</span></span>。
          </li>
        </ul>

        <blockquote className="lesson-quote">
          <p>
            要用圆柱体、球体和锥体来处理自然。把一切都放到透视中去——
            让物体的每一面、每一个平面都朝向一个中心点。
          </p>
          <div className="lesson-quote-source">
            —— 保罗·塞尚（Paul Cézanne），致埃米尔·贝尔纳的信，1904年
          </div>
        </blockquote>

        <p className="lesson-paragraph">
          塞尚的这段话可能是艺术史上最具影响力的方法论宣言之一。
          他指出了一个深刻的真理：<b>无论多么复杂的物体，
          都可以被简化为几个基本的几何形体</b>。
          人的头部是一个椭球体，躯干是一个圆柱体加上一个倒锥体，
          一棵树的树冠是球体或椭球体，树干是圆柱体。
          这种"几何简化"的思维方式，直接影响了毕加索和布拉克的
          <span className="term">立体主义<span className="term-en">Cubism</span></span>运动。
        </p>

        <h3 className="lesson-subsection-title">有机形状 (Organic Shapes)</h3>

        <p className="lesson-paragraph">
          <span className="term">有机形状<span className="term-en">Organic / Biomorphic Shape</span></span>
          是不规则的、自由的、仿佛来自自然界的形状——
          叶片的轮廓、河流的弯曲、云朵的边缘、人体的曲线。
          有机形状通常由<b>曲线</b>构成，给人<b>自然、流动、生命力</b>的感觉。
        </p>

        <p className="lesson-paragraph">
          在艺术中，有机形状和几何形状往往<b>对比使用</b>。
          一幅画中如果充满几何形状，会感觉冷峻、理性、人工；
          而加入一些有机形状，就能注入温暖和生命感。
          反之，在一片有机形状中插入一个几何形状，
          会立刻吸引注意力并创造紧张感。
          超现实主义画家胡安·米罗（Joan Miró）和让·阿尔普（Jean Arp）
          是运用有机形状的大师。
        </p>

        <h3 className="lesson-subsection-title">形状语言 (Shape Language)</h3>

        <p className="lesson-paragraph">
          <span className="term">形状语言<span className="term-en">Shape Language</span></span>
          是现代角色设计和视觉开发中的核心概念。
          不同的基本形状天然携带不同的心理暗示：
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>基本形状</th>
                <th>心理联想</th>
                <th>常见运用</th>
                <th>角色设计举例</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>圆形 / 曲线</b></td>
                <td>友善、温暖、可爱、无害</td>
                <td>正面角色、儿童向设计</td>
                <td>龙猫、大白、维尼熊</td>
              </tr>
              <tr>
                <td><b>方形 / 矩形</b></td>
                <td>稳重、可靠、力量、固执</td>
                <td>英雄角色、可信赖的配角</td>
                <td>超人、绿巨人、拉尔夫</td>
              </tr>
              <tr>
                <td><b>三角形 / 尖角</b></td>
                <td>危险、攻击性、速度、邪恶</td>
                <td>反派角色、速度型角色</td>
                <td>沉睡魔咒、贾方、黑魔王</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="lesson-paragraph">
          迪士尼和皮克斯的角色设计师们深谙形状语言的力量。
          他们在设计阶段就用基本形状来定义角色的"第一印象"——
          在观者看到任何细节之前，仅凭轮廓剪影（silhouette）
          就能传达角色的性格基调。这就是为什么好的角色设计
          即使缩小到拇指大小的剪影，仍然能被一眼辨认。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 剪影测试</div>
          <p>
            检验你的角色设计是否成功，最简单的方法是<b>剪影测试</b>（Silhouette Test）：
            将角色填充为纯黑色，去除所有内部细节。
            如果仅凭这个黑色剪影就能辨认出角色的身份和性格，
            说明你的形状语言运用得当。
          </p>
        </div>

        <h3 className="lesson-subsection-title">将复杂物体简化为基本形状</h3>

        <p className="lesson-paragraph">
          学会将眼前复杂的场景<b>分解</b>为简单的几何形状，
          是绘画入门最重要的技能之一。这种能力被称为
          <span className="term">概括能力<span className="term-en">Simplification</span></span>。
        </p>

        <p className="lesson-paragraph">
          举例来说：一个坐在椅子上的人可以被简化为——
          头部是一个椭圆，胸腔是一个梯形，骨盆是一个三角形，
          四肢是圆柱体，关节是球体。椅子则由矩形和圆柱体组成。
          先画出这些基本形状，确定比例和空间关系，
          然后再逐步添加细节——这就是
          <span className="term">从大到小<span className="term-en">General to Specific</span></span>
          的作画原则。
        </p>

        <div className="lesson-warning-box">
          <p>
            <b>⚠️ 常见误区：</b>
            初学者最大的问题是<b>过早关注细节</b>。
            还没有建立整体的形状关系，就开始画眼睛的瞳孔、纽扣的缝线。
            这就像盖房子时还没打地基就开始贴壁纸。
            永远记住：<b>先大形，后小形；先整体，后局部</b>。
          </p>
        </div>

        {/* ================================================================
            SECTION 5 — 正形与负形 Positive & Negative Space
            ================================================================ */}
        <h2 className="lesson-section-title">五、正形与负形</h2>

        <p className="lesson-paragraph">
          在任何画面中，都存在两种基本的空间类型：
          <span className="term">正形<span className="term-en">Positive Space / Figure</span></span>
          和<span className="term">负形<span className="term-en">Negative Space / Ground</span></span>。
          正形是画面中的"主体"——被描绘的物体本身所占据的形状区域。
          负形则是主体<b>周围</b>和<b>之间</b>的空白区域。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/negative_space_rubin.png"
            alt="正负形示意图"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">正负形转换（鲁宾之壶）：图中白色的花瓶（正形）与黑色的侧脸轮廓（负形）互为依存，图底关系在此发生翻转</div>
        </div>

        <p className="lesson-paragraph">
          初学者往往只关注正形——他们画一个花瓶，就只看花瓶。
          但有经验的画家知道，<b>负形同样重要</b>，甚至可以说，
          正形和负形是一枚硬币的两面，它们共同定义了彼此。
          当你画准了负形，正形自然也就准确了。
        </p>

        <h3 className="lesson-subsection-title">鲁宾之壶 (The Rubin Vase)</h3>

        <p className="lesson-paragraph">
          <span className="term">鲁宾之壶<span className="term-en">Rubin's Vase</span></span>
          是心理学家埃德加·鲁宾（Edgar Rubin）于1915年提出的经典
          <span className="term">图—底关系<span className="term-en">Figure-Ground Relationship</span></span>
          错觉图。这张图可以被看成一个白色花瓶（白色为正形），
          也可以被看成两张黑色的面对面的侧脸（黑色为正形）。
          你的大脑无法同时将两者都识别为"图"——
          在任一时刻，一个必须是图（前景），另一个必须是底（背景）。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F7%2F74%2FCup_or_faces_paradox.svg"
            alt="鲁宾之壶——经典的图底关系错觉图"
          />
          <div className="artwork-caption">
            <div className="artwork-title">鲁宾之壶（Rubin's Vase）</div>
            <div className="artwork-meta">埃德加·鲁宾 · 1915 · 图底错觉图</div>
            <div className="artwork-description">
              这个经典的错觉图完美展示了正形与负形的互换关系。
              白色区域可以被感知为花瓶（正形），此时黑色区域退为背景（负形）；
              反之，黑色区域可以被感知为两张相对的面孔，白色退为背景。
              它告诉我们：正形与负形相互依存，没有负形就没有正形。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">大师如何运用负形</h3>

        <p className="lesson-paragraph">
          <b>马蒂斯</b>（Henri Matisse）晚年的剪纸作品是负形运用的绝佳范例。
          他将彩色纸剪出有机形状，当这些正形被安排在白色画面上时，
          正形与负形之间形成了精妙的呼应和对话。
          马蒂斯本人说过，他"用剪刀画画"——他同时在设计正形和负形，
          两者同等重要。
        </p>

        <p className="lesson-paragraph">
          <b>中国画</b>中的<span className="term">留白<span className="term-en">Blank Space</span></span>
          是将负形提升到哲学高度的典范。
          南宋马远的《寒江独钓图》中，一叶扁舟上的渔翁只占画面很小的面积，
          周围大片空白代表着茫茫江水和无边苍穹。
          这些"空白"并非"没有画"——它们是画面不可分割的组成部分，
          承载着意境和想象空间。正所谓<em>"计白当黑"</em>——
          空白与墨色同样重要。
        </p>

        <h3 className="lesson-subsection-title">Notan：日本的明暗设计</h3>

        <p className="lesson-paragraph">
          <span className="term">Notan<span className="term-en">浓淡</span></span>
          是日本艺术中描述<b>明与暗的和谐配置</b>的概念。
          在Notan设计中，黑色形状和白色形状被视为<b>同等重要</b>的设计元素——
          没有主次之分，黑与白共同编织画面的视觉节奏。
        </p>

        <p className="lesson-paragraph">
          Notan练习是训练构图能力的强大工具：用黑色纸和白色纸
          （或黑色马克笔在白纸上）创造一个<b>仅有黑白两个层次</b>的设计。
          由于没有灰色的中间调可以依赖，你被迫在最简化的层次上思考
          形状的分布和节奏——哪些区域归为黑，哪些归为白？
          这个取舍过程训练的是艺术中最核心的能力：<b>概括和提炼</b>。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 负形练习</div>
          <p>
            选择一把椅子作为对象。不要画椅子本身，
            而是<b>只画椅子周围和各部件之间的空隙形状</b>（负形）。
            你会发现，当你画准了这些空隙的形状，
            椅子的形状自然就在负形的"包围"中显现出来。
            这个练习能有效打破"我不会画椅子"的心理障碍——
            因为你画的不是椅子，而是椅子旁边的几何形状。
          </p>
        </div>

        {/* ================================================================
            SECTION 6 — 线条大师赏析 Line Masters
            ================================================================ */}
        <h2 className="lesson-section-title">六、线条大师赏析</h2>

        <p className="lesson-paragraph">
          历史上的伟大画家们，每一位都发展出了独特的线条语言——
          如同作家有自己的文风、歌手有自己的声线。
          研究大师的线条，不仅是审美的享受，
          更是理解线条潜力的最佳途径。
        </p>

        <h3 className="lesson-subsection-title">亨利·马蒂斯 — 减法的艺术</h3>

        <p className="lesson-paragraph">
          <b>亨利·马蒂斯</b>（Henri Matisse, 1869–1954）是20世纪最伟大的色彩大师之一，
          但他同样是线条的革命者。马蒂斯的线条看似简单随意——
          寥寥几笔就勾勒出一个人物的全部形态。
          但这种"简单"背后是数十年的修炼和提炼。
          他晚年曾说：<em>"精确不等于真实。"</em>
        </p>

        <p className="lesson-paragraph">
          马蒂斯画一根线条之前，往往会先画数十张研究稿，
          反复简化、删除、提炼，直到找到那根<b>唯一必要</b>的线。
          他的线条流畅、自信、一气呵成——没有犹豫的颤动，
          没有多余的修改痕迹。每一根线都恰到好处地落在它该在的位置。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2F2%2F2e%2FLa_danse_%2528I%2529_by_Matisse.jpg"
            alt="马蒂斯《舞蹈》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">舞蹈 (La Danse I)</div>
            <div className="artwork-meta">亨利·马蒂斯 · 1909 · 布面油画 · 纽约现代艺术博物馆 (MoMA)</div>
            <div className="artwork-description">
              马蒂斯用极其简化的轮廓线勾勒出五个舞动的人体。
              线条流畅有力，没有多余的解剖细节——
              每一条弧线都在传达旋转和跳跃的动感。
              注意人物之间由手臂连接形成的圆环——
              这是一条贯穿整幅画面的暗示线。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">埃贡·席勒 — 神经质的锋利</h3>

        <p className="lesson-paragraph">
          <b>埃贡·席勒</b>（Egon Schiele, 1890–1918）的线条与马蒂斯形成了鲜明对比。
          如果说马蒂斯的线是"歌唱的"，那么席勒的线就是"尖叫的"。
          席勒的线条尖锐、扭曲、充满神经质的张力——
          他笔下的人物往往以不自然的角度扭转身体，
          每一根线都像是被电流击中般颤栗。
        </p>

        <p className="lesson-paragraph">
          席勒的线条粗细变化极其剧烈——重笔处如同凿刻入纸面，
          轻笔处又细若蛛丝。他不追求传统的"美"，
          而是用线条赤裸裸地表达<b>焦虑、欲望、脆弱和死亡</b>。
          他的自画像系列尤其惊人：那些扭曲的手指、
          嶙峋的关节、深陷的眼窝，全部由犀利的线条构建，
          毫无修饰地暴露内心最深处的不安。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F2%2F2a%2FEgon_Schiele_-_Self-Portrait_with_Physalis_-_Google_Art_Project.jpg"
            alt="席勒自画像"
          />
          <div className="artwork-caption">
            <div className="artwork-title">拿灯笼草的自画像 (Self-Portrait with Physalis)</div>
            <div className="artwork-meta">埃贡·席勒 · 1912 · 油画与不透明水彩 · 利奥波德博物馆，维也纳</div>
            <div className="artwork-description">
              席勒标志性的线条风格在这幅自画像中展露无遗。
              注意衣服轮廓线的尖锐角度变化，以及面部线条如何
              将瘦削的面容刻画得如同一块棱角分明的雕塑。
              线条在关键部位（肩膀、下颌）加粗加重，
              在次要区域则轻灵飘忽，形成强烈的视觉节奏。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">吴道子 — 吴带当风</h3>

        <p className="lesson-paragraph">
          <b>吴道子</b>（约680–759），唐代画家，被后世尊为<em>"画圣"</em>。
          他的线条被形容为<span className="term">"吴带当风"<span className="term-en">Wu's Ribbons in the Wind</span></span>
          ——衣带如迎风飘舞，灵动飘逸。
          吴道子将中国画的线条表现力推向了前所未有的高度。
        </p>

        <p className="lesson-paragraph">
          吴道子最大的贡献在于打破了此前细密均匀的线条风格
          （如顾恺之的"高古游丝描"），创造出一种粗细变化剧烈、
          富有节奏感和动态感的新线法——<span className="term">兰叶描<span className="term-en">Orchid Leaf Stroke</span></span>。
          据记载，他画壁画时笔速极快，气势磅礴，
          常常引来成百上千的围观者。遗憾的是，他的真迹早已失传，
          我们只能通过后世的摹本和石刻拓片来想象他的线条魅力。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F2%2F2b%2FEighty_seven_celestials_%2528partial%2529.jpg"
            alt="八十七神仙卷（局部），传吴道子风格"
          />
          <div className="artwork-caption">
            <div className="artwork-title">八十七神仙卷（局部）</div>
            <div className="artwork-meta">传吴道子风格 · 唐代 · 绢本白描 · 徐悲鸿纪念馆</div>
            <div className="artwork-description">
              这幅白描长卷被认为最接近吴道子的线条风格。
              画面中神仙们的衣带飘舞、衣褶翻卷，完全由线条表现——
              没有色彩，没有明暗，纯粹靠线条的粗细、疏密、转折来传达
              织物的质感、人物的动态和神仙的超凡气质。
              这是中国"以线造型"传统的巅峰之作。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">阿尔布雷希特·丢勒 — 排线的至高境界</h3>

        <p className="lesson-paragraph">
          <b>阿尔布雷希特·丢勒</b>（Albrecht Dürer, 1471–1528）是北方文艺复兴的巨匠，
          也是版画艺术的巅峰人物。他的铜版画和木刻版画展示了
          <span className="term">排线<span className="term-en">Hatching</span></span>
          技巧可以达到何种惊人的高度。
        </p>

        <p className="lesson-paragraph">
          在丢勒的版画中，每一根线条都是经过精密计算的——
          线条的方向跟随形体的起伏，线条的疏密精确控制着明暗的过渡，
          交叉排线的角度变化创造出丰富的灰度层次。
          他的《犀牛》（1515）和《祈祷之手》（约1508）
          是排线艺术的教科书级范例。
        </p>

        <div className="artwork-grid">
          <div className="artwork-example">
            <ArtworkImage
              src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fb%2Fbc%2FThe_Rhinoceros_%2528NGA_1964.8.697%2529_enhanced.png"
              alt="丢勒《犀牛》"
            />
            <div className="artwork-caption">
              <div className="artwork-title">犀牛 (Rhinoceros)</div>
              <div className="artwork-meta">阿尔布雷希特·丢勒 · 1515 · 木刻版画 · 华盛顿国家美术馆</div>
              <div className="artwork-description">
                丢勒从未亲眼见过犀牛，仅凭文字描述和一张速写就创造出了这幅传世之作。
                注意排线如何在犀牛身体的不同部位变化方向和密度——
                从光滑的面颊到粗糙的铠甲状皮肤，每一处质感都由精密的排线区分。
              </div>
            </div>
          </div>
          <div className="artwork-example">
            <ArtworkImage
              src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F3%2F3a%2FAlbrecht_D%25C3%25BCrer_-_Praying_Hands%252C_1508_-_Google_Art_Project.jpg"
              alt="丢勒《祈祷之手》"
            />
            <div className="artwork-caption">
              <div className="artwork-title">祈祷之手 (Praying Hands)</div>
              <div className="artwork-meta">阿尔布雷希特·丢勒 · 约1508 · 纸上钢笔墨水与白色高光 · 阿尔贝蒂娜博物馆，维也纳</div>
              <div className="artwork-description">
                这是艺术史上最著名的手部素描之一。
                丢勒用排线精确刻画了每一根手指的骨骼结构、皮肤纹理和光影转折。
                排线方向严格跟随手部曲面——
                这不仅是明暗的表现，更是三维形体的"建模"。
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            SECTION 7 — 线条在不同画种中的角色
            ================================================================ */}
        <h2 className="lesson-section-title">七、线条在不同画种中的角色</h2>

        <p className="lesson-paragraph">
          线条在不同的绑画媒介和风格中扮演着不同的角色——
          在有些画种中它是绝对的主角，在另一些中则隐退为配角甚至完全消失。
          理解这些差异，有助于你根据所选媒介调整自己的线条策略。
        </p>

        <h3 className="lesson-subsection-title">素描：一切的基础</h3>

        <p className="lesson-paragraph">
          <span className="term">素描<span className="term-en">Drawing</span></span>
          是线条的王国。无论是铅笔、炭笔、钢笔还是蘸水笔，
          素描的本质就是用线条在纸面上构建视觉世界。
          在素描中，线条承担着<b>所有</b>视觉功能——
          既勾勒形状、又表现明暗、还暗示质感和空间。
        </p>

        <p className="lesson-paragraph">
          素描被认为是所有绑画训练的基础。
          文艺复兴时期的意大利画坊（bottega）中，
          学徒要花数年时间练习素描，才被允许接触颜料。
          安格尔说过：<em>"素描是绘画的正直。"</em>
          （Le dessin est la probité de l'art.）
          这句话强调了扎实的线条功底对一切视觉艺术的根基性意义。
        </p>

        <h3 className="lesson-subsection-title">中国画：线即是画</h3>

        <p className="lesson-paragraph">
          在<span className="term">中国画<span className="term-en">Chinese Painting</span></span>中，
          线条的地位是至高无上的。与西方绘画用色彩和明暗来"塑造"物体不同，
          中国画的传统是用<b>线条来"写"出</b>物体。
          一棵竹子的每一片叶子、一块石头的每一个转折、
          一个人物的每一根衣褶，都由毛笔的线条一笔一笔"写"出来。
        </p>

        <p className="lesson-paragraph">
          中国画的线条传统高度程式化，历代画家总结出了
          <span className="term">十八描<span className="term-en">Eighteen Line Descriptions</span></span>
          ——十八种用于人物画的标准线型。
          这些线型各有名称、各有特征，涵盖了从极细匀净到粗犷奔放的各种可能：
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>类别</th>
                <th>线描名称</th>
                <th>特征</th>
                <th>代表画家</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td rowSpan={3}><b>细匀型</b></td>
                <td>高古游丝描</td>
                <td>线条极细且均匀，如游丝飘动，无明显粗细变化</td>
                <td>顾恺之</td>
              </tr>
              <tr>
                <td>琴弦描</td>
                <td>如琴弦般直而挺劲，略带弹性</td>
                <td>李公麟</td>
              </tr>
              <tr>
                <td>铁线描</td>
                <td>均匀有力如铁丝弯折，刚劲果断</td>
                <td>阎立本</td>
              </tr>
              <tr>
                <td rowSpan={3}><b>粗细变化型</b></td>
                <td>兰叶描</td>
                <td>起止处细、中间粗，如兰叶形状，富有弹性</td>
                <td>吴道子</td>
              </tr>
              <tr>
                <td>柳叶描</td>
                <td>类似兰叶但更修长飘逸</td>
                <td>吴道子</td>
              </tr>
              <tr>
                <td>钉头鼠尾描</td>
                <td>起笔重如钉头，收笔细如鼠尾</td>
                <td>—</td>
              </tr>
              <tr>
                <td rowSpan={2}><b>方折型</b></td>
                <td>折芦描</td>
                <td>转折处方折如芦苇折断，刚硬有力</td>
                <td>梁楷</td>
              </tr>
              <tr>
                <td>战笔水纹描</td>
                <td>线条颤动如水波纹，有抖动感</td>
                <td>—</td>
              </tr>
              <tr>
                <td rowSpan={2}><b>粗放型</b></td>
                <td>减笔描</td>
                <td>极度简化，寥寥数笔，意到笔止</td>
                <td>梁楷</td>
              </tr>
              <tr>
                <td>枯柴描</td>
                <td>线条如枯柴般干枯粗糙，苍劲老辣</td>
                <td>龚贤</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-info-box">
          <p>
            <b>书画同源：</b>中国画与中国书法使用同样的工具（毛笔）、
            同样的材料（墨汁与宣纸），追求同样的美学原则。
            书法中对线条的讲究——起笔、行笔、收笔的力度变化，
            中锋与侧锋的切换，干湿浓淡的墨色变化——
            同样适用于绑画中的线条。这就是中国艺术理论中
            <span className="term">"书画同源"<span className="term-en">Calligraphy and Painting Share the Same Origin</span></span>
            的深层含义。
          </p>
        </div>

        <h3 className="lesson-subsection-title">水彩画：线条的隐退</h3>

        <p className="lesson-paragraph">
          在<span className="term">水彩画<span className="term-en">Watercolor</span></span>中，
          线条的角色发生了根本性转变。水彩的魅力在于色彩的透明性和水的流动性——
          硬朗的线条会破坏这种空灵通透的氛围。
          因此，水彩画家往往<b>最小化线条的使用</b>，
          转而依赖色块之间的<span className="term">边缘<span className="term-en">Edge</span></span>来界定形状。
        </p>

        <p className="lesson-paragraph">
          水彩中的"边缘"有三种类型：
          <b>硬边</b>（Hard Edge）——颜色干后再叠加，形成清晰锐利的边缘；
          <b>软边</b>（Soft Edge）——在湿润的纸面上让颜色自然渗透融合；
          <b>消失边</b>（Lost Edge）——两个相近色块之间的边缘完全融合消失。
          控制这三种边缘的比例和位置，是水彩画的核心技巧之一。
        </p>

        <h3 className="lesson-subsection-title">油画：找到的线与失去的线</h3>

        <p className="lesson-paragraph">
          油画中有一个重要的概念：
          <span className="term">找到的边缘与失去的边缘<span className="term-en">Lost and Found Edges</span></span>。
          在写实油画中，画家不会将物体的所有轮廓都画得同样清晰——
          有些边缘被强化（"找到的"），有些边缘被刻意模糊或融入背景（"失去的"）。
        </p>

        <p className="lesson-paragraph">
          这种选择性的边缘处理模拟了人眼的真实观看方式——
          我们的视觉焦点区域很小，只有注视的中心是清晰的，
          周边视野中的边缘自然是模糊的。
          <b>约翰·辛格·萨金特</b>（John Singer Sargent）是运用
          "找到的与失去的边缘"的大师。在他的肖像画中，
          脸部关键特征（眼睛、嘴唇）的边缘锐利清晰，
          而头发融入背景的区域则边缘柔和甚至消失，
          这创造出了一种呼吸感和真实感。
        </p>

        <blockquote className="lesson-quote">
          <p>
            画画的秘诀在于知道什么该画得清晰、什么该画得模糊。
          </p>
          <div className="lesson-quote-source">
            —— 约翰·辛格·萨金特（John Singer Sargent）
          </div>
        </blockquote>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 跨媒介的共同原则</div>
          <p>
            无论你选择哪种媒介，有一条原则是通用的：
            <b>线条和边缘是需要"管理"的资源</b>。
            画面中不应该所有线条都同样粗细、所有边缘都同样清晰——
            那样会造成视觉上的单调和混乱。
            通过有意识地控制线条的强弱和边缘的虚实，
            你可以引导观者的注意力，创造视觉焦点和层次感。
          </p>
        </div>

        {/* ================================================================
            CONCLUSION — 章节小结
            ================================================================ */}
        <h2 className="lesson-section-title">章节小结</h2>

        <p className="lesson-paragraph">
          线条与形状是视觉艺术的双重基石。从史前洞穴到当代画廊，
          从东方水墨到西方油画，线条始终是画家与世界对话的最基本语言。
          在这一章中，我们学习了：
        </p>

        <ol className="lesson-list">
          <li>
            <b>线条的本质</b>——线是运动的痕迹，是一种抽象符号，
            区别于"边缘"和"轮廓"。
          </li>
          <li>
            <b>线条的表现力</b>——通过控制粗细、速度、方向、质感和性格，
            一条线可以传达无限丰富的情感信息。
          </li>
          <li>
            <b>线条的类型</b>——轮廓线、结构线、动态线、排线和暗示线，
            各有功能、各有场景。
          </li>
          <li>
            <b>形状</b>——几何形状与有机形状的分类，
            形状语言在角色设计中的运用，以及将复杂物体简化为基本形状的方法。
          </li>
          <li>
            <b>正形与负形</b>——负形与正形同等重要，
            Notan设计和中国画的留白是运用负形的经典范例。
          </li>
          <li>
            <b>线条大师</b>——马蒂斯的简化、席勒的锋利、
            吴道子的飘逸、丢勒的精密——不同的线条风格映射不同的艺术追求。
          </li>
          <li>
            <b>线条在不同画种中的角色</b>——从素描的主角到水彩的隐退，
            线条的策略随媒介而变化。
          </li>
        </ol>

        <div className="lesson-info-box">
          <p>
            <b>下一步：</b>在下一章《明度与调子》（Value &amp; Tone）中，
            我们将探索如何用明暗关系赋予扁平的线条和形状以
            <b>三维体积感</b>和<b>空间深度</b>——
            这是从"画线"走向"塑形"的关键一步。
          </p>
        </div>

        <blockquote className="lesson-quote">
          <p>
            线条是思想的直接表达。
          </p>
          <div className="lesson-quote-source">
            —— 让-奥古斯特-多米尼克·安格尔（Jean-Auguste-Dominique Ingres）
          </div>
        </blockquote>
      </div>
    </div>
  );
};

export default LineAndShapeLesson;
