import React from 'react';
import { ArtworkImage } from './ArtworkImage';

/**
 * Chapter 6 — 视觉设计原理 (Visual Design Principles)
 *
 * A comprehensive lesson covering the core principles that govern
 * visual composition: rhythm, contrast, unity & variety, emphasis,
 * sparse/dense relationships, proportion & scale, and traditional
 * Chinese composition theory.
 */
export const DesignPrinciplesLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        {/* ======== Title ======== */}
        <h1 className="lesson-title">视觉设计原理</h1>
        <div className="lesson-title-en">Visual Design Principles — The Grammar of Visual Expression</div>

        <p className="lesson-paragraph">
          如果说<b>线条、形状、色彩、明暗</b>是绘画的"词汇"，那么<b>设计原理</b>就是将这些词汇组织为
          有意义"句子"的<b>语法</b>。一位画家可以拥有出色的素描技巧和敏锐的色彩感觉，但如果不理解设计原理，
          作品往往会停留在"好看的习作"层面，无法真正打动人心。从古希腊的帕特农神庙到蒙德里安的格子画，
          从敦煌壁画到毕加索的《格尔尼卡》——一切伟大的视觉艺术背后，都隐藏着相同的设计逻辑。
          本章将系统讲解七大核心设计原理，帮助你从"看到什么画什么"跨越到"想表达什么就能表达什么"。
        </p>

        <blockquote className="lesson-quote">
          <p>设计不是装饰，设计是使事物运作的方式。</p>
          <div className="lesson-quote-source">—— 史蒂夫·乔布斯 (Steve Jobs)</div>
        </blockquote>

        {/* ================================================================
            SECTION 1: 设计原理概述
            ================================================================ */}
        <h2 className="lesson-section-title">一、设计原理概述</h2>

        <h3 className="lesson-subsection-title">1.1 艺术元素与设计原理的区别</h3>
        <p className="lesson-paragraph">
          初学者常常将<span className="term">艺术元素<span className="term-en">Elements of Art</span></span>与
          <span className="term">设计原理<span className="term-en">Principles of Design</span></span>混为一谈，
          但二者有本质区别。<b>艺术元素</b>是构成视觉作品的基本"原材料"——线条、形状、色彩、明度、质感、空间和形体；
          而<b>设计原理</b>则是组织和安排这些原材料的"规则"或"策略"——节奏、对比、统一、强调、比例等等。
          打个比方：元素是厨房里的食材（盐、糖、肉、菜），原理则是烹饪技法（炒、炖、蒸、烤）。
          同样的食材，不同的技法会做出完全不同的菜肴。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>类别</th>
                <th>内容</th>
                <th>性质</th>
                <th>类比</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>艺术元素</b></td>
                <td>线条、形状、色彩、明度、质感、空间、形体</td>
                <td>构成画面的基本单位</td>
                <td>建筑的砖、石、木</td>
              </tr>
              <tr>
                <td><b>设计原理</b></td>
                <td>节奏、对比、统一与多样、强调、比例、平衡、动势</td>
                <td>组织元素的方法与策略</td>
                <td>建筑的结构、法则</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">1.2 为什么理解设计原理能让艺术超越装饰</h3>
        <p className="lesson-paragraph">
          <b>装饰</b>（Decoration）的核心目的是"好看"——它关注表面的愉悦感，比如对称的花纹、和谐的配色。
          而<b>艺术表达</b>（Expression）的核心目的是"沟通"——它要传递情感、思想、叙事或对世界的独特观察。
          设计原理正是将装饰提升为表达的关键桥梁。当你理解了<b>节奏可以制造紧张或松弛</b>、
          <b>对比可以引导视线</b>、<b>统一可以创造氛围</b>，你就不再是凭直觉"碰运气"，
          而是有意识地操控画面，让观者的眼睛和心灵按照你设计的路径移动、停顿、感受。
        </p>

        <div className="lesson-info-box">
          <p><b>核心观念</b></p>
          <p>
            设计原理不是僵化的教条。它们是对数千年人类视觉经验的总结与提炼。理解它们的目的不是让你
            画画时"对着清单打勾"，而是帮助你培养一种<b>结构性的视觉直觉</b>——当你画了上千幅画之后，
            这些原理会内化为本能，你甚至不再需要刻意思考它们。但在学习阶段，
            明确地认识和练习每一条原理，是建立这种直觉最有效的路径。
          </p>
        </div>

        <blockquote className="lesson-quote">
          <p>学会规则像个专家，然后打破规则像个艺术家。</p>
          <div className="lesson-quote-source">—— 巴勃罗·毕加索 (Pablo Picasso)</div>
        </blockquote>

        {/* ================================================================
            SECTION 2: 节奏与韵律
            ================================================================ */}
        <h2 className="lesson-section-title">二、节奏与韵律 (Rhythm &amp; Pattern)</h2>

        <p className="lesson-paragraph">
          在音乐中，<span className="term">节奏<span className="term-en">Rhythm</span></span>是时间上的有序安排——
          强拍、弱拍、休止符的交替构成了乐曲的"心跳"。在视觉艺术中，节奏的概念被转化为<b>空间上的有序安排</b>：
          视觉元素在画面中的<b>重复、交替、渐变和流动</b>，引导观者的眼睛沿着某种"视觉拍子"移动。
          正如一首歌没有节奏就只是噪音，一幅画没有视觉节奏就只是一堆杂乱的形色堆砌。
        </p>

        <h3 className="lesson-subsection-title">2.1 规则节奏——重复 (Regular Rhythm)</h3>
        <p className="lesson-paragraph">
          <span className="term">规则节奏<span className="term-en">Regular Rhythm</span></span>是最基本的视觉节奏类型：
          同一元素以<b>等间距、等大小</b>重复出现。就像乐曲中稳定的四四拍：咚-咚-咚-咚。
          建筑中的柱廊、织物上的条纹、砖墙的砌法都是规则节奏的典型例子。
          它给人<b>稳定、秩序、庄严</b>的感觉，但过度使用会显得机械和单调。
        </p>
        <p className="lesson-paragraph">
          在绘画中，纯粹的规则节奏相对少见（那更接近于装饰图案），但它常常作为画面的<b>基底结构</b>存在——
          比如一排窗户、一组相似的树干、远处连绵的山峦轮廓线。画家的任务是在规则的基础上加入<b>微妙的变化</b>，
          让节奏既有秩序感又不至于呆板。
        </p>

        <h3 className="lesson-subsection-title">2.2 交替节奏 (Alternating Rhythm)</h3>
        <p className="lesson-paragraph">
          <span className="term">交替节奏<span className="term-en">Alternating Rhythm</span></span>在规则重复的基础上
          引入<b>两种或多种元素的交替</b>。想象一个棋盘格——黑白交替；或者哥特式大教堂的尖拱与圆柱交替排列。
          在音乐中，这相当于"强-弱-强-弱"或"A-B-A-B"的结构。交替节奏比纯规则节奏更富于变化，
          能够产生一种<b>呼应与对话</b>的效果。
        </p>
        <p className="lesson-paragraph">
          在绘画构图中，交替节奏的典型表现包括：明暗块面的交替排列（如伦勃朗的群像画中光区与暗区的穿插）、
          冷暖色彩的交替（如塞尚风景画中的蓝绿与橙黄）、大形与小形的交替等。
        </p>

        <h3 className="lesson-subsection-title">2.3 渐变节奏 (Progressive/Gradual Rhythm)</h3>
        <p className="lesson-paragraph">
          <span className="term">渐变节奏<span className="term-en">Progressive Rhythm</span></span>是元素沿某个方向
          逐步变化——由小到大、由疏到密、由亮到暗、由暖到冷。这种节奏在自然界中极为常见：
          河岸边由近到远逐渐缩小的鹅卵石、日落时从橙红渐变到深紫的天空。
          渐变节奏具有强烈的<b>运动感和方向性</b>，能有力地引导视线。
        </p>
        <p className="lesson-paragraph">
          透视本身就是一种典型的渐变节奏——物体由近到远的大小递减创造了深度感。
          许多画家有意强化这种渐变：比如在风景画中，前景使用浓重饱和的色彩和清晰的细节，
          中景逐渐减弱，远景则几乎消融在薄雾般的灰蓝色中。这种渐变既是空间透视的需要，也是视觉节奏的安排。
        </p>

        <h3 className="lesson-subsection-title">2.4 随机与流动节奏 (Random &amp; Flowing Rhythm)</h3>
        <p className="lesson-paragraph">
          <span className="term">随机节奏<span className="term-en">Random Rhythm</span></span>中的元素重复出现，
          但间距、大小、方向都不规则——类似爵士乐中的即兴段落。秋天掉落在地面的树叶、星空中的繁星，
          都呈现随机节奏。它传递的是<b>自然、自由、活力</b>的感觉。
        </p>
        <p className="lesson-paragraph">
          <span className="term">流动节奏<span className="term-en">Flowing Rhythm</span></span>则强调元素沿曲线的
          有机运动——如河流的蜿蜒、藤蔓的攀爬、丝带在风中的舞动。新艺术运动（Art Nouveau）是流动节奏在
          设计史上最辉煌的展现：穆夏（Mucha）的海报、高迪（Gaudí）的建筑中，
          几乎每一条线都在做波浪般的流动。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">🎵 音乐类比</div>
          <p>
            把视觉节奏想象为音乐的节拍：<b>规则节奏</b>是节拍器的均匀滴答；
            <b>交替节奏</b>是华尔兹的"强-弱-弱"；<b>渐变节奏</b>是渐强（crescendo）或渐弱（diminuendo）；
            <b>随机节奏</b>是自由爵士的即兴；<b>流动节奏</b>是大提琴悠长的连弓。
            理解了这种映射关系，你就能在画面中"谱曲"。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.5 大师案例：节奏的力量</h3>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F8%2F84%2FGustav_Klimt_-_The_Tree_of_Life_-_Google_Art_Project.jpg%2F1280px-Gustav_Klimt_-_The_Tree_of_Life_-_Google_Art_Project.jpg"
            alt="克里姆特 - 生命之树"
          />
          <div className="artwork-caption">
            <div className="artwork-title">生命之树 (The Tree of Life)</div>
            <div className="artwork-meta">古斯塔夫·克里姆特 (Gustav Klimt) · 约1909年 · 综合材料 · 维也纳应用艺术博物馆</div>
            <div className="artwork-description">
              克里姆特在这幅装饰性杰作中将几乎所有节奏类型融为一体：树枝的螺旋是流动节奏，
              金箔上的三角形和圆形装饰是交替节奏，枝干从粗到细是渐变节奏。
              画面整体呈现出一种催眠般的视觉韵律，让人的目光在螺旋中不断旋转、流连。
            </div>
          </div>
        </div>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F3%2F30%2FBridget_Riley._Movement_in_Squares._1961.jpg%2F800px-Bridget_Riley._Movement_in_Squares._1961.jpg"
            alt="Bridget Riley - Movement in Squares"
          />
          <div className="artwork-caption">
            <div className="artwork-title">方块中的运动 (Movement in Squares)</div>
            <div className="artwork-meta">布里奇特·赖利 (Bridget Riley) · 1961年 · 合成材料板面 · 英国文化协会</div>
            <div className="artwork-description">
              赖利的欧普艺术（Op Art）名作展示了纯粹的渐变节奏如何产生惊人的运动错觉。
              黑白方格从画面两端的规则排列，到中央逐渐压缩变形，创造出一种波浪般的视觉脉动。
              没有色彩、没有具象——仅凭节奏本身就创造出了令人眩晕的动态感。
            </div>
          </div>
        </div>

        {/* ================================================================
            SECTION 3: 对比
            ================================================================ */}
        <h2 className="lesson-section-title">三、对比 (Contrast)</h2>

        <p className="lesson-paragraph">
          <span className="term">对比<span className="term-en">Contrast</span></span>是设计原理中最强大的工具之一。
          它的本质是<b>差异</b>——通过将不同的元素并置，让它们的差异变得更加鲜明。
          没有黑暗，就没有光明；没有安静，就没有喧嚣。对比不仅创造视觉兴趣和戏剧性，
          更是建立<b>层次结构</b>和<b>引导视线</b>的关键手段。一幅缺乏对比的画，
          就像一段毫无起伏的独白——即使内容再好，也很难抓住观众的注意力。
        </p>

        <h3 className="lesson-subsection-title">3.1 明度对比 (Value Contrast)</h3>
        <p className="lesson-paragraph">
          <span className="term">明度对比<span className="term-en">Value Contrast</span></span>是所有对比类型中
          最基本、最强烈的一种。人眼对明暗差异的敏感度远远高于对色彩差异的敏感度——这就是为什么
          一张好的黑白照片仍然具有强大的视觉冲击力。在绘画中，明度对比决定了画面的<b>可读性</b>：
          如果你将一幅名画转为灰度图，仍然能清晰辨认其构图和主题，说明画家的明度对比是成功的。
        </p>
        <p className="lesson-paragraph">
          <b>卡拉瓦乔</b>（Caravaggio）是明度对比的极端大师。他发展出的
          <span className="term">明暗对照法<span className="term-en">Chiaroscuro</span></span>将画面中的大部分区域
          沉入深邃的黑暗，只用戏剧性的光线照亮关键人物和面部。这种极端的明暗对比不仅创造了强烈的立体感，
          更赋予了画面一种舞台聚光灯般的叙事张力。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fe%2Fe0%2FCaravaggio_-_La_vocazione_di_san_Matteo.jpg%2F1280px-Caravaggio_-_La_vocazione_di_san_Matteo.jpg"
            alt="卡拉瓦乔 - 圣马太蒙召"
          />
          <div className="artwork-caption">
            <div className="artwork-title">圣马太蒙召 (The Calling of Saint Matthew)</div>
            <div className="artwork-meta">卡拉瓦乔 (Caravaggio) · 1599–1600年 · 布面油画 · 罗马圣路易吉·德·弗朗切西教堂</div>
            <div className="artwork-description">
              画面右上方射入的一束光线是整幅画唯一的光源。极端的明暗对比将观者的视线直接引向
              基督指向马太的手势，创造了一个戏剧性的叙事瞬间。这幅画是明度对比作为叙事工具的典范。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.2 色彩对比 (Color Contrast)</h3>
        <p className="lesson-paragraph">
          色彩对比涵盖多种子类型。<b>互补色对比</b>（红与绿、蓝与橙、黄与紫）是最强烈的色彩对比，
          互补色并置会产生视觉上的"振动"效果，让两种颜色都显得更加鲜艳。
          <b>冷暖对比</b>（暖色如红、橙 vs. 冷色如蓝、绿）则具有空间暗示作用——
          暖色趋向前进，冷色趋向后退，画家利用这一点来增强画面的深度感。
        </p>
        <p className="lesson-paragraph">
          瑞士设计师和包豪斯教师<b>约翰内斯·伊顿</b>（Johannes Itten）在其经典著作
          《色彩的艺术》（<em>The Art of Color</em>）中系统总结了
          <span className="term">七种色彩对比<span className="term-en">Seven Types of Color Contrast</span></span>，
          这一理论至今仍是色彩教育的基石：
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>对比类型</th>
                <th>英文名称</th>
                <th>核心机制</th>
                <th>代表画家</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>色相对比</b></td>
                <td>Contrast of Hue</td>
                <td>纯色之间的差异（如红 vs. 蓝 vs. 黄）</td>
                <td>蒙德里安、马蒂斯</td>
              </tr>
              <tr>
                <td><b>明暗对比</b></td>
                <td>Light-Dark Contrast</td>
                <td>颜色明度的差异</td>
                <td>伦勃朗、卡拉瓦乔</td>
              </tr>
              <tr>
                <td><b>冷暖对比</b></td>
                <td>Cold-Warm Contrast</td>
                <td>色彩的冷暖倾向差异</td>
                <td>莫奈、塞尚</td>
              </tr>
              <tr>
                <td><b>互补色对比</b></td>
                <td>Complementary Contrast</td>
                <td>色轮上180°对位的颜色并置</td>
                <td>梵高、德拉克洛瓦</td>
              </tr>
              <tr>
                <td><b>同时对比</b></td>
                <td>Simultaneous Contrast</td>
                <td>人眼自动生成互补色的生理效应</td>
                <td>印象派整体</td>
              </tr>
              <tr>
                <td><b>饱和度对比</b></td>
                <td>Contrast of Saturation</td>
                <td>鲜艳色与灰暗色的差异</td>
                <td>维米尔、莫兰迪</td>
              </tr>
              <tr>
                <td><b>面积对比</b></td>
                <td>Contrast of Extension</td>
                <td>不同色彩所占面积比例的差异</td>
                <td>克利、康定斯基</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">3.3 尺寸、质感与形状对比</h3>
        <p className="lesson-paragraph">
          <b>尺寸对比</b>（Size Contrast）通过大与小的并置创造视觉层次——一个巨大的形状旁边放一个微小的形状，
          大的显得更大，小的显得更小。这种对比在海报设计和版式设计中尤为常用，
          在绘画中则常用于强调主体与环境的关系（如弗里德里希笔下的人物与壮阔自然）。
        </p>
        <p className="lesson-paragraph">
          <b>质感对比</b>（Texture Contrast）利用粗糙与光滑、密实与疏松的并置来增加画面的触感丰富度。
          比如在一幅静物画中，丝绸的光滑质感与粗陶罐的粗糙肌理形成的对比，
          让两种材质都显得更加"可触摸"。
        </p>
        <p className="lesson-paragraph">
          <b>形状对比</b>（Shape Contrast）则是
          <span className="term">几何形<span className="term-en">Geometric Shapes</span></span>与
          <span className="term">有机形<span className="term-en">Organic Shapes</span></span>的对话。
          直线与曲线、规则与不规则、尖锐与圆润——这些对比产生视觉张力。
          建筑摄影中经常利用这种对比：一棵自然生长的老树衬着一座几何感极强的现代建筑，
          有机与几何的碰撞产生了丰富的叙事可能。
        </p>

        <div className="lesson-warning-box">
          <p>
            <b>⚠️ 对比的度</b>：对比越强，视觉冲击力越大，但也越容易让画面显得割裂。
            一幅好画中的对比应该是<b>有层次的</b>——主对比最强（用于引导视线到焦点），
            次级对比中等（用于丰富画面），微弱对比遍布全画（用于维持统一感）。
            如果所有地方的对比都同样强烈，反而会让画面失去重点——正如一段文字全部加粗就等于没有加粗。
          </p>
        </div>

        {/* ================================================================
            SECTION 4: 统一与多样
            ================================================================ */}
        <h2 className="lesson-section-title">四、统一与多样 (Unity &amp; Variety)</h2>

        <p className="lesson-paragraph">
          <span className="term">统一<span className="term-en">Unity</span></span>与
          <span className="term">多样<span className="term-en">Variety</span></span>是一对永恒的对立统一体。
          统一让画面感觉"完整"，像一个整体而非碎片的拼凑；多样则防止统一变成乏味的单调。
          伟大的艺术作品总是在二者之间找到精妙的平衡——<b>统一中有变化，变化中有统一</b>。
        </p>

        <h3 className="lesson-subsection-title">4.1 实现统一的四种手法</h3>

        <h4 className="lesson-h4">重复 (Repetition)</h4>
        <p className="lesson-paragraph">
          <b>重复</b>是最直接的统一手段。当画面中某种元素——颜色、形状、线条方向、质感——反复出现时，
          观者会自然地将它们感知为"同一家族"的成员，从而产生整体感。比如在一幅风景画中，
          如果画家在天空、水面和阴影中都使用了同一种灰蓝色，这三个区域就通过色彩的重复被"缝合"在一起。
        </p>

        <h4 className="lesson-h4">邻近 (Proximity)</h4>
        <p className="lesson-paragraph">
          <b>邻近</b>是格式塔心理学中的核心原则之一：彼此靠近的元素会被感知为一个群组。
          在构图中，将相关的元素放在一起、用间距将不同群组分开，是建立视觉层次结构的基本方法。
          一组紧密排列的树木被感知为"一片树林"，而不是"七棵独立的树"。
        </p>

        <h4 className="lesson-h4">延续 (Continuation)</h4>
        <p className="lesson-paragraph">
          <b>延续</b>利用人眼沿线条或运动方向"惯性前进"的倾向来建立元素之间的联系。
          当一条弧线从一个元素延伸到另一个元素时，即使二者在形状或颜色上不同，
          观者也会感到它们之间存在某种连贯性。画家经常用隐含的线条（如人物的视线方向、手指的指向、
          树枝的延伸）来串联画面中分散的元素。
        </p>

        <h4 className="lesson-h4">闭合 (Closure)</h4>
        <p className="lesson-paragraph">
          <b>闭合</b>利用人脑自动"补全"不完整形状的倾向。当画面中的元素暗示了一个封闭形状的存在
          （即使这个形状并未被明确画出），观者的大脑会自动将其补全，从而在心理上将这些元素统一为一个整体。
          这在标志设计中非常常见（如 WWF 的熊猫标志只有几块黑色色块，但我们能"看到"一只完整的熊猫），
          在绘画中则表现为画家有意留下"未画完"的边缘或形状，让观者的想象力参与完成作品。
        </p>

        <h3 className="lesson-subsection-title">4.2 多样性防止单调</h3>
        <p className="lesson-paragraph">
          如果一幅画只有统一而没有多样，结果就是<b>单调乏味</b>——想象一面纯白色的墙，
          它是完美统一的，但也是完美无聊的。多样性通过引入<b>差异、意外和惊喜</b>来保持观者的兴趣。
          一排相似但不完全相同的树（高矮不一、疏密各异）比一排完全一样的树更有吸引力；
          一组同色系但纯度和明度各有变化的色彩比一块纯色更耐看。
        </p>

        <h3 className="lesson-subsection-title">4.3 格式塔原理在艺术中的应用</h3>
        <p className="lesson-paragraph">
          <span className="term">格式塔心理学<span className="term-en">Gestalt Psychology</span></span>是20世纪初
          德国心理学家发展出的一套视觉感知理论，其核心命题是"<b>整体大于部分之和</b>"。
          格式塔心理学为设计原理提供了科学基础——上面提到的邻近、延续、闭合都源自格式塔研究。
          此外还有<b>相似性</b>（相似的元素被归为一组）、<b>图底关系</b>（我们自动区分前景与背景）、
          <b>共同命运</b>（沿同一方向运动的元素被感知为一组）等原则。
          理解这些原则，就理解了观者的眼睛和大脑是"如何看画"的。
        </p>

        <div className="lesson-info-box">
          <p><b>格式塔五大法则速览</b></p>
          <p>① <b>邻近律</b>：靠近的元素归为一组。② <b>相似律</b>：外观相似的元素归为一组。③ <b>延续律</b>：视线沿线条和曲线方向延伸。④ <b>闭合律</b>：不完整的形状被大脑自动补全。⑤ <b>图底律</b>：视觉场自动分为前景（图）和背景（底）。</p>
        </div>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fa%2Fa4%2FClaude_Monet_-_Water_Lilies_-_1906%252C_Ryerson.jpg%2F1280px-Claude_Monet_-_Water_Lilies_-_1906%252C_Ryerson.jpg"
            alt="莫奈 - 睡莲"
          />
          <div className="artwork-caption">
            <div className="artwork-title">睡莲 (Water Lilies)</div>
            <div className="artwork-meta">克劳德·莫奈 (Claude Monet) · 1906年 · 布面油画 · 芝加哥艺术学院</div>
            <div className="artwork-description">
              莫奈晚期的睡莲系列是统一与多样完美平衡的典范。统一来自于：相近的色调（蓝绿紫）、
              相似的笔触方向、整幅画面如水面般的统一"氛围"。多样来自于：每一片睡莲叶的大小、形状、
              位置都略有不同，色彩在冷暖之间微妙波动，笔触时而厚重时而轻盈。
              正是这种"统一中的多样"让观者可以在画前驻足数十分钟而不感到倦怠。
            </div>
          </div>
        </div>

        {/* ================================================================
            SECTION 5: 主次关系与视觉重心
            ================================================================ */}
        <h2 className="lesson-section-title">五、主次关系与视觉重心 (Emphasis &amp; Focal Point)</h2>

        <p className="lesson-paragraph">
          每一幅成功的画都需要一个"主角"——一个最先抓住观者视线、最持久地留在记忆中的区域。
          这个区域就是<span className="term">视觉焦点<span className="term-en">Focal Point</span></span>。
          没有焦点的画就像一篇没有主题句的文章：观者不知道该看哪里，
          视线在画面上漫无目的地游荡，最终因为缺乏引导而离开。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/visual_flow_composition.png"
            alt="视觉引导线与视线流动"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">视觉引导线 (Leading Lines) 与视线流动：利用画面中的线条（如河流的S形曲线）将观者的视线自然地引导至视觉中心</div>
        </div>

        <h3 className="lesson-subsection-title">5.1 创造焦点的三种主要方法</h3>

        <h4 className="lesson-h4">通过对比创造焦点</h4>
        <p className="lesson-paragraph">
          最有效的焦点创建方法是让焦点区域与周围环境形成<b>最大的对比</b>。
          这可以是明暗对比（焦点最亮或最暗）、色彩对比（焦点使用周围互补的颜色）、
          细节对比（焦点刻画最精细，周围逐渐模糊）、甚至是风格对比（焦点使用与画面其他部分不同的笔触）。
          人眼天生被差异吸引——在一片灰色中，一点红色会立即抓住注意力。
        </p>

        <h4 className="lesson-h4">通过隔离创造焦点</h4>
        <p className="lesson-paragraph">
          <span className="term">隔离<span className="term-en">Isolation</span></span>是将一个元素从群组中分离出来。
          当一群人朝同一方向走，只有一个人面朝相反方向站着——那个人就成了焦点。
          在构图中，这意味着将主体放在与其他元素保持距离的位置，或者让主体成为画面中唯一"不合群"的元素。
        </p>

        <h4 className="lesson-h4">通过汇聚创造焦点</h4>
        <p className="lesson-paragraph">
          <span className="term">汇聚<span className="term-en">Convergence</span></span>利用线条、方向、视线等
          引导元素将观者的注意力"导航"到焦点。透视中的灭点就是一个天然的汇聚焦点——
          所有后退的线条都指向它。画家还可以通过人物的视线方向、手指的指向、光线的方向、
          甚至画面中河流和道路的走向来创造汇聚。达·芬奇的《最后的晚餐》中，
          所有透视线条和使徒的手势都汇聚于基督头部——这是汇聚法的教科书级应用。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F48%2FThe_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg%2F1280px-The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg"
            alt="达·芬奇 - 最后的晚餐"
          />
          <div className="artwork-caption">
            <div className="artwork-title">最后的晚餐 (The Last Supper)</div>
            <div className="artwork-meta">列奥纳多·达·芬奇 (Leonardo da Vinci) · 约1495–1498年 · 干壁画 · 米兰圣母感恩教堂</div>
            <div className="artwork-description">
              达·芬奇利用单点透视的灭点精确落在基督的头部，加上基督两侧对称排列的使徒群组、
              背后三扇窗户形成的三角光区——所有视觉引导线都指向同一个焦点。
              这是西方艺术史上将"汇聚"手法发挥到极致的经典案例。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">5.2 主次焦点的层级</h3>
        <p className="lesson-paragraph">
          一幅复杂的画面通常不止一个焦点。理想的构图包含一个<b>主焦点</b>（Primary Focal Point）、
          一到两个<b>次焦点</b>（Secondary Focal Point）、以及若干<b>辅助焦点</b>（Tertiary Focal Point）。
          主焦点是观者第一眼看到的地方，次焦点是眼睛离开主焦点后自然到达的第二站，
          辅助焦点则散布在画面各处，维持观者的探索兴趣。
        </p>
        <p className="lesson-paragraph">
          这些焦点之间应该形成一条<b>视觉路径</b>——引导观者的眼睛在画面中做一次"旅行"：
          从主焦点出发，经过次焦点和辅助焦点，最终回到主焦点。这种循环路径让观者愿意在画前
          久久驻足。许多大师会有意识地将焦点排列成三角形、S曲线或圆形路径。
        </p>

        <h3 className="lesson-subsection-title">5.3 避免焦点冲突</h3>
        <p className="lesson-paragraph">
          初学者最常犯的构图错误之一是创造了两个同样强烈的焦点——它们争夺观者的注意力，
          导致画面感觉"分裂"。就像一个舞台上同时有两个聚光灯照着两个人在说话——
          观众不知道该看谁。解决方法很简单：<b>确保一个焦点始终明显强于另一个</b>。
          可以通过减弱次焦点的对比度、缩小其面积、或将其推向更远的空间层次来实现。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 实用检查法</div>
          <p>
            完成一幅画后，尝试<b>眯起眼睛</b>看它——眯眼会过滤掉细节，只留下最基本的明暗和色块关系。
            此时，如果你的视线能清晰地被吸引到一个主要区域，说明你的焦点是成功的。
            如果视线在两个区域之间犹豫不决，就需要弱化其中一个。
          </p>
        </div>

        {/* ================================================================
            SECTION 6: 疏密与虚实
            ================================================================ */}
        <h2 className="lesson-section-title">六、疏密与虚实</h2>

        <p className="lesson-paragraph">
          <span className="term">疏密<span className="term-en">Sparse &amp; Dense</span></span>与
          <span className="term">虚实<span className="term-en">Empty &amp; Full</span></span>是中国传统画论中
          极为重要的构图概念，它们与西方的正负空间理论有相通之处，但又带有浓厚的东方哲学意蕴。
          理解这对概念，不仅有助于欣赏中国画，更能为你的西方绘画实践注入一种独特的"呼吸感"。
        </p>

        <h3 className="lesson-subsection-title">6.1 疏密——画面的节奏与呼吸</h3>
        <p className="lesson-paragraph">
          中国画论中有一句著名的原则："<b>疏可跑马，密不透风</b>"——意思是画面中疏朗的地方应该足够开阔，
          可以在其中驰骋奔马；而稠密的地方应该足够紧凑，连一丝风都透不过去。
          这听起来像是要求极端的对比，而实际上它强调的是<b>疏与密的对比关系要足够鲜明</b>，
          不能模棱两可、不疏不密。
        </p>
        <p className="lesson-paragraph">
          在实践中，"疏"指的是画面中笔墨稀少、留白较多的区域；"密"指的是笔墨集中、细节丰富的区域。
          疏的区域给观者的眼睛以<b>休息</b>的空间，密的区域则提供<b>丰富的信息和视觉兴趣</b>。
          二者的交替就像呼吸——吸气（密）与呼气（疏）的节奏。一幅好画必须有这种节奏：
          如果通篇密不透风，观者会感到窒息；如果通篇空旷稀疏，观者则觉得寡淡。
        </p>

        <blockquote className="lesson-quote">
          <p>疏可跑马，密不透风；疏中有密，密中有疏。</p>
          <div className="lesson-quote-source">—— 邓石如（清代书法家）</div>
        </blockquote>

        <h3 className="lesson-subsection-title">6.2 虚实——有与无的辩证</h3>
        <p className="lesson-paragraph">
          如果说疏密关注的是"多与少"，那么<b>虚实</b>关注的是"有与无"——一个更深层的哲学命题。
          "实"指的是画面中实际描绘的物象——山石、树木、人物、建筑；
          "虚"指的是未被描绘但同样承载意义的空间——留白、雾气、水面、天空。
          中国画中最精妙的部分，往往不在笔墨所到之处，而在笔墨未到之处。
        </p>
        <p className="lesson-paragraph">
          这一观念植根于道家哲学。老子曰："<b>三十辐，共一毂，当其无，有车之用</b>"——
          车轮的功用恰恰在于中间空无一物的轮毂。同理，一幅画的灵魂往往藏在留白之中：
          一片留白可以是云雾缭绕的山间、浩渺无际的江面、或者时间流逝的暗示——
          它的意义由观者的想象来填充，因此具有无限的表现力。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F0%2F07%2F%25E9%25A9%25AC%25E8%25BF%259C_%25E5%25AF%2592%25E6%25B1%259F%25E7%258B%25AC%25E9%2592%2593%25E5%259B%25BE.jpg"
            alt="马远 - 寒江独钓图"
          />
          <div className="artwork-caption">
            <div className="artwork-title">寒江独钓图</div>
            <div className="artwork-meta">马远 · 南宋 · 绢本水墨 · 东京国立博物馆</div>
            <div className="artwork-description">
              这幅画是"虚实"概念的最高典范。画面上方和下方几乎全部留白，仅在中央偏下处画了一叶扁舟
              和一个垂钓的渔翁。大面积的"虚"（留白）反而比任何精工描绘都更有力地传达了
              寒江的空旷、孤寂和辽远——"此处无墨胜有墨"。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">6.3 与西方正负空间的比较</h3>
        <p className="lesson-paragraph">
          西方设计理论中的<span className="term">正空间<span className="term-en">Positive Space</span></span>和
          <span className="term">负空间<span className="term-en">Negative Space</span></span>与中国画的虚实有相通之处：
          正空间对应"实"（被物象占据的区域），负空间对应"虚"（物象周围的空白区域）。
          但二者有一个微妙的差异：西方的正负空间概念更偏重于<b>形式和构成</b>——
          负空间本身也是一种形状，需要被有意识地设计；而中国画的虚实更偏重于<b>意境和哲学</b>——
          "虚"不仅仅是形状，更是一种精神空间、一种"气"的流动。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>概念</th>
                <th>中国画论</th>
                <th>西方设计理论</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>核心术语</b></td>
                <td>虚 / 实、疏 / 密、留白</td>
                <td>Negative / Positive Space</td>
              </tr>
              <tr>
                <td><b>哲学根基</b></td>
                <td>道家"有无相生"、禅宗"空即是色"</td>
                <td>格式塔"图底关系"</td>
              </tr>
              <tr>
                <td><b>对"空"的态度</b></td>
                <td>空白即意境，留白本身承载情感与叙事</td>
                <td>负空间是形状，需要被设计</td>
              </tr>
              <tr>
                <td><b>典型手法</b></td>
                <td>以少胜多、计白当黑</td>
                <td>图底反转、形状对比</td>
              </tr>
              <tr>
                <td><b>代表作品</b></td>
                <td>马远《寒江独钓》、八大山人花鸟</td>
                <td>鲁宾之杯、埃舍尔镶嵌画</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">🎨 练习建议</div>
          <p>
            在你的下一幅画中，有意识地留出至少占画面总面积 1/4 到 1/3 的"呼吸空间"——
            不要急于用笔墨填满每一个角落。记住：<b>留白不是偷懒，而是最高级的构图决策</b>。
            一个精心设计的空白区域，其表现力可能超过任何精工细作的细节。
          </p>
        </div>

        {/* ================================================================
            SECTION 7: 比例与尺度
            ================================================================ */}
        <h2 className="lesson-section-title">七、比例与尺度 (Proportion &amp; Scale)</h2>

        <p className="lesson-paragraph">
          <span className="term">比例<span className="term-en">Proportion</span></span>是指
          一个物体各部分之间、或者画面中不同元素之间的<b>大小关系</b>。
          <span className="term">尺度<span className="term-en">Scale</span></span>则涉及物体相对于
          人体或环境参照物的<b>绝对大小感</b>。比例是内在的关系，尺度是外在的参照。
          二者共同影响着画面传达的意义——写实的比例传递真实感，
          夸张的比例则可以传递情感、权力关系、甚至幽默。
        </p>

        <h3 className="lesson-subsection-title">7.1 人体比例在艺术史中的演变</h3>
        <p className="lesson-paragraph">
          人体比例是艺术史上被研究得最透彻的主题之一。<b>古埃及</b>使用一种严格的网格系统来确定人体比例：
          人体被分为18个等分格子，拳头到肘部为一个固定单位。<b>古希腊</b>雕塑家
          <span className="term">波利克里托斯<span className="term-en">Polykleitos</span></span>在公元前5世纪
          创造了著名的<em>Canon</em>（法则），确立了以头部高度为基本单位的7.5头身比例标准，
          这一标准后来成为西方人体美学的基石。
        </p>
        <p className="lesson-paragraph">
          文艺复兴时期，<b>达·芬奇</b>的
          <span className="term">维特鲁威人<span className="term-en">Vitruvian Man</span></span>将罗马建筑师
          维特鲁威的人体理想比例可视化，展示了人体在圆形和方形中的完美几何关系。
          达·芬奇认为人体是宇宙和谐秩序的微缩体现——这是文艺复兴人文主义的核心信条之一。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F2%2F22%2FDa_Vinci_Vitruve_Luc_Viatour.jpg%2F800px-Da_Vinci_Vitruve_Luc_Viatour.jpg"
            alt="达·芬奇 - 维特鲁威人"
          />
          <div className="artwork-caption">
            <div className="artwork-title">维特鲁威人 (Vitruvian Man)</div>
            <div className="artwork-meta">列奥纳多·达·芬奇 · 约1490年 · 纸本墨笔 · 威尼斯学院美术馆</div>
            <div className="artwork-description">
              达·芬奇根据维特鲁威的理论绘制了这幅著名的素描，展示了理想人体如何同时内接于圆形和正方形。
              双臂展开的宽度等于身高，肚脐是圆形的圆心——这些比例关系体现了文艺复兴对人体作为
              "宇宙缩影"的信仰。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">7.2 等级尺度——中世纪的权力比例</h3>
        <p className="lesson-paragraph">
          在中世纪欧洲艺术中，人物的大小并不取决于物理距离或真实体型，
          而取决于其<span className="term">社会或精神地位<span className="term-en">Hierarchical Scale</span></span>。
          基督和圣母总是被画得最大，国王和主教次之，普通人和侍从最小——
          即使他们站在同一排。这种"等级尺度"在今天看来似乎"不对"，
          但在中世纪的视觉语境中，它是一种完全被接受的叙事工具：大小即重要性。
        </p>
        <p className="lesson-paragraph">
          有趣的是，这种手法在现代设计中以一种新的面貌回归。海报和杂志版式中，
          主标题远大于正文、主角照片远大于配角——这本质上就是等级尺度的现代应用。
          它提醒我们：<b>比例不仅是几何关系，更是意义关系</b>。
        </p>

        <h3 className="lesson-subsection-title">7.3 刻意的变形——为表达而扭曲比例</h3>
        <p className="lesson-paragraph">
          20世纪以来，越来越多的艺术家有意打破"正确的"比例来传达特定的情感或观念。
          <b>莫迪利亚尼</b>（Amedeo Modigliani）将他笔下的人物——尤其是脖颈和面部——拉长到不合常理的比例，
          创造出一种忧郁、高贵而脆弱的美。<b>埃尔·格列柯</b>（El Greco）在16世纪就已经
          将人物的身体拉长到10头身甚至更多，赋予画面一种神秘的宗教升华感。
        </p>

        <div className="artwork-grid">
          <div className="artwork-example">
            <ArtworkImage
              src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F9%2F9d%2FAmedeo_Modigliani_-_Jeanne_H%25C3%25A9buterne_au_chapeau.jpg%2F800px-Amedeo_Modigliani_-_Jeanne_H%25C3%25A9buterne_au_chapeau.jpg"
              alt="莫迪利亚尼 - 戴帽的珍妮"
            />
            <div className="artwork-caption">
              <div className="artwork-title">戴帽的珍妮·埃比泰尔纳</div>
              <div className="artwork-meta">莫迪利亚尼 · 1917年 · 布面油画 · 私人收藏</div>
              <div className="artwork-description">
                标志性的拉长脖颈与杏仁形空洞眼睛。莫迪利亚尼将人体比例的"失真"
                转化为一种独特的美学语言，传达出忧郁与高贵交织的情绪。
              </div>
            </div>
          </div>
          <div className="artwork-example">
            <ArtworkImage
              src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F1%2F13%2FEl_Greco_-_The_Vision_of_Saint_John_%25281608-1614%2529.jpg%2F800px-El_Greco_-_The_Vision_of_Saint_John_%25281608-1614%2529.jpg"
              alt="埃尔·格列柯 - 圣约翰的幻象"
            />
            <div className="artwork-caption">
              <div className="artwork-title">揭开第五封印 (The Vision of Saint John)</div>
              <div className="artwork-meta">埃尔·格列柯 (El Greco) · 约1608–1614年 · 布面油画 · 纽约大都会博物馆</div>
              <div className="artwork-description">
                格列柯笔下的人物比例极度拉长，身体仿佛火焰般向上升腾。
                这种变形并非技术缺陷，而是有意为之——它创造了一种超越肉体的灵性感受，
                直接启发了20世纪的表现主义运动。
              </div>
            </div>
          </div>
        </div>

        <div className="lesson-info-box">
          <p><b>关键认知</b></p>
          <p>
            比例的"正确"与"错误"是相对于语境的。在写实肖像中，比例失真会被视为失误；
            但在表现主义或漫画中，比例变形是核心表达手段。<b>重要的不是比例是否"对"，
            而是变形是否有意图、是否服务于整体表达。</b>无意识的比例失误和有意识的比例变形，
            二者之间的区别就是业余与专业的分水岭。
          </p>
        </div>

        {/* ================================================================
            SECTION 8: 中国画论中的构图思想
            ================================================================ */}
        <h2 className="lesson-section-title">八、中国画论中的构图思想</h2>

        <p className="lesson-paragraph">
          中国是世界上最早系统化讨论绘画理论的文明之一。早在南朝齐梁时期（约5世纪），
          画家<b>谢赫</b>就在其著作《古画品录》中提出了影响中国绑画一千五百年的
          <span className="term">六法<span className="term-en">Six Principles</span></span>。
          这些原则不仅是技法标准，更是一套完整的美学哲学——它们关注的不仅是"怎样画"，
          更是"为什么画"和"画的最高境界是什么"。
        </p>

        <h3 className="lesson-subsection-title">8.1 谢赫六法</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>序号</th>
                <th>原文</th>
                <th>释义</th>
                <th>对应西方概念</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>一</b></td>
                <td>气韵生动</td>
                <td>作品应具有生命力和精神气质，而非死板的再现</td>
                <td>Vitality, Expressiveness</td>
              </tr>
              <tr>
                <td><b>二</b></td>
                <td>骨法用笔</td>
                <td>用笔应有力度和结构感，线条见骨力</td>
                <td>Structural Brushwork</td>
              </tr>
              <tr>
                <td><b>三</b></td>
                <td>应物象形</td>
                <td>描绘物象应忠实于其基本形态</td>
                <td>Representation, Likeness</td>
              </tr>
              <tr>
                <td><b>四</b></td>
                <td>随类赋彩</td>
                <td>根据物象的类别施以适当的色彩</td>
                <td>Color Application</td>
              </tr>
              <tr>
                <td><b>五</b></td>
                <td>经营位置</td>
                <td>精心安排画面中各元素的位置——即构图</td>
                <td>Composition, Layout</td>
              </tr>
              <tr>
                <td><b>六</b></td>
                <td>传移模写</td>
                <td>通过临摹学习前人技法，传承传统</td>
                <td>Copying &amp; Learning from Masters</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">8.2 经营位置——中国式构图论</h3>
        <p className="lesson-paragraph">
          六法中的第五条"<b>经营位置</b>"直接对应西方的"构图"概念，但其内涵更为丰富。
          "经营"二字暗示这不是随性的安排，而是深思熟虑的<b>战略性布局</b>——
          就像一位将军在战场上部署兵力。唐代张彦远在《历代名画记》中将"经营位置"的重要性
          提到了很高的地位："经营位置，则画之总要。"——构图是绘画的总纲。
        </p>
        <p className="lesson-paragraph">
          中国画的构图有别于西方焦点透视下的构图。它不受限于一个固定视点，
          而是采用<b>游观的方式</b>——画家仿佛在山水间漫游，将不同视角、不同时间的所见
          融合在同一画面中。这种方式在长卷（如《清明上河图》）中体现得淋漓尽致：
          观者展开画卷，就像沿着河岸散步，所见的空间随卷轴的展开而流动。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F1%2F12%2FAlong_the_River_7-119-3.jpg%2F1920px-Along_the_River_7-119-3.jpg"
            alt="清明上河图（局部）"
          />
          <div className="artwork-caption">
            <div className="artwork-title">清明上河图（局部）</div>
            <div className="artwork-meta">张择端 · 北宋 · 绢本设色 · 北京故宫博物院</div>
            <div className="artwork-description">
              长卷形式是"经营位置"理念的极致体现。画家不使用单一灭点，而是采用移步换景的游观视角，
              将汴京从城外到城内的数里景象浓缩在一幅长卷中。观者的目光随卷轴展开而移动，
              每一段都有精心经营的疏密、虚实和故事焦点。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.3 气韵生动——中国画的最高追求</h3>
        <p className="lesson-paragraph">
          谢赫将"<b>气韵生动</b>"列为六法之首，这个排序本身就传达了深刻的美学立场：
          在所有绘画品质中，<b>生命力和精神气质</b>是最重要的，高于技法、高于形似、高于色彩。
          "气"指的是宇宙间流动的生命能量，"韵"指的是和谐而有节奏的表现，
          "生动"则是栩栩如生、充满活力。合在一起，"气韵生动"要求一幅画不仅要"画得像"，
          更要"画得活"——让观者感到画面中有一股气在流动，有一种生命在呼吸。
        </p>
        <p className="lesson-paragraph">
          这一标准深深影响了中国画的价值观。在中国传统品评体系中，一幅技法精湛但气韵死板的画，
          评价往往不如一幅笔墨粗放但气韵横生的作品。这与西方在相当长历史时期内
          以"逼真度"为最高标准的传统形成了有趣的对比。
        </p>

        <blockquote className="lesson-quote">
          <p>论画以形似，见与儿童邻。</p>
          <div className="lesson-quote-source">—— 苏轼（北宋）</div>
        </blockquote>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F1%2F1a%2FGuo_Xi_-_Early_Spring_%2528large%2529.jpg%2F800px-Guo_Xi_-_Early_Spring_%2528large%2529.jpg"
            alt="郭熙 - 早春图"
          />
          <div className="artwork-caption">
            <div className="artwork-title">早春图</div>
            <div className="artwork-meta">郭熙 · 北宋 · 1072年 · 绢本水墨淡设色 · 台北故宫博物院</div>
            <div className="artwork-description">
              这幅巨幅山水画被认为是"气韵生动"的教科书级范例。山石仿佛在呼吸，雾气仿佛在流动，
              整幅画面充满了春天万物复苏的生命力。郭熙在《林泉高致》中提出"三远法"
              （高远、深远、平远），进一步丰富了中国画的空间构图理论。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.4 笔墨当随时代</h3>
        <p className="lesson-paragraph">
          清代画僧<b>石涛</b>提出的"<b>笔墨当随时代</b>"是中国画论中最具革新精神的命题之一。
          他反对一味模仿古人，主张画家应该根据自己所处时代的审美和感受来发展新的笔墨语言。
          这一主张在当时是相当激进的——清初画坛主流是"四王"（王时敏、王鉴、王翚、王原祁）
          倡导的摹古路线，石涛的主张相当于宣称"每一代画家都应该创造自己的传统"。
        </p>
        <p className="lesson-paragraph">
          "笔墨当随时代"这句话的现代意义在于提醒我们：<b>设计原理不是不变的教条，
          而是不断演化的认知框架</b>。古典时期的比例法则、文艺复兴的透视规则、
          包豪斯的功能主义——每一套原理都是特定时代的产物。
          理解原理的核心精神比死记具体规则更重要。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ff7%2FShitao-autoportrait.jpg%2F800px-Shitao-autoportrait.jpg"
            alt="石涛自画像"
          />
          <div className="artwork-caption">
            <div className="artwork-title">石涛自画像</div>
            <div className="artwork-meta">石涛（原济）· 清代 · 纸本水墨</div>
            <div className="artwork-description">
              石涛主张"搜尽奇峰打草稿"——亲身游历自然，用自己的眼睛观察，而非局限于古人的程式。
              他的画风纵横恣肆、不拘一格，与正统画派形成鲜明对照。
              "一画论"是他对构图和笔墨的哲学总结：万物始于一笔，一笔中包含一切可能。
            </div>
          </div>
        </div>

        <blockquote className="lesson-quote">
          <p>古之须眉不能生在我之面目，古之肺腑不能安入我之腹肠。我自发我之肺腑，揭我之须眉。</p>
          <div className="lesson-quote-source">—— 石涛《苦瓜和尚画语录》</div>
        </blockquote>

        {/* ================================================================
            Conclusion
            ================================================================ */}
        <h2 className="lesson-section-title">本章小结</h2>

        <p className="lesson-paragraph">
          视觉设计原理是连接"技法"与"表达"的桥梁。通过本章的学习，我们系统梳理了七个核心概念：
        </p>

        <ol className="lesson-list">
          <li><b>节奏与韵律</b>：通过重复、交替、渐变和流动来创造视觉"拍子"，引导观者的眼睛在画面中移动。</li>
          <li><b>对比</b>：利用差异（明暗、色彩、大小、质感、形状）来创造视觉兴趣、建立层次和引导视线。</li>
          <li><b>统一与多样</b>：在整体感和变化性之间寻找平衡——统一防止混乱，多样防止单调。</li>
          <li><b>主次关系与视觉重心</b>：通过对比、隔离和汇聚创造焦点层级，引导观者进行一场视觉旅行。</li>
          <li><b>疏密与虚实</b>：中国画论中对空间关系的深刻思考——留白不是空无，而是充满可能性的意境空间。</li>
          <li><b>比例与尺度</b>：从古典的理想比例到现代的刻意变形，比例是意义的载体。</li>
          <li><b>中国画论中的构图思想</b>：谢赫六法、气韵生动、经营位置——东方美学为构图理论注入了独特的哲学维度。</li>
        </ol>

        <div className="lesson-info-box">
          <p><b>学以致用</b></p>
          <p>
            去美术馆或在线画廊中选择三幅你喜欢的画。对于每一幅画，尝试分析：
            ① 画家使用了哪种类型的节奏？② 最强的对比发生在哪里？③ 视觉焦点在哪里，是怎么创造的？
            ④ 哪里是"密"、哪里是"疏"？⑤ 有没有刻意的比例变形？
            用本章学到的语言来"阅读"一幅画，你会发现自己的观看方式已经发生了根本的改变。
          </p>
        </div>

        <blockquote className="lesson-quote">
          <p>
            好的构图是你看一幅画时能感受到的最强烈的东西。
            它比色彩、比主题更先到达你的意识。
          </p>
          <div className="lesson-quote-source">—— 亨利·马蒂斯 (Henri Matisse)</div>
        </blockquote>

      </div>
    </div>
  );
};
