import React from 'react';

export const GlossaryLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">美术术语词典</h1>
        <div className="lesson-title-en">Art Glossary — A Comprehensive Bilingual Reference</div>

        {/* ==================== 开篇说明 ==================== */}
        <h2 className="lesson-section-title">一、开篇说明 (How to Use This Glossary)</h2>

        <p className="lesson-paragraph">
          本章是一部<b>分类编排的中英双语美术术语词典</b>，汇集了前十九章所涉及的核心概念与关键词汇。
          无论你是在临摹练习中遇到不熟悉的技法名称，还是在阅读英文美术文献时需要对照翻译，
          或是在美术馆参观时想要快速查阅某个流派的定义，都可以在此找到简明扼要的解释。
        </p>

        <p className="lesson-paragraph">
          为什么<b>双语术语</b>对美术学习至关重要？原因有三：第一，许多美术概念源自西方传统，
          英文原名往往比翻译更精确地传达其含义——例如 <em>Chiaroscuro</em>（明暗对比法）直接来自意大利语，
          任何翻译都无法完全还原其文化内涵。第二，中国画有自己独立的术语体系（如<em>皴法</em>、<em>墨法</em>），
          了解其对应英文有助于向国际观众介绍东方艺术。第三，在全球化的艺术教育中，
          掌握双语术语是与世界对话的基本能力。
        </p>

        <div className="lesson-info-box">
          <b>使用指南</b>：本词典按主题分为七大类别。每个类别下设表格，包含<b>中文术语</b>、
          <b>English Term</b> 和<b>定义/解释</b>三栏。重要术语在表格中以粗体标注。
          建议结合前面各章节的详细讲解一起阅读——表格中的定义力求简洁，
          若需深入理解，请参阅对应章节。
        </div>

        <div className="lesson-tip-box">
          <span className="tip-label">交叉参考</span>
          造型基础术语 → 第一、二、三章 | 色彩术语 → 第四章 | 技法与媒介 → 第五、六、七章 |
          中国画术语 → 第十四章 | 美术史流派 → 第八至十三章 | 人体与解剖 → 第五章 |
          鉴赏与修复 → 第十八、十九章
        </div>

        <blockquote className="lesson-quote">
          <p>一个术语的价值不在于它的学术外壳，而在于它为思考提供了精确的锚点。
            当你能用准确的词语描述你所看到的，你便真正开始"看见"了。</p>
          <div className="lesson-quote-source">—— 约翰·伯格 (John Berger)，《观看之道》</div>
        </blockquote>

        {/* ==================== 2. 造型基础术语 ==================== */}
        <h2 className="lesson-section-title">二、造型基础术语 (Form & Structure)</h2>

        <p className="lesson-paragraph">
          造型基础是所有视觉艺术的根基。从一根线条的运笔到复杂的空间透视，
          从简单的几何形状到精妙的构图法则，这些术语构成了我们分析和创作视觉作品的基本语言。
          掌握这些概念，相当于掌握了绘画的"语法"。
        </p>

        <h3 className="lesson-subsection-title">2.1 线条与形态</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>线条</b></td>
                <td>Line</td>
                <td>点的运动轨迹；绘画中最基本的造型元素，可表现轮廓、结构、运动和情感</td>
              </tr>
              <tr>
                <td><b>形状</b></td>
                <td>Shape</td>
                <td>由线条或色块围合而成的二维平面区域，分为几何形（Geometric）与有机形（Organic）</td>
              </tr>
              <tr>
                <td><b>形体</b></td>
                <td>Form</td>
                <td>具有三维感的形状，通过明暗、透视等手段在平面上表现出体积和深度</td>
              </tr>
              <tr>
                <td><b>轮廓</b></td>
                <td>Contour</td>
                <td>物体外部边缘的线条；轮廓线描绘的是形体与背景的交界</td>
              </tr>
              <tr>
                <td><b>轮廓画</b></td>
                <td>Contour Drawing</td>
                <td>仅用线条描绘物体边缘与内部结构的绘画方法，常用于速写训练</td>
              </tr>
              <tr>
                <td><b>结构线</b></td>
                <td>Structure Line</td>
                <td>揭示物体内在空间关系和体面转折的辅助线，帮助理解形体的三维结构</td>
              </tr>
              <tr>
                <td><b>剪影</b></td>
                <td>Silhouette</td>
                <td>物体的外轮廓填充为纯色（通常为黑色）的形象，强调整体形状的可读性</td>
              </tr>
              <tr>
                <td><b>体块</b></td>
                <td>Mass / Block</td>
                <td>将复杂形体概括为基本几何体（方块、球体、圆柱等）的简化方法</td>
              </tr>
              <tr>
                <td><b>质感 / 肌理</b></td>
                <td>Texture</td>
                <td>表面的触觉特征或视觉模拟效果，如光滑、粗糙、柔软等</td>
              </tr>
              <tr>
                <td><b>负形</b></td>
                <td>Negative Space</td>
                <td>主体物之间和周围的空白区域；与正形（Positive Space）相对，对构图至关重要</td>
              </tr>
              <tr>
                <td><b>正形</b></td>
                <td>Positive Space</td>
                <td>画面中被主体物占据的区域，与负形共同构成完整的空间关系</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">2.2 透视与空间</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>透视</b></td>
                <td>Perspective</td>
                <td>在二维平面上表现三维空间深度感的方法体系</td>
              </tr>
              <tr>
                <td><b>线性透视</b></td>
                <td>Linear Perspective</td>
                <td>利用汇聚线（Converging Lines）制造深度错觉的数学方法，文艺复兴时期由布鲁内莱斯基系统化</td>
              </tr>
              <tr>
                <td><b>一点透视</b></td>
                <td>One-Point Perspective</td>
                <td>所有纵深线汇聚于视平线上一个灭点的透视法，适合表现正面视角的场景</td>
              </tr>
              <tr>
                <td><b>两点透视</b></td>
                <td>Two-Point Perspective</td>
                <td>两组平行线分别汇聚于视平线上两个灭点，常用于表现建筑物的转角视图</td>
              </tr>
              <tr>
                <td><b>三点透视</b></td>
                <td>Three-Point Perspective</td>
                <td>在两点透视基础上增加垂直方向的灭点，用于俯视或仰视的极端视角</td>
              </tr>
              <tr>
                <td><b>灭点 / 消失点</b></td>
                <td>Vanishing Point</td>
                <td>在透视图中，平行线向远方延伸后汇聚的那个点</td>
              </tr>
              <tr>
                <td><b>视平线</b></td>
                <td>Horizon Line / Eye Level</td>
                <td>观察者眼睛高度对应的水平线，所有水平方向的灭点都位于此线上</td>
              </tr>
              <tr>
                <td><b>大气透视</b></td>
                <td>Atmospheric / Aerial Perspective</td>
                <td>利用色彩冷暖变化、明度降低和边缘模糊来表现空间纵深，远处物体偏蓝、偏灰、偏淡</td>
              </tr>
              <tr>
                <td><b>缩短法</b></td>
                <td>Foreshortening</td>
                <td>当物体向观者方向伸展时，其长度在视觉上被压缩的透视现象</td>
              </tr>
              <tr>
                <td><b>景深</b></td>
                <td>Depth of Field</td>
                <td>画面中清晰聚焦的前后范围；借用自摄影术语，在绘画中通过虚实处理实现</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">2.3 明暗与光影</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>明暗</b></td>
                <td>Value / Tone</td>
                <td>从白到黑的灰度层次，是表现体积感和空间感的核心要素</td>
              </tr>
              <tr>
                <td><b>亮面</b></td>
                <td>Highlight / Light</td>
                <td>直接受光照射的最亮区域，包括高光（Highlight，最亮的反射点）</td>
              </tr>
              <tr>
                <td><b>灰面</b></td>
                <td>Halftone / Middle Value</td>
                <td>介于亮面和暗面之间的过渡区域，丰富的灰面层次是体积感的关键</td>
              </tr>
              <tr>
                <td><b>明暗交界线</b></td>
                <td>Core Shadow / Terminator</td>
                <td>亮面与暗面交界处形成的最暗带状区域，是判断光源方向的重要线索</td>
              </tr>
              <tr>
                <td><b>反光</b></td>
                <td>Reflected Light</td>
                <td>暗面中由环境光反射照亮的较亮区域，使暗部不至于完全死黑</td>
              </tr>
              <tr>
                <td><b>投影</b></td>
                <td>Cast Shadow</td>
                <td>物体遮挡光线后在其他表面上形成的影子，投影边缘由近到远逐渐虚化</td>
              </tr>
              <tr>
                <td><b>明暗对比法</b></td>
                <td>Chiaroscuro</td>
                <td>意大利语"明-暗"；通过强烈的光暗对比塑造体积和戏剧感，卡拉瓦乔为代表</td>
              </tr>
              <tr>
                <td><b>暗色调主义</b></td>
                <td>Tenebrism</td>
                <td>极端的明暗对比，画面大部分处于深暗中，仅少数区域被强光照亮</td>
              </tr>
              <tr>
                <td><b>光影</b></td>
                <td>Light and Shadow</td>
                <td>统称光照效果在物体表面产生的明暗变化，是素描和绘画的基本训练内容</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">2.4 构图</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>构图</b></td>
                <td>Composition</td>
                <td>画面中各视觉元素的组织安排方式，决定观者的视觉路径和整体美感</td>
              </tr>
              <tr>
                <td><b>三分法</b></td>
                <td>Rule of Thirds</td>
                <td>将画面用两横两竖线分为九宫格，将主体放在交叉点或线上以获得视觉平衡</td>
              </tr>
              <tr>
                <td><b>黄金比例</b></td>
                <td>Golden Ratio / Golden Section</td>
                <td>约为 1:1.618 的数学比例关系，被认为具有天然的视觉和谐美感</td>
              </tr>
              <tr>
                <td><b>视觉引导线</b></td>
                <td>Leading Lines</td>
                <td>画面中引导观者视线移动的线条或形状排列</td>
              </tr>
              <tr>
                <td><b>视觉焦点</b></td>
                <td>Focal Point</td>
                <td>画面中最吸引注意力的区域，通过对比、细节或色彩强调来建立</td>
              </tr>
              <tr>
                <td><b>均衡</b></td>
                <td>Balance</td>
                <td>画面中视觉重量的分布状态，分为对称均衡和非对称均衡（Asymmetrical Balance）</td>
              </tr>
              <tr>
                <td><b>节奏</b></td>
                <td>Rhythm</td>
                <td>视觉元素的重复与变化所产生的韵律感和运动感</td>
              </tr>
              <tr>
                <td><b>留白</b></td>
                <td>White Space / Negative Space</td>
                <td>画面中有意保留的空白区域，在东方绘画中尤为重要，"计白当黑"</td>
              </tr>
              <tr>
                <td><b>裁切</b></td>
                <td>Cropping</td>
                <td>对画面边缘的取舍，决定画面包含和排除的内容</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 3. 色彩术语 ==================== */}
        <h2 className="lesson-section-title">三、色彩术语 (Color)</h2>

        <p className="lesson-paragraph">
          色彩理论横跨物理学、生理学与心理学三大领域。从牛顿的棱镜实验到歌德的《色彩学》，
          从伊顿的色彩构成到阿尔伯斯的《色彩的交互作用》，人类对色彩的理解经历了漫长而丰富的演进。
          以下术语是理解和运用色彩的基础词汇。
        </p>

        <h3 className="lesson-subsection-title">3.1 色彩三属性与基本概念</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>色相</b></td>
                <td>Hue</td>
                <td>色彩的基本面貌名称，如红、黄、蓝等，是区别不同颜色的最直观属性</td>
              </tr>
              <tr>
                <td><b>明度</b></td>
                <td>Value / Lightness</td>
                <td>色彩的明暗程度；黄色天生明度高，紫色天生明度低</td>
              </tr>
              <tr>
                <td><b>纯度 / 饱和度</b></td>
                <td>Saturation / Chroma</td>
                <td>色彩的鲜艳程度；高纯度色彩鲜明浓烈，低纯度色彩灰暗含蓄</td>
              </tr>
              <tr>
                <td><b>原色</b></td>
                <td>Primary Colors</td>
                <td>无法由其他颜色混合而成的基本色；颜料三原色为红、黄、蓝（RYB），光学三原色为红、绿、蓝（RGB）</td>
              </tr>
              <tr>
                <td><b>间色 / 二次色</b></td>
                <td>Secondary Colors</td>
                <td>由两种原色混合而成的颜色：橙（红+黄）、绿（黄+蓝）、紫（蓝+红）</td>
              </tr>
              <tr>
                <td><b>复色 / 三次色</b></td>
                <td>Tertiary Colors</td>
                <td>由一种原色与相邻间色混合而成，如红橙、黄绿、蓝紫等</td>
              </tr>
              <tr>
                <td><b>色轮</b></td>
                <td>Color Wheel</td>
                <td>将色相按光谱顺序排列成圆环的图表工具，用于分析色彩关系</td>
              </tr>
              <tr>
                <td><b>色调</b></td>
                <td>Tone</td>
                <td>纯色中加入灰色后得到的颜色；也泛指画面的整体色彩倾向</td>
              </tr>
              <tr>
                <td><b>浅色 / 明调</b></td>
                <td>Tint</td>
                <td>纯色中加入白色后得到的颜色，如粉红是红色的 Tint</td>
              </tr>
              <tr>
                <td><b>暗色 / 暗调</b></td>
                <td>Shade</td>
                <td>纯色中加入黑色后得到的颜色，如深红是红色的 Shade</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">3.2 色彩关系与配色</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>互补色</b></td>
                <td>Complementary Colors</td>
                <td>色轮上直径对面的两种颜色（如红与绿），并置时对比最强烈，混合时趋于灰色</td>
              </tr>
              <tr>
                <td><b>类似色</b></td>
                <td>Analogous Colors</td>
                <td>色轮上相邻的颜色（如黄、黄绿、绿），配色和谐统一，常见于自然风景</td>
              </tr>
              <tr>
                <td><b>三角配色</b></td>
                <td>Triadic Colors</td>
                <td>色轮上等距三个位置的颜色（如红、黄、蓝），色彩丰富且均衡</td>
              </tr>
              <tr>
                <td><b>分裂互补</b></td>
                <td>Split-Complementary</td>
                <td>一种颜色搭配其互补色两侧的颜色，既有对比又不至于过于强烈</td>
              </tr>
              <tr>
                <td><b>冷色</b></td>
                <td>Cool Colors</td>
                <td>以蓝、绿、紫为主的色系，给人退后、冷静、深远之感</td>
              </tr>
              <tr>
                <td><b>暖色</b></td>
                <td>Warm Colors</td>
                <td>以红、橙、黄为主的色系，给人前进、热烈、亲近之感</td>
              </tr>
              <tr>
                <td><b>色温</b></td>
                <td>Color Temperature</td>
                <td>描述色彩冷暖倾向的概念；绘画中常利用冷暖对比表现空间和光感</td>
              </tr>
              <tr>
                <td><b>渐变</b></td>
                <td>Gradient</td>
                <td>一种颜色向另一种颜色的逐渐过渡，可用于表现天空、水面等自然效果</td>
              </tr>
              <tr>
                <td><b>固有色</b></td>
                <td>Local Color</td>
                <td>物体本身的颜色，不受光源色和环境色影响时的"客观"色彩</td>
              </tr>
              <tr>
                <td><b>环境色</b></td>
                <td>Reflected Color</td>
                <td>物体受周围环境色彩影响而呈现的色彩偏移</td>
              </tr>
              <tr>
                <td><b>光源色</b></td>
                <td>Light Source Color</td>
                <td>照射物体的光线本身的色彩，影响所有被照射表面的色彩倾向</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 4. 技法与媒介术语 ==================== */}
        <h2 className="lesson-section-title">四、技法与媒介术语 (Technique & Media)</h2>

        <p className="lesson-paragraph">
          绘画技法是艺术家将构思转化为可视作品的桥梁。不同的媒介——铅笔、水彩、油画、版画——
          各有独特的技法词汇。理解这些术语不仅有助于精确地交流创作方法，
          也能帮助初学者有目的地选择和练习特定的技法。
        </p>

        <h3 className="lesson-subsection-title">4.1 素描技法</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>排线</b></td>
                <td>Hatching</td>
                <td>用平行线条排列来表现明暗调子的素描技法</td>
              </tr>
              <tr>
                <td><b>交叉排线</b></td>
                <td>Cross-Hatching</td>
                <td>在排线基础上叠加不同方向的线条，增加暗度和层次</td>
              </tr>
              <tr>
                <td><b>涂抹法</b></td>
                <td>Blending / Smudging</td>
                <td>用手指、纸笔或软工具揉擦线条，产生平滑柔和的过渡效果</td>
              </tr>
              <tr>
                <td><b>点彩</b></td>
                <td>Stippling / Pointillism</td>
                <td>用密集的点来构建色调和形态的技法；密度越高，调子越深</td>
              </tr>
              <tr>
                <td><b>擦笔</b></td>
                <td>Tortillon / Blending Stump</td>
                <td>卷成圆锥形的纸质工具，用于柔化铅笔或炭笔的笔触</td>
              </tr>
              <tr>
                <td><b>速写</b></td>
                <td>Sketch / Quick Study</td>
                <td>在短时间内快速记录对象特征的绘画方式，强调捕捉动态和整体感</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">4.2 水彩技法</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>湿画法</b></td>
                <td>Wet-in-Wet / Wet-on-Wet</td>
                <td>在湿润纸面或未干颜料上加入新色，产生自然融合与柔和晕散的效果</td>
              </tr>
              <tr>
                <td><b>干画法</b></td>
                <td>Wet-on-Dry</td>
                <td>在干燥纸面上施色，色块边缘清晰锐利，可精确控制形状</td>
              </tr>
              <tr>
                <td><b>平涂</b></td>
                <td>Flat Wash</td>
                <td>在较大面积上均匀涂布单一颜色，要求色调一致、无笔痕</td>
              </tr>
              <tr>
                <td><b>渐变涂</b></td>
                <td>Graded Wash</td>
                <td>从深到浅（或从一色到另一色）逐渐过渡的涂色方法</td>
              </tr>
              <tr>
                <td><b>留白</b></td>
                <td>Reserving Whites</td>
                <td>水彩中保留纸面白色作为最亮高光的技法，因水彩透明特性，白色来自纸面</td>
              </tr>
              <tr>
                <td><b>留白胶</b></td>
                <td>Masking Fluid</td>
                <td>涂在纸面上暂时保护区域不被上色的液体胶状物，干后可撕除</td>
              </tr>
              <tr>
                <td><b>洗色 / 提亮</b></td>
                <td>Lifting</td>
                <td>用湿润的刷子或纸巾吸去已干颜料以提亮或修正的技法</td>
              </tr>
              <tr>
                <td><b>飞白</b></td>
                <td>Dry Brush</td>
                <td>用半干的笔快速扫过纸面，仅留下纸面凸起处的颜色，产生粗糙的肌理效果</td>
              </tr>
              <tr>
                <td><b>撒盐法</b></td>
                <td>Salt Texture</td>
                <td>在未干的水彩颜料上撒盐，盐粒吸收水分后形成独特的雪花状肌理</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">4.3 油画与丙烯技法</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>厚涂</b></td>
                <td>Impasto</td>
                <td>用厚重的颜料堆积出可见笔触和浮雕般的肌理效果，梵高为代表</td>
              </tr>
              <tr>
                <td><b>罩染</b></td>
                <td>Glazing</td>
                <td>在干透的底层上薄薄地涂一层透明颜料，层层叠加产生深邃、通透的色彩效果</td>
              </tr>
              <tr>
                <td><b>擦涂</b></td>
                <td>Scumbling</td>
                <td>用干燥的笔将不透明浅色薄擦在深色底层上，产生朦胧的光感效果</td>
              </tr>
              <tr>
                <td><b>直接画法</b></td>
                <td>Alla Prima / Direct Painting</td>
                <td>在颜料未干时一次性完成的画法，追求鲜活生动的即兴效果</td>
              </tr>
              <tr>
                <td><b>间接画法</b></td>
                <td>Indirect Painting</td>
                <td>分多个干燥层次逐步完成的画法，通过底色→明暗→罩染的程序实现精细控制</td>
              </tr>
              <tr>
                <td><b>底色 / 有色底</b></td>
                <td>Underpainting / Ground</td>
                <td>在正式作画前铺设的基础色层，影响上层色彩的冷暖和整体调性</td>
              </tr>
              <tr>
                <td><b>肥盖瘦</b></td>
                <td>Fat over Lean</td>
                <td>油画中上层颜料含油量应高于下层的原则，防止画面龟裂</td>
              </tr>
              <tr>
                <td><b>调色刀</b></td>
                <td>Palette Knife</td>
                <td>金属薄片工具，用于调色和直接在画布上刮涂颜料，产生棱角分明的肌理</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">4.4 版画术语</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>凸版</b></td>
                <td>Relief Printing</td>
                <td>在版面上刻去不需要的部分，凸起部分着墨印刷；木刻（Woodcut）为典型代表</td>
              </tr>
              <tr>
                <td><b>凹版</b></td>
                <td>Intaglio</td>
                <td>在金属版面上刻出凹槽，墨水填入凹槽后印刷；包括铜版画（Etching）等</td>
              </tr>
              <tr>
                <td><b>平版</b></td>
                <td>Lithography</td>
                <td>利用油水不相溶原理在平面石版或锌版上制版印刷的技术</td>
              </tr>
              <tr>
                <td><b>丝网版</b></td>
                <td>Screen Printing / Serigraphy</td>
                <td>用丝网模版将油墨挤压转印到承印物上，安迪·沃霍尔的标志性技法</td>
              </tr>
              <tr>
                <td><b>版数</b></td>
                <td>Edition</td>
                <td>版画作品的印刷总份数，如 "3/50" 表示总版数50张中的第3张</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 5. 中国画专项术语 ==================== */}
        <h2 className="lesson-section-title">五、中国画专项术语 (Chinese Painting)</h2>

        <p className="lesson-paragraph">
          中国画拥有独立于西方美术的完整术语体系，其词汇根植于数千年的书画实践、
          文人哲学和品评传统。许多术语如<em>皴法</em>、<em>笔法</em>等，在英语中没有精确对应词，
          通常以拼音音译加解释的方式呈现。掌握这些术语，是理解中国画独特审美逻辑的钥匙。
        </p>

        <h3 className="lesson-subsection-title">5.1 笔法与墨法</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>中锋</b></td>
                <td>Center-tip</td>
                <td>笔尖在笔画中间运行的用笔方式，线条圆润浑厚，"如锥画沙"</td>
              </tr>
              <tr>
                <td><b>侧锋</b></td>
                <td>Side-tip / Oblique brush</td>
                <td>笔杆倾斜，笔腹着纸，线条一边光滑一边毛糙，表现力丰富</td>
              </tr>
              <tr>
                <td><b>逆锋</b></td>
                <td>Reverse-tip</td>
                <td>逆着笔画方向行笔，笔锋内敛，线条苍劲老辣</td>
              </tr>
              <tr>
                <td><b>拖笔</b></td>
                <td>Dragging brush</td>
                <td>笔杆顺着行笔方向拖行，常用于画柳条、藤蔓等柔软线条</td>
              </tr>
              <tr>
                <td><b>藏锋</b></td>
                <td>Concealed tip</td>
                <td>起笔和收笔时将笔锋藏在笔画内部，线条含蓄内敛</td>
              </tr>
              <tr>
                <td><b>露锋</b></td>
                <td>Exposed tip</td>
                <td>起笔或收笔时露出笔锋的尖端，线条锐利外露，富有锐气</td>
              </tr>
              <tr>
                <td><b>焦墨</b></td>
                <td>Scorched ink</td>
                <td>含水极少的浓墨，色黑而涩，笔触干枯苍茫，黄宾虹晚年多用</td>
              </tr>
              <tr>
                <td><b>浓墨</b></td>
                <td>Dense / Heavy ink</td>
                <td>墨色深重饱满，用于画面中需要强调的部分</td>
              </tr>
              <tr>
                <td><b>重墨</b></td>
                <td>Strong ink</td>
                <td>浓度介于浓墨和淡墨之间，是画面中量最大的墨色层次</td>
              </tr>
              <tr>
                <td><b>淡墨</b></td>
                <td>Light ink</td>
                <td>含水较多的淡灰色墨，用于远景、云雾和渲染</td>
              </tr>
              <tr>
                <td><b>清墨</b></td>
                <td>Clear ink</td>
                <td>极淡的墨，近乎清水带微灰，用于最远处的虚化渲染</td>
              </tr>
              <tr>
                <td><b>泼墨</b></td>
                <td>Splash ink / Splashed ink</td>
                <td>将大量墨水泼洒于纸上，利用水墨自然流动形成意象的大写意技法</td>
              </tr>
              <tr>
                <td><b>破墨</b></td>
                <td>Broken ink</td>
                <td>在未干的墨色上加入不同浓淡的墨，使墨色互相渗透融合的技法</td>
              </tr>
              <tr>
                <td><b>积墨</b></td>
                <td>Accumulated ink</td>
                <td>层层叠加干透后的墨色，逐步增加浓度和厚度，龚贤、黄宾虹擅长此法</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">5.2 皴法</h3>

        <p className="lesson-paragraph">
          <span className="term">皴法<span className="term-en">Cun method / Texture stroke</span></span>
          是中国山水画中表现山石、树皮纹理的笔法系统。不同的皴法凝结了不同地域山川的视觉特征，
          是中国山水画最核心的技法语汇。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>披麻皴</b></td>
                <td>Hemp-fiber stroke</td>
                <td>如散乱麻纤维般的细长弧线，表现南方土质丘陵的柔和山势，董源首创</td>
              </tr>
              <tr>
                <td><b>斧劈皴</b></td>
                <td>Axe-cut stroke</td>
                <td>如斧头劈砍般的短促方折笔触，表现北方坚硬岩石的刚劲棱角，李唐代表</td>
              </tr>
              <tr>
                <td><b>雨点皴</b></td>
                <td>Raindrop stroke</td>
                <td>密集的短点排列如雨点，表现山石粗粝的表面质感，范宽常用</td>
              </tr>
              <tr>
                <td><b>折带皴</b></td>
                <td>Folded-ribbon stroke</td>
                <td>横向折叠如飘带般的线条，表现水边层叠的岩石，倪瓒创用</td>
              </tr>
              <tr>
                <td><b>米点皴</b></td>
                <td>Mi-dot stroke</td>
                <td>以横向墨点层层叠积表现江南烟雨朦胧的山景，米芾、米友仁父子创立</td>
              </tr>
              <tr>
                <td><b>荷叶皴</b></td>
                <td>Lotus-leaf stroke</td>
                <td>如荷叶叶脉般由中心向下放射的线条，表现圆润的山峰形态</td>
              </tr>
              <tr>
                <td><b>解索皴</b></td>
                <td>Unraveled-rope stroke</td>
                <td>如拆散的绳索般扭曲缠绕的线条，由披麻皴变化而来，元代王蒙擅长</td>
              </tr>
              <tr>
                <td><b>牛毛皴</b></td>
                <td>Ox-hair stroke</td>
                <td>极细密的短线如牛毛般覆盖山石表面，也是王蒙的标志性皴法</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">5.3 画法与画科</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>工笔</b></td>
                <td>Gongbi / Fine-brushwork</td>
                <td>以精细、工整的线条和层层渲染为特征的画法，追求形似与细腻</td>
              </tr>
              <tr>
                <td><b>写意</b></td>
                <td>Xieyi / Freehand</td>
                <td>以简练概括的笔墨抒发主观意趣的画法，"不求形似，但求神似"</td>
              </tr>
              <tr>
                <td><b>兼工带写</b></td>
                <td>Combined Gongbi and Xieyi</td>
                <td>兼用工笔的精细与写意的放逸，取两者之长的折中画法</td>
              </tr>
              <tr>
                <td><b>白描</b></td>
                <td>Line drawing / Baimiao</td>
                <td>仅用墨线勾勒造型、不施色彩的绘画技法，李公麟为白描大师</td>
              </tr>
              <tr>
                <td><b>没骨</b></td>
                <td>Boneless (Mogu)</td>
                <td>不用墨线勾勒轮廓，直接以色彩或墨渲染形象的画法</td>
              </tr>
              <tr>
                <td><b>山水画</b></td>
                <td>Landscape Painting (Shanshui)</td>
                <td>以山川自然景色为主要描绘对象的画科，中国画三大画科之一</td>
              </tr>
              <tr>
                <td><b>花鸟画</b></td>
                <td>Flower-and-Bird Painting</td>
                <td>以花卉、鸟虫、鱼兽为题材的画科，借物抒情，寄寓人文意涵</td>
              </tr>
              <tr>
                <td><b>人物画</b></td>
                <td>Figure Painting</td>
                <td>以人物为主题的画科，涵盖肖像、仕女、道释、风俗等子类</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">5.4 材料与理论</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>文房四宝</b></td>
                <td>Four Treasures of the Study</td>
                <td>中国传统书画的四种基本工具：笔、墨、纸、砚</td>
              </tr>
              <tr>
                <td><b>宣纸</b></td>
                <td>Xuan Paper / Rice Paper</td>
                <td>中国画和书法的传统用纸，以安徽泾县产的青檀皮纸为最佳</td>
              </tr>
              <tr>
                <td><b>生宣</b></td>
                <td>Raw Xuan</td>
                <td>未经处理的宣纸，吸水性强，墨色晕散自如，适合写意画</td>
              </tr>
              <tr>
                <td><b>熟宣</b></td>
                <td>Treated / Sized Xuan</td>
                <td>经矾水加工的宣纸，不吸水渗墨，适合工笔画的精细渲染</td>
              </tr>
              <tr>
                <td><b>半生熟</b></td>
                <td>Semi-raw Xuan</td>
                <td>介于生宣与熟宣之间的宣纸，吸水性适中，兼顾晕染与控制</td>
              </tr>
              <tr>
                <td><b>谢赫六法</b></td>
                <td>Six Principles of Xie He</td>
                <td>南齐谢赫提出的绘画品评六条准则：气韵生动、骨法用笔、应物象形、随类赋彩、经营位置、传移模写</td>
              </tr>
              <tr>
                <td><b>气韵生动</b></td>
                <td>Spirit Resonance / Vitality</td>
                <td>谢赫六法之首，指作品应当传达出内在的生命力和精神气息，被视为最高品评标准</td>
              </tr>
              <tr>
                <td><b>三远法</b></td>
                <td>Three Distances</td>
                <td>郭熙在《林泉高致》中提出的山水画空间表现法：高远、深远、平远</td>
              </tr>
              <tr>
                <td><b>南北宗</b></td>
                <td>Northern and Southern Schools</td>
                <td>明代董其昌提出的画史分类理论，南宗尚文人写意水墨，北宗重院体工丽青绿</td>
              </tr>
              <tr>
                <td><b>题款</b></td>
                <td>Inscription / Colophon</td>
                <td>画家在画面上题写的诗文、创作说明或赠语，是画面构图的有机组成部分</td>
              </tr>
              <tr>
                <td><b>钤印</b></td>
                <td>Seal / Stamping</td>
                <td>在画面上钤盖印章，包括姓名章、闲章等，与题款共同构成"诗书画印"四位一体</td>
              </tr>
              <tr>
                <td><b>诗书画印</b></td>
                <td>Poetry, Calligraphy, Painting, and Seal</td>
                <td>中国文人画的四种艺术要素合一的理想，是文人画区别于其他绘画传统的重要特征</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 6. 美术史流派术语 ==================== */}
        <h2 className="lesson-section-title">六、美术史流派术语 (Art Movements)</h2>

        <p className="lesson-paragraph">
          理解美术史上的主要流派是鉴赏能力的基石。每个流派都是对前一时代的回应——
          或继承发展，或彻底反叛。以下按大致年代顺序列出西方及东亚主要美术流派，
          帮助你在美术馆或阅读中快速定位作品的历史坐标。
        </p>

        <h3 className="lesson-subsection-title">6.1 古典至近代西方流派</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>文艺复兴</b></td>
                <td>Renaissance</td>
                <td>14—16世纪以意大利为中心的文化复兴运动，强调古典美学、透视法和人文主义精神</td>
              </tr>
              <tr>
                <td><b>风格主义</b></td>
                <td>Mannerism</td>
                <td>16世纪中后期介于文艺复兴和巴洛克之间的风格，追求人体夸张、色彩奇诡和空间紧张</td>
              </tr>
              <tr>
                <td><b>巴洛克</b></td>
                <td>Baroque</td>
                <td>17世纪盛行的华丽风格，强调动态、戏剧性光影和情感冲击力，鲁本斯、贝尼尼为代表</td>
              </tr>
              <tr>
                <td><b>洛可可</b></td>
                <td>Rococo</td>
                <td>18世纪法国的精致装饰风格，色彩柔和、题材轻快，华托与弗拉戈纳尔为代表</td>
              </tr>
              <tr>
                <td><b>新古典主义</b></td>
                <td>Neoclassicism</td>
                <td>18世纪末以古希腊罗马为典范的复古风格，追求理性、秩序和崇高，大卫为代表</td>
              </tr>
              <tr>
                <td><b>浪漫主义</b></td>
                <td>Romanticism</td>
                <td>19世纪初反对新古典理性的运动，崇尚情感、想象和自然的崇高力量，德拉克罗瓦为代表</td>
              </tr>
              <tr>
                <td><b>写实主义</b></td>
                <td>Realism</td>
                <td>19世纪中叶主张如实反映社会现实的运动，库尔贝宣言"只画眼睛能看到的东西"</td>
              </tr>
              <tr>
                <td><b>前拉斐尔派</b></td>
                <td>Pre-Raphaelite Brotherhood</td>
                <td>1848年英国画家团体，追求拉斐尔以前的中世纪风格，注重细节和自然色彩</td>
              </tr>
              <tr>
                <td><b>印象派</b></td>
                <td>Impressionism</td>
                <td>1870年代法国运动，在户外捕捉光影瞬间变化，笔触可见、色彩明亮，莫奈为代表</td>
              </tr>
              <tr>
                <td><b>后印象派</b></td>
                <td>Post-Impressionism</td>
                <td>1880—1900年代继印象派之后的多元探索，塞尚重结构、梵高重表达、高更重象征</td>
              </tr>
              <tr>
                <td><b>新印象主义 / 点彩派</b></td>
                <td>Neo-Impressionism / Pointillism</td>
                <td>以科学的色彩理论为基础，用纯色小点并置让观者视觉混色，修拉为代表</td>
              </tr>
              <tr>
                <td><b>象征主义</b></td>
                <td>Symbolism</td>
                <td>19世纪末以梦境、神话和隐喻为题材的运动，反对写实，追求精神性表达</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">6.2 现代至当代西方流派</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>野兽派</b></td>
                <td>Fauvism</td>
                <td>20世纪初以马蒂斯为首的运动，使用大胆、非自然的纯色和简化造型</td>
              </tr>
              <tr>
                <td><b>立体主义</b></td>
                <td>Cubism</td>
                <td>毕加索和布拉克创立，将对象分解为几何形体并从多角度同时表现</td>
              </tr>
              <tr>
                <td><b>表现主义</b></td>
                <td>Expressionism</td>
                <td>通过扭曲形象和强烈色彩表达内心情感的运动，蒙克、基尔希纳为代表</td>
              </tr>
              <tr>
                <td><b>未来主义</b></td>
                <td>Futurism</td>
                <td>1909年意大利运动，歌颂速度、机械和现代生活的动感</td>
              </tr>
              <tr>
                <td><b>达达主义</b></td>
                <td>Dadaism</td>
                <td>一战期间的反艺术运动，以荒诞、偶然和挑衅质疑一切传统价值，杜尚为代表</td>
              </tr>
              <tr>
                <td><b>超现实主义</b></td>
                <td>Surrealism</td>
                <td>1920年代探索潜意识和梦境的运动，达利、马格利特为代表</td>
              </tr>
              <tr>
                <td><b>抽象主义</b></td>
                <td>Abstraction</td>
                <td>完全脱离具象再现、以纯粹形式元素构成画面的艺术方向</td>
              </tr>
              <tr>
                <td><b>抽象表现主义</b></td>
                <td>Abstract Expressionism</td>
                <td>二战后以纽约为中心的运动，波洛克的行动绘画与罗斯科的色域绘画为两大方向</td>
              </tr>
              <tr>
                <td><b>波普艺术</b></td>
                <td>Pop Art</td>
                <td>1960年代以大众文化和消费品图像为素材的运动，沃霍尔、利希滕斯坦为代表</td>
              </tr>
              <tr>
                <td><b>极简主义</b></td>
                <td>Minimalism</td>
                <td>1960年代追求形式极度简化的运动，使用基本几何形和工业材料，强调"少即是多"</td>
              </tr>
              <tr>
                <td><b>观念艺术</b></td>
                <td>Conceptual Art</td>
                <td>强调观念重于形式的艺术方向，认为"想法本身就是艺术"</td>
              </tr>
              <tr>
                <td><b>装置艺术</b></td>
                <td>Installation Art</td>
                <td>在特定空间中组合多种材料和媒介创造沉浸式体验的艺术形式</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">6.3 东亚流派与概念</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>文人画</b></td>
                <td>Literati Painting (Wenrenhua)</td>
                <td>由文人士大夫群体发展的绘画传统，重笔墨意趣和个人修养，轻匠气和形似</td>
              </tr>
              <tr>
                <td><b>院体画</b></td>
                <td>Court Academy Painting</td>
                <td>宫廷画院系统下的绘画风格，强调精工细丽、格法严谨</td>
              </tr>
              <tr>
                <td><b>浮世绘</b></td>
                <td>Ukiyo-e</td>
                <td>日本江户时代的彩色木版画，描绘市井风俗和风景，葛饰北斋为代表</td>
              </tr>
              <tr>
                <td><b>琳派</b></td>
                <td>Rinpa</td>
                <td>日本装饰主义画派，以金箔、大胆构图和自然主题著称，尾形光琳为代表</td>
              </tr>
              <tr>
                <td><b>日本主义</b></td>
                <td>Japonisme</td>
                <td>19世纪下半叶欧洲受日本艺术影响的风潮，深刻影响了印象派的构图和色彩</td>
              </tr>
              <tr>
                <td><b>水墨画</b></td>
                <td>Ink Wash Painting (Sumi-e)</td>
                <td>以墨与水为主要材料的东亚绘画形式，强调笔墨韵味和留白意境</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 7. 人体与解剖术语 ==================== */}
        <h2 className="lesson-section-title">七、人体与解剖术语 (Figure & Anatomy)</h2>

        <p className="lesson-paragraph">
          人体是绘画中最复杂也最令人着迷的主题。从古希腊雕塑到当代人体速写，
          对人体结构和比例的理解始终是造型艺术的核心课题。以下术语涵盖了人体绘画中最常用的概念。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>对立式平衡</b></td>
                <td>Contrapposto</td>
                <td>人体重心落在一条腿上、躯干产生S形扭转的站姿，源自古希腊雕塑</td>
              </tr>
              <tr>
                <td><b>动态线</b></td>
                <td>Line of Action / Gesture Line</td>
                <td>贯穿人体或姿态主要运动方向的弧线，是速写捕捉动势的第一笔</td>
              </tr>
              <tr>
                <td><b>动态速写</b></td>
                <td>Gesture Drawing</td>
                <td>在极短时间内（30秒至2分钟）快速捕捉人体动势和节奏的练习方法</td>
              </tr>
              <tr>
                <td><b>头身比</b></td>
                <td>Head Proportion</td>
                <td>以头部长度为单位衡量全身比例的方法；成人标准约为7.5—8个头长</td>
              </tr>
              <tr>
                <td><b>三庭五眼</b></td>
                <td>Face Proportions (Three Courts, Five Eyes)</td>
                <td>中国传统面部比例法则：面部纵向三等分（发际—眉—鼻底—下颌），横向五等分（各一眼宽）</td>
              </tr>
              <tr>
                <td><b>骨骼</b></td>
                <td>Skeleton</td>
                <td>人体的硬性支撑框架，理解骨骼是准确描绘人体比例和关节活动的基础</td>
              </tr>
              <tr>
                <td><b>肌肉</b></td>
                <td>Musculature</td>
                <td>附着在骨骼上的软组织，决定人体表面的起伏形态和运动能力</td>
              </tr>
              <tr>
                <td><b>体块概括</b></td>
                <td>Block-in / Mannequin</td>
                <td>将人体各部分简化为基本几何体（方块、圆柱、球体）以便理解结构和透视</td>
              </tr>
              <tr>
                <td><b>人体写生</b></td>
                <td>Life Drawing / Figure Drawing</td>
                <td>对着真人模特进行的绘画练习，是学院美术训练的核心课程</td>
              </tr>
              <tr>
                <td><b>重心</b></td>
                <td>Center of Gravity</td>
                <td>人体平衡的关键点，大约在肚脐位置；站立时重心垂线落在两脚之间</td>
              </tr>
              <tr>
                <td><b>等高点</b></td>
                <td>Anatomical Landmarks</td>
                <td>人体表面可触及的骨骼标志点，如锁骨、肩峰、髂前上棘等，用于定位比例</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 8. 鉴赏与修复术语 ==================== */}
        <h2 className="lesson-section-title">八、鉴赏与修复术语 (Appreciation & Conservation)</h2>

        <p className="lesson-paragraph">
          艺术鉴赏不仅是感性体验，更有一套系统化的分析方法和专业词汇。
          同时，了解基本的修复和保存术语，有助于理解我们今天所看到的古代作品
          为何呈现出那样的面貌——时间、材料和修复手段都在不断重塑着艺术品的"真实"状态。
        </p>

        <h3 className="lesson-subsection-title">8.1 鉴赏方法</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>形式分析</b></td>
                <td>Formal Analysis</td>
                <td>从线条、色彩、构图、空间等视觉形式元素入手分析作品的方法，不涉及题材内容</td>
              </tr>
              <tr>
                <td><b>图像学</b></td>
                <td>Iconography</td>
                <td>研究艺术作品中图像符号的含义和象征意义的学问，潘诺夫斯基为代表学者</td>
              </tr>
              <tr>
                <td><b>图像志</b></td>
                <td>Iconology</td>
                <td>在图像学基础上进一步探讨图像背后的文化意义和时代精神</td>
              </tr>
              <tr>
                <td><b>风格分析</b></td>
                <td>Stylistic Analysis</td>
                <td>通过比较艺术家的技法特征和形式语言，判断作品的时代、流派和归属</td>
              </tr>
              <tr>
                <td><b>构成</b></td>
                <td>Formal Structure</td>
                <td>画面中视觉元素的组织关系，包括比例、节奏、对比、统一等原则</td>
              </tr>
              <tr>
                <td><b>母题</b></td>
                <td>Motif</td>
                <td>在艺术作品中反复出现的视觉元素或主题，如骷髅、镜子、水果等</td>
              </tr>
              <tr>
                <td><b>虚荣画</b></td>
                <td>Vanitas</td>
                <td>以骷髅、枯花、沙漏等象征死亡和时间流逝的静物画传统，提醒世间万物皆空</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">8.2 材料与修复</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>English Term</th>
                <th>定义 / 解释</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>龟裂纹</b></td>
                <td>Craquelure</td>
                <td>油画表面因颜料老化收缩而产生的细密裂纹网络，有时作为鉴定年代的依据</td>
              </tr>
              <tr>
                <td><b>底层画</b></td>
                <td>Underpainting</td>
                <td>正式画面下方的预备性画层，X光检测可揭示底层画中的构思变化（Pentimento）</td>
              </tr>
              <tr>
                <td><b>悔改痕迹</b></td>
                <td>Pentimento</td>
                <td>画家在创作过程中修改构图后被上层颜料覆盖的痕迹，随时间推移可能重新显现</td>
              </tr>
              <tr>
                <td><b>清洗</b></td>
                <td>Cleaning</td>
                <td>去除画面表面陈旧光油、污垢和后人添加的重绘层，恢复原始色彩的修复步骤</td>
              </tr>
              <tr>
                <td><b>光油 / 清漆</b></td>
                <td>Varnish</td>
                <td>涂在画面表面的透明保护层，可统一色调、增加光泽并保护颜料层</td>
              </tr>
              <tr>
                <td><b>修复</b></td>
                <td>Restoration</td>
                <td>对受损艺术品进行修补、重绘以恢复原貌的操作</td>
              </tr>
              <tr>
                <td><b>保存 / 保护</b></td>
                <td>Conservation</td>
                <td>以最小干预原则维护艺术品现状、延缓其老化的科学方法</td>
              </tr>
              <tr>
                <td><b>托裱</b></td>
                <td>Mounting / Lining</td>
                <td>中国书画的装裱工艺；西方油画中"衬托"（Lining）是在旧画布背面加贴新画布的修复技术</td>
              </tr>
              <tr>
                <td><b>颜料分析</b></td>
                <td>Pigment Analysis</td>
                <td>使用化学或光谱方法鉴定颜料成分，帮助确定创作年代和真伪</td>
              </tr>
              <tr>
                <td><b>红外反射成像</b></td>
                <td>Infrared Reflectography (IRR)</td>
                <td>利用红外光穿透颜料层，揭示底层素描和构图草稿的无损检测技术</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 结语 ==================== */}
        <h2 className="lesson-section-title">结语</h2>

        <p className="lesson-paragraph">
          一本好的术语词典不是用来背诵的，而是用来<b>查阅</b>和<b>回顾</b>的。建议你在学习每一章新内容时，
          先快速浏览对应类别的术语表，建立概念框架；在完成练习后，再回来核对术语的精确含义，
          检验自己的理解是否到位。
        </p>

        <p className="lesson-paragraph">
          语言塑造思维——当你能够准确运用<em>明暗交界线</em>（Core Shadow）、<em>互补色</em>（Complementary Colors）、
          <em>披麻皴</em>（Hemp-fiber stroke）这些术语时，你观察世界的方式也会随之改变。
          你将不再只是"看到"一幅画，而是能够<b>解读</b>它、<b>分析</b>它、与它展开深层对话。
        </p>

        <div className="lesson-info-box">
          <b>持续更新</b>：本词典收录了约 <b>160</b> 条核心美术术语。随着学习的深入，
          你可以在空白处添加自己遇到的新词汇和个人理解——最好的词典，永远是你自己编纂的那一本。
        </div>

        <blockquote className="lesson-quote">
          <p>学习绘画的本质，就是学习观看的方式。而每一个精确的术语，
            都为你的观看增添了一个新的维度。</p>
          <div className="lesson-quote-source">—— 贝蒂·爱德华 (Betty Edwards)，《像艺术家一样思考》</div>
        </blockquote>

      </div>
    </div>
  );
};

export default GlossaryLesson;
