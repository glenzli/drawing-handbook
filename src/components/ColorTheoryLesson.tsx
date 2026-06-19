import React from 'react';
import { ColorWheel } from './ColorWheel';
import { ColorMixer } from './ColorMixer';
import { ArtworkImage } from './ArtworkImage';

export const ColorTheoryLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">色彩理论</h1>
        <div className="lesson-title-en">Color Theory — The Language of Light and Pigment</div>

        <p className="lesson-paragraph">
          色彩是绘画中最直观、最感性的视觉元素。一幅画的色彩可以在观者意识到构图或主题之前，
          就已经触发强烈的情感反应。从洞穴壁画中的赭石与炭黑，到莫奈花园中流动的紫与橙，
          人类对色彩的探索贯穿整个文明史。本章将系统梳理色彩理论的核心知识——从物理光学的基本原理，
          到画家调色板上的实用技巧，帮助你建立完整的色彩认知体系。
        </p>

        <blockquote className="lesson-quote">
          <p>色彩是键盘，眼睛是锤子，灵魂是一架拥有许多琴弦的钢琴。艺术家是手，通过弹奏这个或那个键，让灵魂产生有目的的振动。</p>
          <div className="lesson-quote-source">—— 瓦西里·康定斯基 (Wassily Kandinsky)，《论艺术中的精神》</div>
        </blockquote>

        {/* ==================== 1. 色彩的本质 ==================== */}
        <h2 className="lesson-section-title">一、色彩的本质 (The Nature of Color)</h2>

        <h3 className="lesson-subsection-title">1.1 牛顿的棱镜实验</h3>
        <p className="lesson-paragraph">
          1666年，年仅23岁的<b>艾萨克·牛顿</b>（Isaac Newton）在剑桥的暗室中进行了一个改变人类色彩认知的实验：
          他让一束白色阳光通过一个三角形玻璃棱镜，在对面墙上投射出了一条美丽的彩虹——
          <span className="term">光谱<span className="term-en">Spectrum</span></span>。
          这条光谱从红色渐变到紫色，包含了我们今天所知的七种基本可见光色：
          <b>红、橙、黄、绿、蓝、靛、紫</b>。
        </p>
        <p className="lesson-paragraph">
          牛顿的伟大发现在于：<b>白光并非"纯色"，而是所有可见颜色的混合</b>。他进一步用第二块棱镜将分散的彩虹重新聚合为白光，
          证明了分解与合成的可逆性。这个实验奠定了现代色彩科学的基础，也第一次将色彩从神秘的主观体验
          拉入了可以量化研究的物理领域。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Ff%2Ff5%2FLight_dispersion_conceptual_waves.gif"
            alt="白光通过棱镜分散为光谱"
          />
          <div className="artwork-caption">
            <div className="artwork-title">光的色散示意</div>
            <div className="artwork-meta">白光经三棱镜折射后分解为可见光谱</div>
            <div className="artwork-description">
              不同波长的光在玻璃中折射率不同——红光折射角最小，紫光最大——因此白光被"展开"为连续的彩虹色带。
              这正是牛顿 1666 年在剑桥大学实验室中观察到的现象。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">1.2 电磁波谱与可见光</h3>
        <p className="lesson-paragraph">
          我们所说的"色彩"，在物理上是<span className="term">电磁波谱<span className="term-en">Electromagnetic Spectrum</span></span>中
          极为狭窄的一个频段：波长大约在 <b>380 纳米（紫色）到 700 纳米（红色）</b>之间。
          低于 380nm 的是紫外线，高于 700nm 的是红外线——它们确实存在，但超出了人眼的感知范围。
          因此，色彩并非物体的固有属性，而是<b>光、物体表面与人眼三者交互作用的结果</b>。
        </p>

        <div className="lesson-info-box">
          <p><b>关键概念：色彩的三要素</b></p>
          <p>色彩的产生需要同时满足三个条件：<b>光源</b>（提供电磁辐射）、<b>物体</b>（选择性吸收和反射特定波长）、<b>观察者</b>（眼睛和大脑对信号的解读）。改变其中任何一个要素，感知到的色彩都会改变。这就是为什么同一件衣服在日光和荧光灯下看起来颜色不同——即所谓的<b>同色异谱</b>（Metamerism）现象。</p>
        </div>

        <h3 className="lesson-subsection-title">1.3 人眼如何感知色彩</h3>
        <p className="lesson-paragraph">
          人眼视网膜上有两类感光细胞：<b>视杆细胞</b>（Rod cells）负责暗光下的明暗感知，
          <b>视锥细胞</b>（Cone cells）则负责色彩辨识。视锥细胞分为三种类型：
        </p>
        <ul className="lesson-list">
          <li><b>L 型（Long）</b>：对长波长光敏感，主要感知<b>红色</b>区域（峰值约 564nm）</li>
          <li><b>M 型（Medium）</b>：对中波长光敏感，主要感知<b>绿色</b>区域（峰值约 534nm）</li>
          <li><b>S 型（Short）</b>：对短波长光敏感，主要感知<b>蓝色</b>区域（峰值约 420nm）</li>
        </ul>
        <p className="lesson-paragraph">
          三种视锥细胞的不同激活组合，让我们的大脑"计算"出千变万化的色彩。这也是为什么
          <span className="term">三原色<span className="term-en">Trichromacy</span></span>理论能够成立——
          用三种基色就可以模拟出人眼可感知的大部分颜色。
        </p>

        <h3 className="lesson-subsection-title">1.4 加色混合与减色混合</h3>
        <p className="lesson-paragraph">
          理解色彩混合有两个截然不同的模型，这是初学者最容易混淆的概念：
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>特征</th>
                <th>加色混合 (Additive)</th>
                <th>减色混合 (Subtractive)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>原理</b></td>
                <td>不同色光叠加，能量累加</td>
                <td>颜料吸收部分波长，反射剩余光</td>
              </tr>
              <tr>
                <td><b>三原色</b></td>
                <td>红 (R)、绿 (G)、蓝 (B)</td>
                <td>青 (C)、品红 (M)、黄 (Y)</td>
              </tr>
              <tr>
                <td><b>全部混合</b></td>
                <td>白色（所有光叠加）</td>
                <td>黑色（所有光被吸收）</td>
              </tr>
              <tr>
                <td><b>应用场景</b></td>
                <td>屏幕、投影、舞台灯光</td>
                <td>绘画颜料、印刷油墨</td>
              </tr>
              <tr>
                <td><b>混合后亮度</b></td>
                <td>越混越亮</td>
                <td>越混越暗</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 画家须知</div>
          <p>作为画家，你使用的是<b>减色混合</b>模型。这意味着每多混入一种颜色，混合色就会变得更暗、更灰——因为更多的光被颜料吸收了。这就是为什么过度混色会导致画面发灰、发脏（俗称"画泥了"）。理解这一点后，你会开始珍惜"少即是多"的调色原则。</p>
        </div>

        {/* ==================== 2. 色彩三属性 ==================== */}
        <h2 className="lesson-section-title">二、色彩三属性 (The Three Properties of Color)</h2>

        <p className="lesson-paragraph">
          任何一种你能看到的颜色，都可以用三个独立的维度来精确描述。掌握这三个维度，
          就如同拥有了一套色彩的"坐标系统"——你可以准确定位、命名和操控任何色彩。
        </p>

        <h3 className="lesson-subsection-title">2.1 色相 (Hue)</h3>
        <p className="lesson-paragraph">
          <span className="term">色相<span className="term-en">Hue</span></span>是色彩最基本的特征，
          指的是一个颜色在<b>色轮上的位置</b>——即我们日常所说的"红色"、"蓝色"、"黄色"等颜色名称。
          色相是区分不同颜色的第一要素。在色轮上，色相以<b>角度</b>表示：红色约在 0°，
          黄色约在 60°，绿色约在 120°，青色约在 180°，蓝色约在 240°，品红约在 300°。
        </p>
        <p className="lesson-paragraph">
          色相与光的波长直接相关：长波长对应红色端，短波长对应紫色端。但色轮是一个<b>人为构造</b>的闭环——
          将光谱的两端（红与紫）用品红色连接起来，形成连续的圆环。自然界的光谱是线性的，
          但色轮的环形结构更符合人类感知色彩关系的方式。
        </p>

        <h3 className="lesson-subsection-title">2.2 明度 (Value / Brightness)</h3>
        <p className="lesson-paragraph">
          <span className="term">明度<span className="term-en">Value</span></span>描述一种颜色的<b>明暗程度</b>——
          从纯黑到纯白之间的位置。明度是色彩中最具"结构性"的属性：
          即使完全去除色相和饱和度（转为灰度），一幅好的画作依然能通过明度变化传达出完整的形体和空间。
        </p>
        <p className="lesson-paragraph">
          不同色相的<b>固有明度</b>并不相同。纯黄色是所有色相中明度最高的，而纯紫色的明度最低。
          这意味着当你试图让黄色和紫色达到相同明度时，黄色必须大幅加暗，紫色必须大幅提亮——
          这会极大改变它们的色彩感受。理解固有明度差异，是避免配色"不和谐"的关键之一。
        </p>

        <h3 className="lesson-subsection-title">2.3 纯度 / 饱和度 (Saturation / Chroma)</h3>
        <p className="lesson-paragraph">
          <span className="term">纯度<span className="term-en">Saturation</span></span>（也称
          <span className="term">彩度<span className="term-en">Chroma</span></span>）描述一种颜色的
          <b>鲜艳程度</b>——从灰色到最纯粹的色相之间的位置。高纯度的颜色鲜艳夺目，低纯度的颜色趋近灰色。
          自然界中极少出现高纯度的色彩；我们看到的大部分颜色都是被"灰化"的——也就是降低了纯度的。
        </p>
        <p className="lesson-paragraph">
          降低纯度有三种方式：<b>加白（Tint）</b>——使颜色变浅变粉；<b>加黑（Shade）</b>——使颜色变深变暗；
          <b>加灰或加互补色（Tone）</b>——使颜色变得柔和沉稳。大师们极少使用"出管即用"的高饱和颜料，
          而是通过精妙的调配创造出微妙的中间调。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>属性</th>
                <th>定义</th>
                <th>变化范围</th>
                <th>对情绪的影响</th>
                <th>绘画提示</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>色相 Hue</b></td>
                <td>颜色的类别（红/蓝/绿…）</td>
                <td>0° – 360°</td>
                <td>决定色彩的基本性格：暖/冷、前进/后退</td>
                <td>限制色相数量可增强画面统一性</td>
              </tr>
              <tr>
                <td><b>明度 Value</b></td>
                <td>颜色的明暗深浅</td>
                <td>0%（黑）– 100%（白）</td>
                <td>高明度 → 轻快明朗；低明度 → 沉重深沉</td>
                <td>明度是最重要的结构元素，先画明度再加色彩</td>
              </tr>
              <tr>
                <td><b>纯度 Saturation</b></td>
                <td>颜色的鲜艳 vs 灰暗</td>
                <td>0%（灰）– 100%（纯色）</td>
                <td>高纯度 → 兴奋活力；低纯度 → 优雅含蓄</td>
                <td>在灰调中放一小块高纯度色会格外醒目</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">2.4 孟塞尔色彩系统</h3>
        <p className="lesson-paragraph">
          <span className="term">孟塞尔色彩系统<span className="term-en">Munsell Color System</span></span>
          是画家最应了解的色彩分类体系。它由美国艺术教育家<b>阿尔伯特·孟塞尔</b>（Albert H. Munsell）于 1905 年提出，
          将色彩组织为一个三维色彩空间：垂直轴表示<b>明度</b>（Value），水平距离表示<b>彩度</b>（Chroma），
          圆周方向表示<b>色相</b>（Hue）。与其他色彩模型不同，孟塞尔系统基于<b>人眼感知的均匀性</b>——
          每一步的色彩变化在视觉上是等距的，这使它特别适合艺术创作中的色彩分析。
        </p>

        {/* ==================== 3. 色轮 ==================== */}
        <h2 className="lesson-section-title">三、色轮 (The Color Wheel)</h2>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/color_wheel_diagram.png"
            alt="12色色轮"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">12 色色轮：3 原色（Primary）+ 3 间色（Secondary）+ 6 复色（Tertiary）</div>
        </div>

        <h3 className="lesson-subsection-title">3.1 色轮的历史演变</h3>
        <p className="lesson-paragraph">
          色轮的历史与色彩理论的发展密不可分：
        </p>
        <ul className="lesson-list">
          <li><b>牛顿 (1704)</b>：第一个将光谱弯成圆环的人，在《光学》中发表了七色色轮。</li>
          <li><b>歌德 (1810)</b>：在《色彩论》中提出了基于感知的六色色轮，强调互补色的对立统一，并探讨色彩的心理效应。</li>
          <li><b>谢弗勒尔 (1839)</b>：法国化学家，发现了<em>色彩同时对比</em>定律，深刻影响了印象派画家。</li>
          <li><b>伊顿 (1961)</b>：包豪斯教师约翰内斯·伊顿 (Johannes Itten) 创建了著名的 12 色色轮和七种色彩对比理论，至今仍是艺术教育的基础。</li>
          <li><b>孟塞尔 (1905)</b>：将色轮扩展为三维色彩空间（色相、明度、彩度），是现代色彩科学的重要基石。</li>
        </ul>

        <h3 className="lesson-subsection-title">3.2 原色、二次色与三次色</h3>
        <h4 className="lesson-h4">三原色 (Primary Colors)</h4>
        <p className="lesson-paragraph">
          <span className="term">三原色<span className="term-en">Primary Colors</span></span>是不能通过混合其他颜色得到的基础色。
          传统艺术教育使用 <b>RYB 体系</b>——红 (Red)、黄 (Yellow)、蓝 (Blue)；
          而现代色彩科学和印刷行业使用更精确的 <b>CMY 体系</b>——青 (Cyan)、品红 (Magenta)、黄 (Yellow)。
          CMY 体系能混合出更广的色域，但 RYB 体系因为历史悠久且直觉性强，在绑画教学中仍广泛使用。
        </p>

        <h4 className="lesson-h4">二次色 (Secondary Colors)</h4>
        <p className="lesson-paragraph">
          两种原色等量混合产生<span className="term">二次色<span className="term-en">Secondary Colors</span></span>。
          在 RYB 体系中：红 + 黄 = <b>橙</b>；黄 + 蓝 = <b>绿</b>；蓝 + 红 = <b>紫</b>。
          三个二次色在色轮上位于各自两个母色之间。
        </p>

        <h4 className="lesson-h4">三次色 (Tertiary Colors)</h4>
        <p className="lesson-paragraph">
          一种原色与相邻的一种二次色混合，产生<span className="term">三次色<span className="term-en">Tertiary Colors</span></span>。
          例如：红 + 橙 = 红橙；黄 + 绿 = 黄绿；蓝 + 紫 = 蓝紫。这样就得到了完整的
          <b>12 色色轮</b>——3 个原色 + 3 个二次色 + 6 个三次色。这 12 个色相是理解一切色彩关系的起点。
        </p>

        <div className="lesson-info-box">
          <p><b>12 色色轮的构成</b></p>
          <p>按顺时针排列（从红色开始）：红 → 红橙 → 橙 → 黄橙 → 黄 → 黄绿 → 绿 → 蓝绿 → 蓝 → 蓝紫 → 紫 → 红紫。记住这个顺序，就掌握了所有色彩关系计算的基础。</p>
        </div>

        {/* === COLOR WHEEL INTERACTIVE COMPONENT === */}
        <ColorWheel />

        {/* ==================== 4. 色彩关系 ==================== */}
        <h2 className="lesson-section-title">四、色彩关系 (Color Relationships / Harmony)</h2>

        <p className="lesson-paragraph">
          色彩之间的关系取决于它们在色轮上的<b>相对位置</b>。不同的位置关系产生不同的视觉效果和情感氛围。
          掌握这些关系，就像掌握了音乐中的和弦——你可以有意识地"编排"画面的色彩旋律。
          试着在上方的色轮工具中点击不同的色彩关系按钮，直观地感受每种搭配。
        </p>

        <h3 className="lesson-subsection-title">4.1 互补色 (Complementary)</h3>
        <p className="lesson-paragraph">
          <span className="term">互补色<span className="term-en">Complementary Colors</span></span>
          是色轮上<b>正对面</b>（180°）的两种颜色：红与绿、蓝与橙、黄与紫。
          互补色并置时产生最强烈的<b>视觉对比</b>——彼此衬托、相互激发，使双方都显得更加鲜艳。
          但大面积使用等量互补色会让画面过于刺激，甚至产生视觉振颤。
        </p>
        <p className="lesson-paragraph">
          解决方法是<b>不等量使用</b>——让一种颜色占主导，另一种作为点缀。梵高在《夜间咖啡馆》中
          大面积使用红与绿的互补对比，刻意制造不安与紧张的氛围。
        </p>

        <h3 className="lesson-subsection-title">4.2 类似色 (Analogous)</h3>
        <p className="lesson-paragraph">
          <span className="term">类似色<span className="term-en">Analogous Colors</span></span>
          是色轮上<b>相邻</b>的 2–4 种颜色（通常跨越 30°–90°）。例如黄色、黄绿、绿色。
          类似色搭配天然和谐、统一，给人舒适宁静的感觉。它广泛存在于自然界——
          秋天的黄橙红、海洋的蓝绿青、夕阳的橙红品红。
        </p>
        <p className="lesson-paragraph">
          类似色方案的风险是<b>缺乏对比</b>，画面可能显得单调。解决方法是加入一小块对比色作为
          <b>视觉焦点</b>，或通过明度和纯度的变化制造层次。
        </p>

        <h3 className="lesson-subsection-title">4.3 三角色 (Triadic)</h3>
        <p className="lesson-paragraph">
          <span className="term">三角色<span className="term-en">Triadic Colors</span></span>
          是色轮上等距分布的三种颜色（各相隔 120°），如红、黄、蓝。三角色配色活泼、丰富，
          具有很强的视觉吸引力。蒙德里安的新造型主义作品就是三角色配色的经典范例——
          他用纯红、纯黄、纯蓝加上黑白灰，创造出极具节奏感的构图。
        </p>

        <h3 className="lesson-subsection-title">4.4 分裂互补 (Split-Complementary)</h3>
        <p className="lesson-paragraph">
          <span className="term">分裂互补<span className="term-en">Split-Complementary</span></span>
          是互补色的变体：选定一种颜色后，不直接取它的互补色，而是取互补色<b>两侧相邻</b>的两种颜色。
          例如选蓝色（240°），其互补色是橙色（60°），分裂互补则取黄橙（45°）和红橙（15°）。
          这种方案保留了互补色的对比感，但张力稍弱、更容易和谐。
        </p>

        <h3 className="lesson-subsection-title">4.5 矩形/双互补 (Tetradic)</h3>
        <p className="lesson-paragraph">
          <span className="term">矩形配色<span className="term-en">Tetradic / Rectangle</span></span>
          使用两对互补色，形成色轮上的矩形。这是最丰富的配色方案，但也最难驾驭——
          四种颜色同时出现时，必须精心安排主次关系，否则画面会显得杂乱无章。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>色彩关系</th>
                <th>色轮角度</th>
                <th>视觉特征</th>
                <th>情绪倾向</th>
                <th>使用建议</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>互补色</b></td>
                <td>180°</td>
                <td>最大对比，强烈冲击</td>
                <td>激烈、戏剧性、紧张</td>
                <td>用于需要强调对比的焦点区域</td>
              </tr>
              <tr>
                <td><b>类似色</b></td>
                <td>30°–90°</td>
                <td>自然和谐，柔和过渡</td>
                <td>宁静、优雅、统一</td>
                <td>适合表现自然风景和柔和氛围</td>
              </tr>
              <tr>
                <td><b>三角色</b></td>
                <td>120°</td>
                <td>丰富活泼，动态平衡</td>
                <td>欢快、充满活力</td>
                <td>选一色主导，另两色辅助</td>
              </tr>
              <tr>
                <td><b>分裂互补</b></td>
                <td>150° + 210°</td>
                <td>对比中的微妙和谐</td>
                <td>有张力但不激烈</td>
                <td>初学者友好的对比方案</td>
              </tr>
              <tr>
                <td><b>矩形色</b></td>
                <td>两对互补</td>
                <td>最丰富的色彩组合</td>
                <td>复杂、热闹、华丽</td>
                <td>严格控制面积比例，1:2:3:4</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 5. 冷暖色温 ==================== */}
        <h2 className="lesson-section-title">五、冷暖色温 (Color Temperature)</h2>

        <p className="lesson-paragraph">
          <span className="term">色温<span className="term-en">Color Temperature</span></span>
          是色彩理论中最微妙也最实用的概念之一。色彩被分为两大阵营：
          <b>暖色</b>（红、橙、黄）给人温暖、前进、膨胀的感觉；
          <b>冷色</b>（蓝、绿、紫）给人清凉、后退、收缩的感觉。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/color_temperature_contrast.png"
            alt="色彩冷暖示意图"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">色彩冷暖：暖色（红、黄）在视觉上有前进、扩张感；冷色（蓝、青）有后退、收缩感，常被用于营造空间纵深</div>
        </div>

        <h3 className="lesson-subsection-title">5.1 绝对色温与相对色温</h3>
        <p className="lesson-paragraph">
          红色和蓝色的冷暖属性是<b>绝对</b>的——红色永远比蓝色暖。但色温更多是一种<b>相对</b>概念：
          同一种蓝色，与紫色放在一起时显暖，与绿色放在一起时显冷。
          甚至红色也有冷暖之分——<b>偏橙的红</b>（如镉红）是暖红，<b>偏紫的红</b>（如茜红）是冷红。
          这种相对性是画家操控空间感和气氛的核心工具。
        </p>

        <h3 className="lesson-subsection-title">5.2 色温与空间：风景画中的冷暖法则</h3>
        <p className="lesson-paragraph">
          风景画中有一条经典法则：<b>近暖远冷</b>。前景使用暖色调（赭石、土黄、暖绿），
          远景使用冷色调（灰蓝、灰紫、冷青）。这模拟了大气透视效应——
          远处的景物因空气中水分和微粒的散射而偏蓝偏灰。
          中国传统山水画虽然不用西方色彩理论术语，但"远山用淡墨"的实践与此不谋而合。
        </p>

        <h3 className="lesson-subsection-title">5.3 印象派：暖光冷影的革命</h3>
        <p className="lesson-paragraph">
          印象派画家发现了一个关键规律：<b>光面偏暖时，暗面偏冷；光面偏冷时，暗面偏暖</b>。
          这一发现彻底改变了画家处理阴影的方式——传统画法简单地用黑色加深颜色来表现暗部，
          而印象派画家在暖色阳光的暗部加入了蓝色、紫色等冷色，让阴影变得透明而丰富。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F76%2FClaude_Monet_-_Rouen_Cathedral%252C_Facade_%2528Sunset%2529.jpg%2F800px-Claude_Monet_-_Rouen_Cathedral%252C_Facade_%2528Sunset%2529.jpg"
            alt="莫奈《鲁昂大教堂（日落）》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">鲁昂大教堂（日落）</div>
            <div className="artwork-meta">克劳德·莫奈 · 约 1893 年 · 布面油画 · 巴黎马摩丹莫奈美术馆</div>
            <div className="artwork-description">
              莫奈在不同时间、不同光线下画了 30 余幅鲁昂大教堂。日落版本中，建筑沐浴在温暖的橙金色光芒中，
              阴影部分充满了蓝紫色冷调——这正是"暖光冷影"原则的极致演绎。
              教堂本身的灰色石墙完全被色温变化所取代，成为光与色的纯粹载体。
            </div>
          </div>
        </div>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F2%2F21%2FClaude_Monet_-_Rouen_Cathedral%252C_West_Fa%25C3%25A7ade%252C_Sunlight_-_Google_Art_Project.jpg%2F800px-Claude_Monet_-_Rouen_Cathedral%252C_West_Fa%25C3%25A7ade%252C_Sunlight_-_Google_Art_Project.jpg"
            alt="莫奈《鲁昂大教堂，西立面，阳光》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">鲁昂大教堂，西立面，阳光</div>
            <div className="artwork-meta">克劳德·莫奈 · 1894 年 · 布面油画 · 华盛顿国家美术馆</div>
            <div className="artwork-description">
              同一座教堂在正午阳光下呈现截然不同的色温关系——受光面是耀眼的金黄暖色，
              凹陷和暗部则转为冷蓝与淡紫。对比两幅作品，可以清晰看到莫奈如何用色温
              而非明暗来定义建筑的体积和光线方向。
            </div>
          </div>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">🎨 实践练习</div>
          <p>在你的下一幅画中，尝试这个练习：完全不使用黑色来画暗部。在暖色阳光的场景中，用群青、紫罗兰和深蓝来构建阴影。你会发现暗部变得透明而富有色彩变化——这正是印象派的核心技法。</p>
        </div>

        {/* ==================== 6. 色彩的混合 ==================== */}
        <h2 className="lesson-section-title">六、色彩的混合 (Color Mixing)</h2>

        <h3 className="lesson-subsection-title">6.1 物理混合（颜料混合）</h3>
        <p className="lesson-paragraph">
          <span className="term">物理混合<span className="term-en">Physical Mixing</span></span>
          是最直接的混色方式——将两种或多种颜料在调色板上搅拌。这是减色混合的典型例子：
          蓝色颜料吸收长波光（红、橙、黄），黄色颜料吸收短波光（蓝、紫），
          两者混合后只反射中间波段的光——于是我们看到绿色。
        </p>

        <h3 className="lesson-subsection-title">6.2 光学混合（视觉混合）</h3>
        <p className="lesson-paragraph">
          <span className="term">光学混合<span className="term-en">Optical Mixing</span></span>
          是指不在调色板上混合颜料，而是将不同颜色的小色点或笔触<b>并置在画面上</b>，
          由观者的眼睛在远距离观看时自行"混合"。这种方法的优势在于混合后的颜色
          比物理混合更加明亮鲜艳——因为每个色点都保留了各自的高纯度。
        </p>
        <p className="lesson-paragraph">
          <b>乔治·修拉</b>（Georges Seurat）将这一原理发展为系统的绘画技法——
          <span className="term">点彩法<span className="term-en">Pointillism</span></span>。
          他的代表作《大碗岛的星期日下午》完全由数百万个细小的纯色色点构成，
          远看时这些色点融合为柔和而明亮的自然色调。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F7d%2FA_Sunday_on_La_Grande_Jatte%252C_Georges_Seurat%252C_1884.jpg%2F1280px-A_Sunday_on_La_Grande_Jatte%252C_Georges_Seurat%252C_1884.jpg"
            alt="修拉《大碗岛的星期日下午》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">大碗岛的星期日下午 (A Sunday Afternoon on the Island of La Grande Jatte)</div>
            <div className="artwork-meta">乔治·修拉 · 1884–1886 年 · 布面油画 · 207.6 × 308 cm · 芝加哥艺术学院</div>
            <div className="artwork-description">
              这幅作品是光学混合的里程碑。近看时，画面由无数细小的纯色色点组成——蓝、橙、绿、红密密麻麻地排列。
              退后几步观看，这些色点在视网膜上融合为柔和的草绿、温暖的阳光和深邃的阴影。
              修拉通过科学化的色彩理论，实现了比传统混色更明亮、更具颤动感的光线效果。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">6.3 罩染法（透明叠加）</h3>
        <p className="lesson-paragraph">
          <span className="term">罩染<span className="term-en">Glazing</span></span>是古典油画大师常用的技法：
          在已干的不透明底色上，薄薄覆盖一层<b>透明颜色</b>。光线穿过透明色层，
          在底色上反射后再次穿过透明层返回观者眼中，产生一种深邃而光润的视觉效果。
          <b>维米尔</b>的蓝色头巾、<b>提香</b>的深红衣袍都是罩染法的杰出范例——
          那种内在发光的色彩质感是无法通过物理混合实现的。
        </p>

        {/* === COLOR MIXER INTERACTIVE COMPONENT === */}
        <ColorMixer />

        <h3 className="lesson-subsection-title">6.4 互补色混合的陷阱</h3>
        <p className="lesson-paragraph">
          当你混合互补色时（如红+绿、蓝+橙），结果并不是一种新的鲜艳颜色，
          而是<b>灰色或棕色</b>——因为互补色的波长叠加相当于覆盖了整个可见光谱，
          大部分光都被吸收了。这就是调色时常说的<b>"画泥了"</b>的根本原因。
          但互补色混合在控制得当时非常有用——它能产生微妙的灰调和中性色，
          用来衬托高纯度的焦点色彩。
        </p>

        <div className="lesson-warning-box">
          <p><b>⚠ 常见混色错误</b></p>
          <p>初学者容易犯的最大错误是<b>过度混色</b>——在调色板上反复搅拌三种以上的颜色。记住减色混合的规律：每多加一种颜色，混合色就更暗更灰。尽量用<b>两种颜色加白</b>来调配大部分中间色，保持颜色的清透感。</p>
        </div>

        <h3 className="lesson-subsection-title">6.5 限制调色板：大师的秘密</h3>
        <p className="lesson-paragraph">
          许多大师只使用<b>极少</b>的几种颜色就能画出丰富的色彩世界。限制调色板的好处是：
          所有颜色都含有共同成分，天然形成统一和谐的色调。最著名的限制调色板是
          <span className="term">佐恩调色板<span className="term-en">Zorn Palette</span></span>——
          以瑞典画家<b>安德斯·佐恩</b>（Anders Zorn）命名，仅使用四种颜色：
        </p>
        <ul className="lesson-list">
          <li><b>黄赭 (Yellow Ochre)</b>：温暖的土黄，替代鲜黄</li>
          <li><b>镉红 (Cadmium Red Light)</b>：温暖的亮红</li>
          <li><b>象牙黑 (Ivory Black)</b>：一种微偏蓝的黑色，可替代蓝色</li>
          <li><b>钛白 (Titanium White)</b>：提亮和降低纯度</li>
        </ul>
        <p className="lesson-paragraph">
          仅用这四种颜料，佐恩就能混合出令人惊叹的肤色、衣物质感和环境色调。
          象牙黑兑白后偏冷蓝灰色，可以作为"蓝色"使用；
          黄赭与镉红提供了暖色区域；加白后可以产生各种粉调和灰调。
          限制调色板是训练色彩感知的最佳方式——强迫你用最少的工具解决最复杂的问题。
        </p>

        {/* ==================== 7. 配色方案 ==================== */}
        <h2 className="lesson-section-title">七、配色方案 (Color Schemes in Practice)</h2>

        <h3 className="lesson-subsection-title">7.1 单色方案 (Monochromatic)</h3>
        <p className="lesson-paragraph">
          <span className="term">单色方案<span className="term-en">Monochromatic</span></span>
          使用<b>单一色相</b>，仅通过改变明度和纯度来创造变化。这是最安全、最统一的配色方案——
          永远不会"撞色"。单色方案在表现特定氛围时尤其有效：全蓝色调传达忧郁，
          全暖棕色调传达怀旧，全灰色调传达冷峻克制。
        </p>

        <h3 className="lesson-subsection-title">7.2 高调与低调 (High-key & Low-key)</h3>
        <p className="lesson-paragraph">
          <span className="term">高调<span className="term-en">High-key</span></span>配色整体偏亮，
          以浅色和柔和的中间调为主，暗色极少——给人轻快、梦幻、开放的感觉。
          <span className="term">低调<span className="term-en">Low-key</span></span>配色整体偏暗，
          以深色和浓郁色调为主，亮色极少——给人深沉、神秘、戏剧化的感觉。
          选择高调还是低调，应该由作品的<b>主题和情感方向</b>决定，而非随意为之。
        </p>

        <h3 className="lesson-subsection-title">7.3 主色调策略与 60-30-10 法则</h3>
        <p className="lesson-paragraph">
          成功的配色方案通常遵循一个简单但强大的原则：<b>确立主色调</b>
          （<span className="term">主色调<span className="term-en">Dominant Color</span></span>）。
          一幅画应该有一种明确的<b>色彩倾向</b>——偏暖还是偏冷，偏蓝还是偏绿。
          当所有颜色都在争抢注意力时，画面就失去了色彩的整体感。
        </p>
        <p className="lesson-paragraph">
          室内设计中广泛使用的
          <span className="term">60-30-10 法则<span className="term-en">60-30-10 Rule</span></span>
          同样适用于绑画配色：<b>60%</b> 的画面使用主色调（如蓝灰），
          <b>30%</b> 使用辅助色（如暖赭石），<b>10%</b> 使用点缀色（如鲜红）。
          这个比例不必精确到像素，但它提供了一个有用的思维框架——
          确保画面有明确的色彩层次和视觉焦点。
        </p>

        <div className="lesson-info-box">
          <p><b>60-30-10 法则速览</b></p>
          <p><b>60% 主色调</b>：奠定画面的整体氛围和基调，通常是纯度较低的色彩</p>
          <p><b>30% 辅助色</b>：与主色调形成温和对比，丰富画面层次</p>
          <p><b>10% 点缀色</b>：画龙点睛之笔，通常是高纯度或对比色，放在视觉焦点处</p>
        </div>

        {/* ==================== 8. 色彩心理学 ==================== */}
        <h2 className="lesson-section-title">八、色彩心理学 (Color Psychology)</h2>

        <p className="lesson-paragraph">
          色彩不仅是物理现象，更是心理体验。不同的色彩能引发不同的情绪反应、联想和文化含义。
          画家在选择配色时，有意或无意地都在运用色彩心理学——传递主题、引导情绪、建构叙事。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>色彩</th>
                <th>正面联想</th>
                <th>负面联想</th>
                <th>西方文化</th>
                <th>东亚文化</th>
                <th>代表画家</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>红</b></td>
                <td>热情、力量、爱</td>
                <td>危险、暴力、愤怒</td>
                <td>爱情、圣诞节</td>
                <td>喜庆、吉祥、婚礼</td>
                <td>马蒂斯、罗斯科</td>
              </tr>
              <tr>
                <td><b>蓝</b></td>
                <td>宁静、信任、智慧</td>
                <td>忧郁、冷漠、疏离</td>
                <td>可靠、企业感</td>
                <td>宁静、长生</td>
                <td>毕加索蓝色时期、维米尔</td>
              </tr>
              <tr>
                <td><b>黄</b></td>
                <td>快乐、温暖、希望</td>
                <td>警告、怯懦、焦虑</td>
                <td>阳光、欢乐</td>
                <td>帝王、神圣（佛教）</td>
                <td>梵高、透纳</td>
              </tr>
              <tr>
                <td><b>绿</b></td>
                <td>自然、生长、和谐</td>
                <td>嫉妒、毒性、不成熟</td>
                <td>环保、春天</td>
                <td>生命、青春</td>
                <td>莫奈、塞尚</td>
              </tr>
              <tr>
                <td><b>紫</b></td>
                <td>高贵、灵性、神秘</td>
                <td>忧郁、骄傲、不安</td>
                <td>皇室、奢华</td>
                <td>浪漫、哀伤</td>
                <td>雷东、克里姆特</td>
              </tr>
              <tr>
                <td><b>橙</b></td>
                <td>活力、创造力、温暖</td>
                <td>轻浮、廉价、过度</td>
                <td>秋天、万圣节</td>
                <td>佛教袈裟、活力</td>
                <td>高更、透纳</td>
              </tr>
              <tr>
                <td><b>黑</b></td>
                <td>优雅、力量、深邃</td>
                <td>死亡、恐惧、虚无</td>
                <td>丧葬、正式</td>
                <td>水墨之髓、庄严</td>
                <td>马列维奇、苏拉热</td>
              </tr>
              <tr>
                <td><b>白</b></td>
                <td>纯洁、简约、空灵</td>
                <td>空虚、苍白、冷淡</td>
                <td>婚礼、纯洁</td>
                <td>丧葬、哀悼（中国）</td>
                <td>马列维奇、丰塔纳</td>
              </tr>
            </tbody>
          </table>
        </div>

        <blockquote className="lesson-quote">
          <p>色彩直接影响灵魂。色彩是键盘，眼睛是和弦，灵魂是拥有无数琴弦的钢琴。</p>
          <div className="lesson-quote-source">—— 瓦西里·康定斯基 (Wassily Kandinsky)</div>
        </blockquote>

        <div className="lesson-tip-box">
          <div className="tip-label">🌏 文化差异提醒</div>
          <p>色彩的象征意义高度依赖文化背景。例如：<b>白色</b>在西方象征纯洁（婚礼穿白纱），在中国传统文化中却与丧葬相关；<b>红色</b>在中国代表喜庆吉利，在某些西方语境中暗示危险或禁止。在创作面向不同文化受众的作品时，务必注意这些差异。</p>
        </div>

        {/* ==================== 9. 色彩大师赏析 ==================== */}
        <h2 className="lesson-section-title">九、色彩大师赏析 (Color Masters)</h2>

        <p className="lesson-paragraph">
          理论需要通过大师的作品来"活化"。以下几位画家在色彩运用上各有独到之处，
          他们的作品是理解色彩理论最好的视觉教材。
        </p>

        {/* --- Matisse --- */}
        <h3 className="lesson-subsection-title">9.1 亨利·马蒂斯 — 解放的色彩</h3>
        <p className="lesson-paragraph">
          <b>亨利·马蒂斯</b>（Henri Matisse, 1869–1954）是
          <span className="term">野兽派<span className="term-en">Fauvism</span></span>的领袖人物。
          1905 年秋季沙龙上，他和同伴的作品因使用极端强烈、非自然的色彩而被评论家嘲讽为
          "野兽"（les fauves）。但马蒂斯的色彩并非随意——他追求的是色彩的<b>表现力</b>
          而非描述性：用主观色彩替代客观色彩，让色彩本身成为画面的主角。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2F0%2F0a%2FMatisse-Woman-with-a-Hat.jpg"
            alt="马蒂斯《戴帽子的女人》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">戴帽子的女人 (Woman with a Hat)</div>
            <div className="artwork-meta">亨利·马蒂斯 · 1905 年 · 布面油画 · 80.6 × 59.7 cm · 旧金山现代艺术博物馆</div>
            <div className="artwork-description">
              这幅画是野兽派的宣言之作。面部用绿色和黄色而非自然肤色绘制，帽子上堆砌着蓝色、紫色和红色的色块。
              马蒂斯彻底抛弃了"颜色必须忠实于现实"的观念，转而让色彩关系（冷暖对比、互补振动）本身构成画面的表达力。
              背景的蓝绿冷调与面部暖色形成强烈的色温对比。
            </div>
          </div>
        </div>

        {/* --- Rothko --- */}
        <h3 className="lesson-subsection-title">9.2 马克·罗斯科 — 色彩的情感深渊</h3>
        <p className="lesson-paragraph">
          <b>马克·罗斯科</b>（Mark Rothko, 1903–1970）的色域绘画（Color Field Painting）
          将色彩推向了极致的抽象——没有线条、没有形状、没有叙事，
          只有巨大的矩形色块在画布上浮动、呼吸。罗斯科说自己画的不是颜色，而是<b>"基本的人类情感——悲剧、狂喜、命运"</b>。
          他的作品要求观者在近距离驻足，让色彩包围你的整个视野，直到你感觉自己被"吸入"画面。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2F5%2F5f%2FNo._61_%2528Rust_and_Blue%2529.jpg"
            alt="罗斯科 No. 61 (Rust and Blue)"
          />
          <div className="artwork-caption">
            <div className="artwork-title">No. 61 (Rust and Blue)</div>
            <div className="artwork-meta">马克·罗斯科 · 1953 年 · 布面油画 · 洛杉矶现代艺术博物馆</div>
            <div className="artwork-description">
              锈红与蓝色——暖与冷、前进与后退、激烈与沉静——在巨大的画布上对峙与对话。
              色块的边缘柔和模糊，像雾气一样弥散，使颜色之间的过渡充满呼吸感。
              罗斯科通过纯粹的色彩对比传达出一种难以言说的深沉情感。
            </div>
          </div>
        </div>

        {/* --- Bonnard --- */}
        <h3 className="lesson-subsection-title">9.3 皮埃尔·波纳尔 — 亲密的色彩和声</h3>
        <p className="lesson-paragraph">
          <b>皮埃尔·波纳尔</b>（Pierre Bonnard, 1867–1947）被马蒂斯称为"最好的画家"。
          他的室内画和浴室场景充满了令人目眩的色彩：金黄的窗帘光、紫蓝的地砖、
          粉橙的肌肤、翡翠绿的浴缸水——这些色彩并非忠实记录，而是<b>记忆中的色彩</b>，
          被感情和时间过滤后变得更加浓烈和梦幻。波纳尔的调色板始终保持着
          <b>类似色</b>的基本和谐，然后在关键处放入出人意料的互补色。
        </p>

        {/* --- Zhang Daqian --- */}
        <h3 className="lesson-subsection-title">9.4 张大千 — 泼墨泼彩的东方色韵</h3>
        <p className="lesson-paragraph">
          <b>张大千</b>（1899–1983）晚年发展出的
          <span className="term">泼墨泼彩<span className="term-en">Splashed-ink Color</span></span>
          技法，是东方色彩美学的巅峰之一。他将石青、石绿等矿物质颜料大面积泼洒在宣纸或绢上，
          让颜色在水的流动中自然交融、扩散，形成如梦如幻的山水意境。
          这种技法结合了中国传统水墨的<b>写意精神</b>与西方色彩的<b>视觉冲击力</b>，
          创造出既东方又现代的独特美学。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fa%2Fad%2FZhang_Daqian_-_Lofty_Scholar_Landscape.jpg%2F800px-Zhang_Daqian_-_Lofty_Scholar_Landscape.jpg"
            alt="张大千山水"
          />
          <div className="artwork-caption">
            <div className="artwork-title">高士山水</div>
            <div className="artwork-meta">张大千 · 纸本设色</div>
            <div className="artwork-description">
              张大千将传统青绿山水的石青、石绿与水墨的浓淡干湿相结合，
              以泼洒和渲染的方式让色彩自由流动。矿物颜料的颗粒感与墨的通透感形成有趣对比。
              在这种半控制、半偶然的过程中，东方的"意在笔先"与西方的"色彩解放"找到了交汇点。
            </div>
          </div>
        </div>

        {/* --- Turner --- */}
        <h3 className="lesson-subsection-title">9.5 J.M.W. 透纳 — 大气中的色彩</h3>
        <p className="lesson-paragraph">
          <b>约瑟夫·马洛德·威廉·透纳</b>（J.M.W. Turner, 1775–1851）是英国最伟大的风景画家，
          被称为"光之画家"。在他的晚期作品中，具体的形象几乎完全溶解在色彩和光线之中——
          海洋、天空、雾气、蒸汽都化为流动的橙、金、蓝、白色块。
          透纳比印象派早了半个世纪预见到色彩可以独立于形象而存在——
          他的作品直接启发了后来的印象派和抽象表现主义。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F9%2F94%2FTurner%252C_J._M._W._-_The_Fighting_T%25C3%25A9m%25C3%25A9raire_tugged_to_her_last_Berth_to_be_broken_up.jpg%2F1280px-Turner%252C_J._M._W._-_The_Fighting_T%25C3%25A9m%25C3%25A9raire_tugged_to_her_last_Berth_to_be_broken_up.jpg"
            alt="透纳《战舰无畏号》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">战舰无畏号被拖往最后的泊位拆解 (The Fighting Temeraire)</div>
            <div className="artwork-meta">J.M.W. 透纳 · 1839 年 · 布面油画 · 90.7 × 121.6 cm · 伦敦国家美术馆</div>
            <div className="artwork-description">
              这幅画展示了透纳对色温的精湛驾驭：右侧夕阳的火焰般橙红与左侧清冷的蓝灰形成
              强烈的冷暖对比。幽灵般的白色旧战舰（象征逝去的帆船时代）被黑色的蒸汽拖轮牵引——
              色彩本身就在讲述一个时代交替的故事。
            </div>
          </div>
        </div>

        <blockquote className="lesson-quote">
          <p>太阳即是上帝。</p>
          <div className="lesson-quote-source">—— J.M.W. 透纳，临终遗言</div>
        </blockquote>

        {/* ==================== 10. 从理论到实践 ==================== */}
        <h2 className="lesson-section-title">十、从理论到实践 (Theory to Practice)</h2>

        <p className="lesson-paragraph">
          色彩理论的知识如果不通过实践内化，就永远只是纸上谈兵。以下是将理论转化为直觉的
          具体步骤和练习建议。
        </p>

        <h3 className="lesson-subsection-title">10.1 从限制调色板开始</h3>
        <p className="lesson-paragraph">
          <b>不要急于使用全套颜料。</b>初学者面对二三十管颜料会不知所措——太多选择反而妨碍学习。
          先用<b>三原色加白</b>（如茜红、镉黄、群青 + 钛白）完成几幅练习作品，
          逼迫自己理解每种混色的结果。之后可以尝试佐恩调色板（四色），
          感受用极简材料表现复杂色彩的乐趣。
        </p>

        <h3 className="lesson-subsection-title">10.2 制作混色色卡</h3>
        <p className="lesson-paragraph">
          在正式画画之前，花时间制作<b>混色色卡</b>（Color Chart）：在纸上画出网格，
          行和列分别标注你拥有的颜料颜色，每个格子填入对应两色的混合结果。
          这个过程看似枯燥，却是建立色彩直觉最有效的训练。做完一张色卡后，
          你会对你的颜料能产生什么颜色了如指掌。
        </p>

        <h3 className="lesson-subsection-title">10.3 临摹大师的色彩</h3>
        <p className="lesson-paragraph">
          选择一幅你喜欢的大师作品，不必完整临摹，而是<b>只提取它的色彩方案</b>：
          找出画中使用的 4–6 种主要颜色，在调色板上调配出来，涂在纸上对比。
          这个练习能训练你的"色眼"——学会看到大师真正使用了什么颜色，
          而不是你"以为"他们使用了什么颜色。
        </p>

        <h3 className="lesson-subsection-title">10.4 观察真实色彩，而非假设色彩</h3>
        <p className="lesson-paragraph">
          最后也是最重要的一点：<b>用眼睛看，而不是用"知识"画</b>。
          初学者常犯的错误是画"假设色彩"——因为"知道"天空是蓝色就涂蓝色，
          "知道"树叶是绿色就涂绿色。但现实中的颜色远比这复杂：
          黄昏的天空可能是粉紫色的，阴影中的雪可能是蓝色的，
          阳光下的沥青路面可能闪着金色的光。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">🔑 核心练习建议</div>
          <p><b>眯眼观察法</b>：眯起眼睛看风景或静物，模糊细节后更容易看到大块色彩关系——什么比什么暖？什么比什么亮？哪里是最暖的色块？哪里是最冷的？建立这种"比较思维"比记住任何色彩理论都重要。</p>
        </div>

        <div className="lesson-info-box">
          <p><b>本章核心要点回顾</b></p>
          <p>1. 色彩由光源、物体和观察者三者共同决定，色彩的三个属性是色相、明度和纯度。</p>
          <p>2. 画家使用减色混合（颜料），越混越暗；尽量控制混色层数，保持色彩清透。</p>
          <p>3. 色轮上的位置关系决定了色彩和谐——互补色对比最强，类似色最和谐。</p>
          <p>4. 冷暖色温是操控空间感（近暖远冷）和光影关系（暖光冷影）的核心工具。</p>
          <p>5. 限制调色板是训练色彩感知的最佳方法，大师往往只用 3–5 种颜色。</p>
          <p>6. 永远用眼睛观察真实色彩，不要画"你以为的"颜色。</p>
        </div>

        <blockquote className="lesson-quote">
          <p>我一生都在学习如何像孩子一样画画。</p>
          <div className="lesson-quote-source">—— 巴勃罗·毕加索 (Pablo Picasso)</div>
        </blockquote>

      </div>
    </div>
  );
};
