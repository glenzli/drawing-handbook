import React from 'react';
import { ArtworkImage } from './ArtworkImage';

/**
 * Chapter 8 — 素描 (Drawing & Sketching)
 *
 * Covers the complete discipline of drawing as the foundation of all
 * visual arts: definition & historical significance, tools & materials,
 * hatching techniques, structural/constructive drawing, tonal/value
 * drawing, plaster-cast studies, quick sketch vs long study, and
 * an appreciation of master draftsmen from East and West.
 */
export const DrawingLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        {/* ===== Title ===== */}
        <h1 className="lesson-title">素描</h1>
        <div className="lesson-title-en">Drawing &amp; Sketching — The Foundation of All Visual Arts</div>

        {/* ================================================================
            SECTION 1 — 素描的定义与地位
            ================================================================ */}
        <h2 className="lesson-section-title">一、素描的定义与地位</h2>

        <p className="lesson-paragraph">
          <span className="term">素描<span className="term-en">Drawing</span></span>，
          是一切造型艺术的基础。从最广义的角度看，素描是指以单色（或极少的颜色）在二维平面上
          通过线条、明暗和质感来再现三维形体的艺术实践。无论你最终选择油画、水彩、雕塑还是数字艺术，
          素描能力都是你最核心的<b>视觉思维工具</b>。
        </p>

        <p className="lesson-paragraph">
          在意大利文艺复兴时期，一个关键词主宰了所有艺术家的工作室——
          <span className="term">disegno<span className="term-en">设计/素描</span></span>。
          这个词同时意味着"图画"和"设计/构思"，它将动手描绘与智性构思合为一体。
          佛罗伦萨学派认为 <em>disegno</em> 是绘画、雕塑和建筑这三种艺术的共同父亲（<em>padre delle tre arti</em>）。
          瓦萨里在《艺苑名人传》中更是将其提升到了近乎神圣的地位：素描不仅是手上的技巧，
          更是心灵对自然法则的领悟。
        </p>

        <blockquote className="lesson-quote">
          <p>素描是艺术的诚实。</p>
          <div className="lesson-quote-source">—— 让-奥古斯特-多米尼克·安格尔（Jean-Auguste-Dominique Ingres）</div>
        </blockquote>

        <p className="lesson-paragraph">
          安格尔的这句名言揭示了素描最本质的特点：它不容伪装。在色彩中，你可以用瑰丽的调子掩盖造型上的软弱；
          但在素描面前，每一根线条都暴露着画家对形体的<b>理解深度</b>、对比例的<b>判断力</b>，
          以及对空间的<b>感知能力</b>。素描是最直接的"思维可视化"——铅笔到纸面的距离，
          就是思想到现实的距离。
        </p>

        <h3 className="lesson-subsection-title">素描的类型</h3>

        <p className="lesson-paragraph">
          根据目的和完成度，素描通常可以分为以下几种类型：
        </p>

        <ul className="lesson-list">
          <li>
            <b><span className="term">习作<span className="term-en">Study</span></span></b>
            ——为了研究某个特定问题（如手部结构、衣褶走向、光影变化）而进行的练习性绘画。
            列奥纳多·达·芬奇的笔记本中充满了各种局部习作。
          </li>
          <li>
            <b><span className="term">草图<span className="term-en">Sketch</span></span></b>
            ——快速捕捉灵感或记录视觉印象的速写。强调自发性和即时性，不追求精致完成。
          </li>
          <li>
            <b><span className="term">底稿<span className="term-en">Preparatory Drawing</span></span></b>
            ——为正式创作（如油画或壁画）做准备的详细图稿。拉斐尔的卡通（cartoon）底稿就是经典案例。
          </li>
          <li>
            <b><span className="term">完成素描<span className="term-en">Finished Drawing</span></span></b>
            ——作为独立艺术品而精心完成的素描作品。安格尔的铅笔肖像画即是最高典范，
            它们本身就是完整的、自足的艺术杰作。
          </li>
        </ul>

        <div className="lesson-info-box">
          <p>
            <b>核心概念：</b>素描不仅仅是"黑白画"或"用铅笔画画"这么简单。它是一种<b>思维方式</b>——
            通过观察、分析和简化，将复杂的三维世界转译为二维平面上的视觉语言。
            米开朗基罗说过："一个人用脑而非用手来画画。"（Si dipinge col cervello et non con le mani.）
          </p>
        </div>

        {/* ================================================================
            SECTION 2 — 工具材料 (Tools & Materials)
            ================================================================ */}
        <h2 className="lesson-section-title">二、工具材料</h2>

        <p className="lesson-paragraph">
          工欲善其事，必先利其器。素描工具虽然看似简单——铅笔和纸——但每一种材料的特性
          都会深刻影响最终效果。了解工具，是掌握素描的第一步。
        </p>

        <h3 className="lesson-subsection-title">铅笔：H-B-F 分级系统</h3>

        <p className="lesson-paragraph">
          现代素描铅笔采用<span className="term">H-B-F 分级系统<span className="term-en">Graphite Grading Scale</span></span>
          来标识软硬程度。这套系统由20世纪初的铅笔制造商标准化而来：
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/pencil_grades_chart.png"
            alt="铅笔硬度分级"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">铅笔硬度体系：H（Hard）代表硬度，B（Black）代表黑度。数字越大，特性越明显。HB为标准中性。</div>
        </div>

        <ul className="lesson-list">
          <li>
            <b>H 系列（Hard）</b>——从 H 到 9H，数字越大越硬。笔芯中粘土比例高，
            线条浅淡、精确，适合精密制图和浅色调。
          </li>
          <li>
            <b>B 系列（Black/Bold）</b>——从 B 到 9B，数字越大越软。石墨比例高，
            线条浓黑、柔软，适合暗部渲染和表现力强的草稿。
          </li>
          <li>
            <b>F（Fine Point）</b>——介于 H 和 HB 之间，保持较长时间的尖锐笔尖，
            适合精细线条。
          </li>
          <li>
            <b>HB</b>——正中间的硬度，日常书写和一般素描最常用的起始硬度。
          </li>
        </ul>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>铅笔型号</th>
                <th>硬度</th>
                <th>色调</th>
                <th>最佳用途</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>9H – 6H</td>
                <td>极硬</td>
                <td>极浅灰</td>
                <td>建筑制图、精密轮廓、隐形辅助线</td>
              </tr>
              <tr>
                <td>5H – 3H</td>
                <td>硬</td>
                <td>浅灰</td>
                <td>技术绘图、浅色调铺设、精细细节</td>
              </tr>
              <tr>
                <td>2H – H</td>
                <td>中硬</td>
                <td>中浅灰</td>
                <td>轮廓起稿、亮面过渡、精确线条</td>
              </tr>
              <tr>
                <td>F – HB</td>
                <td>中等</td>
                <td>中灰</td>
                <td>通用素描、日常写生、初学者练习</td>
              </tr>
              <tr>
                <td>B – 2B</td>
                <td>中软</td>
                <td>中深灰</td>
                <td>一般明暗、人像写生、速写</td>
              </tr>
              <tr>
                <td>3B – 4B</td>
                <td>软</td>
                <td>深灰</td>
                <td>强调暗部、人物素描、表现性线条</td>
              </tr>
              <tr>
                <td>5B – 6B</td>
                <td>很软</td>
                <td>浓黑</td>
                <td>浓重阴影、大面积铺调、速写</td>
              </tr>
              <tr>
                <td>7B – 9B</td>
                <td>极软</td>
                <td>深黑（有光泽）</td>
                <td>最深暗部、大胆表现、艺术创作</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 实用建议</div>
          <p>
            初学者不必一次性购买全套铅笔。建议先备齐 <b>2H、HB、2B、4B、6B</b> 五支，
            即可覆盖从精细线条到浓重暗部的全部需求。随着经验增长，再根据自己的习惯扩充。
          </p>
        </div>

        <h3 className="lesson-subsection-title">炭笔与炭条</h3>

        <p className="lesson-paragraph">
          <span className="term">炭笔<span className="term-en">Charcoal</span></span>是另一种经典的素描工具，
          历史甚至比铅笔更为久远——史前人类在洞穴中使用的烧焦木棒，就是最原始的炭笔。
          炭笔按照制作方式和形态分为三大类：
        </p>

        <ul className="lesson-list">
          <li>
            <b><span className="term">柳枝炭<span className="term-en">Vine Charcoal</span></span></b>
            ——将柳枝或葡萄藤在密封容器中烧制而成。质地极软，粉末感强，容易擦除和修改。
            是起稿和大面积铺调的理想选择，但附着力弱，需要喷定画液保护。
          </li>
          <li>
            <b><span className="term">压缩炭<span className="term-en">Compressed Charcoal</span></span></b>
            ——将炭粉与粘合剂混合后压制成条或块。硬度和浓度均高于柳枝炭，能产生非常深沉的黑色。
            不易擦除，适合最终的暗部强调。
          </li>
          <li>
            <b><span className="term">炭铅笔<span className="term-en">Charcoal Pencil</span></span></b>
            ——将压缩炭芯包裹在木杆中。兼具炭笔的柔软表现力和铅笔的可控性，
            适合需要精细线条与炭笔效果兼顾的场景。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">纸张的选择</h3>

        <p className="lesson-paragraph">
          素描纸的选择同样至关重要。纸张的三个关键参数是：
          <span className="term">克重<span className="term-en">Weight</span></span>（g/m²，决定厚度和耐用性）、
          <span className="term">纹理/齿感<span className="term-en">Tooth/Texture</span></span>（表面粗糙程度）和
          <span className="term">酸碱性<span className="term-en">Acid-free</span></span>（决定长期保存性）。
        </p>

        <ul className="lesson-list">
          <li>
            <b><span className="term">热压纸<span className="term-en">Hot-pressed</span></span></b>
            ——表面光滑平整，适合精密铅笔素描和细腻的线条表现。钢笔画也常用此类纸张。
          </li>
          <li>
            <b><span className="term">冷压纸<span className="term-en">Cold-pressed</span></span></b>
            ——表面有明显凹凸纹理，能"咬住"更多炭粉和石墨，适合炭笔素描和需要丰富质感的作品。
          </li>
          <li>
            <b>中等纹理素描纸</b>——介于两者之间，是最通用的选择。品牌如 Strathmore 400 系列、
            Canson 素描本都属于此类。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">橡皮与辅助工具</h3>

        <p className="lesson-paragraph">
          在素描中，<b>橡皮不仅是改错工具，更是一种"绘画工具"</b>。
          不同类型的橡皮有截然不同的用途：
        </p>

        <ul className="lesson-list">
          <li>
            <b><span className="term">可塑橡皮<span className="term-en">Kneaded Eraser</span></span></b>
            ——可以揉捏成任意形状，通过按压而非摩擦来提取石墨。不会产生碎屑，
            可以轻柔地提亮局部区域，是素描最常用的橡皮。
          </li>
          <li>
            <b><span className="term">硬橡皮<span className="term-en">Vinyl/Plastic Eraser</span></span></b>
            ——擦除力强，能彻底清除石墨痕迹。适合需要干净边缘的修改。
          </li>
          <li>
            <b><span className="term">电动橡皮<span className="term-en">Electric Eraser</span></span></b>
            ——精确擦除极小区域，常用于在暗色调中"画出"高光细节。
          </li>
        </ul>

        <p className="lesson-paragraph">
          其他重要辅助工具还包括：
          <span className="term">纸擦笔<span className="term-en">Blending Stump/Tortillon</span></span>
          ——用于柔和过渡和细部混合；
          <span className="term">定画液<span className="term-en">Fixative</span></span>
          ——喷涂于完成作品表面以防止蹭花，分为工作型（可继续覆盖）和终稿型两种；
          以及各类直尺、曲线板和比例尺。
        </p>

        <div className="lesson-warning-box">
          <p>
            <b>⚠ 注意：</b>使用定画液时务必在通风良好的环境中操作，保持30厘米以上的喷涂距离，
            薄薄多层地喷涂。单次喷涂过厚会导致作品颜色变深、纸面泛黄。
            柳枝炭作品尤其需要定画液保护，否则稍一触碰就会模糊。
          </p>
        </div>

        {/* ================================================================
            SECTION 3 — 排线技法 (Hatching Techniques)
            ================================================================ */}
        <h2 className="lesson-section-title">三、排线技法</h2>

        <p className="lesson-paragraph">
          <span className="term">排线<span className="term-en">Hatching</span></span>是素描中最基本的
          造调手法——通过有规律地排列线条来创造灰度和质感。不同的排线方式会产生截然不同的
          视觉效果和情感表达。掌握排线，是掌握素描语言的关键。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/hatching_techniques.png"
            alt="六种排线技法对比"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">六种排线/调子技法对比：平行排线、交叉排线、轮廓排线、点彩法、揉擦法、涂鸦式排线</div>
        </div>

        <h3 className="lesson-subsection-title">平行排线</h3>

        <p className="lesson-paragraph">
          <span className="term">平行排线<span className="term-en">Parallel Hatching</span></span>
          是最基础的排线方式：用一组方向一致、间距均匀的平行线条来铺设色调。
          线条越密集，色调越深；越稀疏，色调越浅。平行排线的关键在于<b>手腕的稳定性</b>和
          <b>线条的一致性</b>——每一根线都应该有明确的起笔和收笔，避免两端弯曲或颤抖。
          初学者应当从练习均匀、平直的平行线开始，逐步加快速度，培养肌肉记忆。
        </p>

        <h3 className="lesson-subsection-title">交叉排线</h3>

        <p className="lesson-paragraph">
          <span className="term">交叉排线<span className="term-en">Cross-hatching</span></span>
          是在平行排线基础上叠加第二层（甚至第三、第四层）方向不同的线条。
          通过层层叠加，可以在不增大每根线条压力的情况下逐渐加深色调，
          实现极为丰富的<b>明暗渐变</b>。交叉排线是古典素描大师最常用的技法，
          丢勒和伦勃朗的版画中都充满了精妙的交叉排线。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 交叉排线的角度控制</div>
          <p>
            第二层线条与第一层的交叉角度通常在 <b>30°–60°</b> 之间效果最好。
            如果两层线条接近垂直（90°），会产生生硬的"网格"感；如果角度太小（接近平行），
            两层线条会视觉上混为一体，失去交叉排线应有的密度感。
          </p>
        </div>

        <h3 className="lesson-subsection-title">轮廓排线</h3>

        <p className="lesson-paragraph">
          <span className="term">轮廓排线<span className="term-en">Contour Hatching</span></span>
          是一种特殊的排线方式：线条不是沿固定方向排列，而是<b>跟随物体表面的起伏转折</b>。
          想象你把一根细线缠绕在一个圆柱体上——那些线条的弯曲方式就是轮廓排线的方向。
          这种技法既能表现色调，又能强烈暗示三维体积感，是文艺复兴大师们最推崇的技法之一。
        </p>

        <h3 className="lesson-subsection-title">点彩法</h3>

        <p className="lesson-paragraph">
          <span className="term">点彩法<span className="term-en">Stippling</span></span>
          完全放弃了线条，改用<b>密集的小点</b>来建立色调。点越密，色调越深；点越疏，
          色调越浅。点彩法产生的效果极为细腻柔和，没有明显的方向性，
          特别适合表现柔软的肌肤质感和微妙的光影过渡。缺点是极为耗时——
          一幅精细的点彩素描可能需要数十小时的耐心点绘。
        </p>

        <h3 className="lesson-subsection-title">涂抹混合</h3>

        <p className="lesson-paragraph">
          <span className="term">涂抹混合<span className="term-en">Blending/Smudging</span></span>
          是用纸擦笔、手指或棉布将石墨/炭粉直接揉开，产生连续的、无颗粒感的灰度过渡。
          这种技法可以创造极为平滑的渐变效果，常见于超写实素描和人像作品中。
          然而，过度依赖涂抹会使作品显得"油腻"而缺乏力度——古典素描训练中，
          教师往往限制学生使用涂抹，要求用纯排线来塑造一切。
        </p>

        <h3 className="lesson-subsection-title">涂鸦式排线</h3>

        <p className="lesson-paragraph">
          <span className="term">涂鸦式排线<span className="term-en">Scribble Hatching</span></span>
          采用自由、随意的曲线运动来填充区域，产生松散而富有能量的视觉效果。
          虽然看似潦草，但优秀的涂鸦式排线实际上需要很好的力度控制——
          在保持随意感的同时准确控制整体色调。这种技法在表现性素描和当代插画中非常流行。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>排线技法</th>
                <th>难度</th>
                <th>速度</th>
                <th>效果特点</th>
                <th>最佳应用</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>平行排线</td>
                <td>★★☆☆☆</td>
                <td>快</td>
                <td>整齐有序，方向感强</td>
                <td>基础练习、建筑素描、背景铺调</td>
              </tr>
              <tr>
                <td>交叉排线</td>
                <td>★★★☆☆</td>
                <td>中</td>
                <td>层次丰富，可精确控制</td>
                <td>古典素描、版画、人像细节</td>
              </tr>
              <tr>
                <td>轮廓排线</td>
                <td>★★★★☆</td>
                <td>中</td>
                <td>强调体积，形体感强</td>
                <td>人体解剖、雕塑感素描</td>
              </tr>
              <tr>
                <td>点彩法</td>
                <td>★★★☆☆</td>
                <td>极慢</td>
                <td>细腻柔和，无方向性</td>
                <td>肖像细节、科学插图</td>
              </tr>
              <tr>
                <td>涂抹混合</td>
                <td>★★☆☆☆</td>
                <td>快</td>
                <td>平滑渐变，照片质感</td>
                <td>超写实素描、肌肤质感</td>
              </tr>
              <tr>
                <td>涂鸦排线</td>
                <td>★★★☆☆</td>
                <td>快</td>
                <td>松散有活力，表现力强</td>
                <td>速写、概念设计、表现性素描</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ================================================================
            SECTION 4 — 结构素描 (Structural / Constructive Drawing)
            ================================================================ */}
        <h2 className="lesson-section-title">四、结构素描</h2>

        <p className="lesson-paragraph">
          <span className="term">结构素描<span className="term-en">Structural / Constructive Drawing</span></span>
          是一种强调<b>内在结构</b>而非表面光影的素描方法。它的核心理念是：
          在动笔表现明暗之前，先要深刻理解物体的<b>三维构成</b>。
          正如建筑师在装饰墙面之前必须先搭好框架一样，画家在渲染光影之前必须先"建造"形体。
        </p>

        <h3 className="lesson-subsection-title">几何体概括法</h3>

        <p className="lesson-paragraph">
          结构素描的第一步是将复杂形体<b>概括为基本几何体</b>——
          <span className="term">球体<span className="term-en">Sphere</span></span>、
          <span className="term">圆柱体<span className="term-en">Cylinder</span></span>、
          <span className="term">立方体<span className="term-en">Cube</span></span>和
          <span className="term">圆锥体<span className="term-en">Cone</span></span>。
          塞尚曾说："用圆柱体、球体和锥体来处理自然。"这句话正是结构素描的精髓。
        </p>

        <blockquote className="lesson-quote">
          <p>用圆柱体、球体和圆锥体来处理自然中的一切事物。</p>
          <div className="lesson-quote-source">—— 保罗·塞尚（Paul Cézanne），致埃米尔·贝纳尔的信，1904年</div>
        </blockquote>

        <p className="lesson-paragraph">
          例如，人体头部可以概括为一个<b>卵形体</b>（修改过的球体）；
          颈部是一个<b>倾斜的圆柱体</b>；躯干是一个<b>带弧度的方盒子</b>；
          四肢是一系列<b>逐渐变细的圆锥柱体</b>。通过这种方式，再复杂的形体都可以被"拆解"
          为若干可理解的简单几何关系。
        </p>

        <h3 className="lesson-subsection-title">剖面分析法</h3>

        <p className="lesson-paragraph">
          <span className="term">剖面分析<span className="term-en">Cross-section Analysis</span></span>
          是结构素描的进阶技法：想象一把刀在物体的不同位置横切，观察每个切面的形状。
          在人体素描中，这意味着理解手臂在不同位置的截面——从圆形的肩部过渡到椭圆形的前臂，
          再到扁平的手腕。通过在形体上画出这些"横截环"，可以极大地增强体积感和空间感。
        </p>

        <h3 className="lesson-subsection-title">线框方法</h3>

        <p className="lesson-paragraph">
          <span className="term">线框法<span className="term-en">Wireframe Approach</span></span>
          借鉴了3D建模中的概念：用"透明"的线条画出物体，仿佛它是由金属丝弯折而成。
          这意味着画出那些在真实视角中被遮挡的背面轮廓线——例如画一个圆柱体时，
          不仅画可见的正面曲线，还画出背面被遮挡的曲线（通常用虚线表示）。
          这种方法迫使画家真正"理解"形体在空间中的完整存在，而不仅仅是复制一个视角的剪影。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>推荐学习资源：</b>格伦·维尔普（Glenn Vilppu）的《维尔普素描手册》（<em>Vilppu Drawing Manual</em>）
            和乔治·布里奇曼（George Bridgman）的《人体结构与艺术》（<em>Constructive Anatomy</em>）
            是结构素描领域最权威的两本教材。维尔普强调"没有规则，只有工具"的灵活态度，
            而布里奇曼则以其标志性的块面分解法（wedging）闻名。两者互补，建议都仔细研读。
          </p>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 练习方法</div>
          <p>
            从身边的日常物品开始练习结构素描：一个苹果是球体，一个杯子是圆柱体，
            一本书是长方体。先用极轻的线条画出几何体的"骨架"，标注中心线和对称轴，
            然后在几何体的基础上逐步修正为物体的真实轮廓。<b>每天坚持练习10-15分钟</b>，
            一个月后你会发现自己对形体的理解有质的飞跃。
          </p>
        </div>

        {/* ================================================================
            SECTION 5 — 明暗素描 (Tonal / Value Drawing)
            ================================================================ */}
        <h2 className="lesson-section-title">五、明暗素描</h2>

        <p className="lesson-paragraph">
          如果说结构素描关注的是"形体的建造"，那么
          <span className="term">明暗素描<span className="term-en">Tonal / Value Drawing</span></span>
          关注的就是"光线的表演"。通过精确地再现物体表面的光影变化，
          明暗素描可以在二维纸面上创造出惊人的三维幻觉。
        </p>

        <h3 className="lesson-subsection-title">全调子渲染</h3>

        <p className="lesson-paragraph">
          <span className="term">全调子渲染<span className="term-en">Full-value Rendering</span></span>
          是指在一幅素描中完整地表现从最亮的白到最暗的黑之间的全部灰度层次。
          一般而言，我们将灰度分为<b>五个基本色调</b>：
        </p>

        <ol className="lesson-list">
          <li><b>高光（Highlight）</b>——光线直接照射的最亮点，通常留白。</li>
          <li><b>亮面（Light）</b>——受光面的一般区域，浅灰色调。</li>
          <li><b>中间调（Halftone）</b>——光影交界的过渡区域，中灰色调。</li>
          <li><b>暗面（Shadow）</b>——背光面的核心区域，深灰至黑色。</li>
          <li><b>反光（Reflected Light）</b>——暗面中由环境光反射产生的微弱亮度。</li>
        </ol>

        <p className="lesson-paragraph">
          此外，还有<span className="term">明暗交界线<span className="term-en">Terminator / Core Shadow</span></span>
          （亮面与暗面相交的最深色带）和<span className="term">投影<span className="term-en">Cast Shadow</span></span>
          （物体遮挡光线后在其他表面上投下的阴影）。理解这些光影要素及其相互关系，
          是进行明暗素描的理论基础。
        </p>

        <h3 className="lesson-subsection-title">眯眼观察法</h3>

        <p className="lesson-paragraph">
          <span className="term">眯眼观察<span className="term-en">Squinting</span></span>
          是所有素描教师反复强调的技巧：通过半眯双眼，模糊视觉中的细节，
          只看到大块的<b>明暗色团</b>（value masses）。这个简单的动作极为有效——
          它帮助你跳过纷繁的细节，直接把握画面的大关系。安格尔曾告诫学生：
          "先看到大关系，细节最后再说。"
        </p>

        <h3 className="lesson-subsection-title">从亮到暗的渐进法</h3>

        <p className="lesson-paragraph">
          成熟的素描流程通常遵循<b>从浅到深</b>的原则：先用浅色调铺设整体明暗关系，
          确认大的色调布局正确后，再逐步加深暗部，最后添加最深的重音和最亮的高光。
          这种方法的好处是始终保持对整体画面的把控——如果一开始就把某处画得极深，
          后续就很难调整整体平衡了。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>"色调地图"方法（Value Map）：</b>在正式开始渲染之前，先制作一幅小尺寸的
            色调缩略图（thumbnail value study），用3-5个灰度层次概括画面的明暗分布。
            这幅"地图"只需几分钟即可完成，却能为后续数小时的正式绘画提供可靠的导航。
            许多画家一生都保持着这个习惯。
          </p>
        </div>

        <div className="lesson-warning-box">
          <p>
            <b>⚠ 常见错误——过早过深：</b>初学者最常犯的错误是在素描早期就把暗部画到最深，
            导致后期无法在此基础上进一步区分明暗层次。记住，铅笔素描的最大暗度是有限的——
            如果你在中间调就用尽了最暗的色调，那么暗面和投影就无处可去了。
            始终给最深的黑色"留余量"，确保画面具有完整的色调阶梯。
          </p>
        </div>

        {/* ================================================================
            SECTION 6 — 石膏像写生 (Plaster Cast Drawing)
            ================================================================ */}
        <h2 className="lesson-section-title">六、石膏像写生</h2>

        <p className="lesson-paragraph">
          走进世界上几乎任何一所专业美术学院，你都会看到教室里排列着白色的
          <span className="term">石膏像<span className="term-en">Plaster Cast</span></span>。
          这种看似古老的教学方式已经延续了数百年，至今仍是学院派素描训练的核心环节。
          为什么石膏像如此重要？
        </p>

        <h3 className="lesson-subsection-title">石膏像训练的价值</h3>

        <ul className="lesson-list">
          <li>
            <b>排除色彩干扰</b>——石膏的纯白色消除了固有色和材质差异的影响，
            让学生能够专注于<b>形体</b>和<b>光影</b>这两个核心问题。
          </li>
          <li>
            <b>对象静止不动</b>——不同于活体模特，石膏像永远不会疲劳、移动或更换姿势，
            允许学生花数天甚至数周来完成一幅长期作业。
          </li>
          <li>
            <b>古典美的标本</b>——大多数石膏像翻制自古希腊、罗马的雕塑杰作，
            其比例和形体代表了经过千年筛选的最高造型标准。
          </li>
          <li>
            <b>可复制、可比较</b>——全世界的美术学院使用同一批石膏模具，
            学生之间、甚至跨越世纪的学生作品之间可以直接对比。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">学院派训练的递进体系</h3>

        <p className="lesson-paragraph">
          传统美术学院，特别是受俄罗斯<span className="term">列宾美术学院<span className="term-en">Repin Institute</span></span>
          体系影响的院校，遵循严格的递进训练路径：
        </p>

        <ol className="lesson-list">
          <li>
            <b>几何体阶段</b>——从正方体、球体、圆柱体、圆锥体开始，
            学习基本的透视关系和光影规律。这是最基础但绝不可跳过的阶段。
          </li>
          <li>
            <b>静物组合</b>——将多个几何体和简单器物组合在一起，
            学习构图、空间关系和物体间的明暗对比。
          </li>
          <li>
            <b>石膏装饰纹样</b>——如<em>茛苕叶</em>（Acanthus）浮雕等古典装饰，
            训练对复杂曲线和起伏的表现能力。
          </li>
          <li>
            <b>石膏五官</b>——大卫像的眼、鼻、口、耳的局部放大石膏，
            作为人像素描的过渡训练。
          </li>
          <li>
            <b>石膏胸像</b>——如阿格里帕（Agrippina）、伏尔泰（Voltaire）等经典胸像，
            综合训练头部结构、五官刻画和光影表现。
          </li>
          <li>
            <b>石膏全身像</b>——如维纳斯·德·米洛（Venus de Milo）、
            拉奥孔（Laocoön）等全身或大半身雕塑，是石膏训练的最高难度。
          </li>
        </ol>

        <blockquote className="lesson-quote">
          <p>
            石膏像训练并非目的本身，而是通往自然写生的桥梁。
            在石膏面前学到的形体感知能力，将在面对活的模特时发挥决定性作用。
          </p>
          <div className="lesson-quote-source">—— 契斯恰科夫（Pavel Chistyakov），俄罗斯学院派素描教育奠基人</div>
        </blockquote>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 石膏写生的基本步骤</div>
          <p>
            1. <b>定位构图</b>——确定石膏像在画面中的位置和大小比例。<br />
            2. <b>大形概括</b>——用直线切出石膏像的整体外轮廓和主要转折。<br />
            3. <b>结构分析</b>——画出中心线、对称轴和主要的结构转折线。<br />
            4. <b>明暗大关系</b>——区分受光面和背光面，铺设整体明暗。<br />
            5. <b>深入刻画</b>——逐步细化五官、衣褶等细节，加强对比。<br />
            6. <b>整体调整</b>——退远观察，统一画面，调整整体色调平衡。
          </p>
        </div>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F1%2F1d%2FLaocoon_Pio-Clementino_Inv1059-1064-1067.jpg%2F800px-Laocoon_Pio-Clementino_Inv1059-1064-1067.jpg"
            alt="拉奥孔群像"
          />
          <div className="artwork-caption">
            <div className="artwork-title">拉奥孔与儿子们（Laocoön and His Sons）</div>
            <div className="artwork-meta">约公元前27年 · 大理石 · 梵蒂冈博物馆</div>
            <div className="artwork-description">
              这尊被米开朗基罗称为"所有艺术作品中最伟大的奇迹"的古希腊雕塑，
              是世界各地美术学院中最常被翻制为石膏像的作品之一。
              其复杂的人体扭转、极端的肌肉张力和丰富的光影变化，
              为素描训练提供了无与伦比的挑战和学习价值。
            </div>
          </div>
        </div>

        {/* ================================================================
            SECTION 7 — 速写与慢写 (Quick Sketch vs Long Study)
            ================================================================ */}
        <h2 className="lesson-section-title">七、速写与慢写</h2>

        <p className="lesson-paragraph">
          素描训练中，<span className="term">速写<span className="term-en">Quick Sketch</span></span>
          和<span className="term">长期作业<span className="term-en">Long Study</span></span>
          是两种互补的训练模式。它们锻炼的是截然不同的能力：速写培养直觉和概括力，
          长期作业磨练耐心和精确度。优秀的画家需要在两者之间取得平衡。
        </p>

        <h3 className="lesson-subsection-title">速写训练</h3>

        <p className="lesson-paragraph">
          速写是指在极短的时间内——通常从 <b>30秒</b> 到 <b>5分钟</b>——
          快速捕捉对象的本质特征。时间的压力迫使画家放弃一切次要的细节，
          只抓住最关键的动态、比例和形态。
        </p>

        <h4 className="lesson-h4">常见速写练习时间设置</h4>

        <ul className="lesson-list">
          <li>
            <b>30秒速写（Gesture Drawing）</b>——捕捉人物的动态线和整体姿态。
            不要求任何细节，甚至不要求线条闭合。训练的是对运动和力量的本能感知。
          </li>
          <li>
            <b>2分钟速写</b>——在动态基础上增加基本比例和主要的形体关系。
            可以尝试概括头、胸腔和骨盆的位置和倾斜。
          </li>
          <li>
            <b>5分钟速写</b>——有足够的时间来建立基本的比例、简单的明暗和少量的结构细节。
            这是日常速写练习中最常用的时长。
          </li>
        </ul>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 培养日常速写习惯</div>
          <p>
            每天坚持画 <b>10-15分钟</b> 的速写，哪怕只是在通勤路上用手机查看参考图来画。
            速写不追求完美——追求的是<b>观察的频率</b>和<b>手眼协调的持续训练</b>。
            一年365天的速写积累，效果远远超过偶尔一次几小时的集中训练。
          </p>
        </div>

        <h3 className="lesson-subsection-title">城市速写运动</h3>

        <p className="lesson-paragraph">
          <span className="term">城市速写<span className="term-en">Urban Sketching</span></span>
          是21世纪初兴起的全球性速写运动。2007年，记者和插画家加布里埃尔·坎帕纳里奥
          （Gabriel Campanario）在西雅图创立了"Urban Sketchers"社群，
          倡导"在现场（on location）用速写记录生活和城市"的理念。
          这个运动迅速席卷全球，如今在数十个国家拥有活跃的分支机构和年度活动。
          城市速写强调：在现场观察写生而非对照片画画；真实记录所见而非想象创造；
          用速写来讲述每座城市和每个人的故事。
        </p>

        <h3 className="lesson-subsection-title">长期作业</h3>

        <p className="lesson-paragraph">
          与速写相对的是<span className="term">长期作业<span className="term-en">Long Study</span></span>——
          耗时数小时到数十小时（甚至更长）的严谨素描作品。传统学院的长期素描作业可能要求
          学生在同一幅画上持续工作 <b>20-60个课时</b>（每课时约3小时），
          逐步深入地刻画每一个细节。
        </p>

        <p className="lesson-paragraph">
          长期作业训练的核心能力包括：<b>持续观察的耐心</b>——在数十小时中始终保持对对象的
          新鲜感知；<b>整体把控力</b>——在局部深入的同时不丧失对全局的统一感；
          以及<b>精确的造型能力</b>——在大量的时间投入中将形体和光影推向极致的准确。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>平衡之道：</b>理想的素描训练应当同时包含大量速写和适量的长期作业。
            俄罗斯美术教育家推荐的比例大约是：<b>70% 的练习时间用于速写和短期练习，
            30% 用于长期深入作业</b>。速写保持你的敏锐和活力，长期作业则磨练你的
            深度和精度。两者缺一不可。
          </p>
        </div>

        {/* ================================================================
            SECTION 8 — 素描大师赏析
            ================================================================ */}
        <h2 className="lesson-section-title">八、素描大师赏析</h2>

        <p className="lesson-paragraph">
          学习素描的最好方式之一，就是深入研究那些伟大的素描大师。
          他们的作品不仅展示了技巧的巅峰，更揭示了素描作为一门独立艺术所能达到的
          表现力和深度。以下是几位在素描领域留下了不朽遗产的大师。
        </p>

        {/* --- Leonardo --- */}
        <h3 className="lesson-subsection-title">列奥纳多·达·芬奇（Leonardo da Vinci, 1452–1519）</h3>

        <p className="lesson-paragraph">
          达·芬奇或许是人类历史上最伟大的素描家。他的笔记本中留下了超过<b>13,000页</b>的
          文字和图画——从人体解剖到机械发明，从植物研究到水流动态，
          素描是他认知和探索世界的主要方式。达·芬奇的素描兼具科学的精确性和艺术的优美感，
          他的<b>银尖笔</b>（silverpoint）人像习作和红粉笔（red chalk）解剖研究，
          至今仍是素描艺术的最高标杆。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F3%2F38%2FLeonardo_da_Vinci_-_presumed_self-portrait_-_WGA12798.jpg%2F800px-Leonardo_da_Vinci_-_presumed_self-portrait_-_WGA12798.jpg"
            alt="达·芬奇自画像"
          />
          <div className="artwork-caption">
            <div className="artwork-title">自画像（推定）</div>
            <div className="artwork-meta">列奥纳多·达·芬奇 · 约1512年 · 红粉笔 · 都灵皇家图书馆</div>
            <div className="artwork-description">
              这幅红粉笔素描被广泛认为是达·芬奇的自画像，画于他约60岁时。
              面部的交叉排线精湛而富有层次，深邃的眼睛和飘逸的胡须展现了
              文艺复兴巨匠的智慧与尊严。注意观察其排线方向——达·芬奇是左撇子，
              因此他的排线方向与右手画家相反，从右上到左下。
            </div>
          </div>
        </div>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F0%2F04%2FLeonardo_da_Vinci_-_Anatomical_studies_of_the_shoulder_-_WGA12824.jpg%2F800px-Leonardo_da_Vinci_-_Anatomical_studies_of_the_shoulder_-_WGA12824.jpg"
            alt="达·芬奇肩部解剖研究"
          />
          <div className="artwork-caption">
            <div className="artwork-title">肩部解剖研究</div>
            <div className="artwork-meta">列奥纳多·达·芬奇 · 约1510年 · 钢笔与墨水 · 温莎城堡皇家收藏</div>
            <div className="artwork-description">
              达·芬奇亲自解剖了30多具人体，留下了大量极为精确的解剖素描。
              这些图画将肌肉和骨骼以多角度呈现，甚至包括"爆炸图"式的分解展示——
              比现代医学教科书的插图早了整整三百年。
              科学的严谨性与艺术的优美性在这些素描中达到了完美的统一。
            </div>
          </div>
        </div>

        {/* --- Michelangelo --- */}
        <h3 className="lesson-subsection-title">米开朗基罗（Michelangelo Buonarroti, 1475–1564）</h3>

        <p className="lesson-paragraph">
          如果说达·芬奇的素描以精密和优雅著称，那么米开朗基罗的素描则以
          <b>力量和体积</b>闻名于世。作为雕塑家出身的画家，米开朗基罗的素描具有
          强烈的雕塑感——每一根线条似乎都在用力塑造着肌肉和骨骼的隆起与凹陷。
          他的人体素描展现了对人体结构的超凡理解：扭转的躯干、紧绷的肌肉、
          戏剧性的动态，无一不传达着无与伦比的力量感。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F76%2FStudies_of_a_reclining_male_nude%252C_by_Michelangelo.jpg%2F800px-Studies_of_a_reclining_male_nude%252C_by_Michelangelo.jpg"
            alt="米开朗基罗男性裸体习作"
          />
          <div className="artwork-caption">
            <div className="artwork-title">斜倚男性裸体习作</div>
            <div className="artwork-meta">米开朗基罗 · 约1511年 · 红粉笔 · 泰特美术馆</div>
            <div className="artwork-description">
              这幅红粉笔素描是为西斯廷天顶画《亚当的创造》准备的人体习作。
              注意米开朗基罗如何用轮廓排线强调肌肉的隆起和转折，每一组线条都精确地
              跟随着人体表面的起伏方向。人物的体积感极为强烈——仿佛可以伸手触摸到
              那些结实的肌肉组织。
            </div>
          </div>
        </div>

        {/* --- Ingres --- */}
        <h3 className="lesson-subsection-title">安格尔（Jean-Auguste-Dominique Ingres, 1780–1867）</h3>

        <p className="lesson-paragraph">
          安格尔是素描精确性的最高代言人。他的铅笔肖像画以惊人的精确和优雅而闻名——
          仅用简洁的线条就能捕捉人物的神态、性格和社会身份。
          安格尔极度重视<b>轮廓线的纯粹性</b>：他相信一条完美的轮廓线本身就包含了
          光影、体积和质感的全部信息。他曾说："轮廓线中包含了素描的四分之三加上多一半。"
          这种对线条近乎偏执的追求，使他的铅笔肖像成为了素描艺术中最精致的珍品。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F46%2FJean_Auguste_Dominique_Ingres_-_Mme_Victor_Baltard%252C_n%25C3%25A9e_Adeline_Lequeux%252C_and_her_Daughter%252C_Paule_-_Google_Art_Project.jpg%2F800px-Jean_Auguste_Dominique_Ingres_-_Mme_Victor_Baltard%252C_n%25C3%25A9e_Adeline_Lequeux%252C_and_her_Daughter%252C_Paule_-_Google_Art_Project.jpg"
            alt="安格尔铅笔肖像画"
          />
          <div className="artwork-caption">
            <div className="artwork-title">巴尔塔尔夫人及其女儿</div>
            <div className="artwork-meta">安格尔 · 1836年 · 铅笔 · 私人收藏</div>
            <div className="artwork-description">
              安格尔的铅笔肖像是古典素描的最高典范。注意面部仅用极精微的明暗处理，
              而衣物则用果断流畅的线条概括。这种"面部精刻、身体简括"的处理方式
              是安格尔肖像素描的标志性特征——用最经济的手段创造最丰富的视觉层次。
            </div>
          </div>
        </div>

        {/* --- Kollwitz --- */}
        <h3 className="lesson-subsection-title">珂勒惠支（Käthe Kollwitz, 1867–1945）</h3>

        <p className="lesson-paragraph">
          如果说前面几位大师展现了素描的技术巅峰，那么德国艺术家
          <span className="term">珂勒惠支<span className="term-en">Käthe Kollwitz</span></span>
          则向我们展示了素描的<b>情感深度</b>。她以炭笔和石版画为主要媒介，
          创作了大量反映底层人民苦难的作品——饥饿的母亲、死亡的孩子、战争的恐怖。
          她的炭笔素描以粗犷有力的笔触、强烈的明暗对比和深沉的人道主义精神而打动世人。
          鲁迅先生特别推崇珂勒惠支，称她的艺术是"在贫穷和死亡中挣扎的人们的呐喊"。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F44%2FK%25C3%25A4the_Kollwitz%252C_Selbstbildnis_%25281924%2529.jpg%2F800px-K%25C3%25A4the_Kollwitz%252C_Selbstbildnis_%25281924%2529.jpg"
            alt="珂勒惠支自画像"
          />
          <div className="artwork-caption">
            <div className="artwork-title">自画像</div>
            <div className="artwork-meta">珂勒惠支 · 1924年 · 石版画 · 珂勒惠支博物馆</div>
            <div className="artwork-description">
              珂勒惠支一生创作了大量自画像。这幅石版画作品中，她用粗犷的炭笔线条
              和浓烈的明暗对比刻画了自己深沉的面容。没有任何美化和掩饰——
              只有对自我最诚实的凝视。这正是安格尔所说的"素描是艺术的诚实"
              的最动人诠释。
            </div>
          </div>
        </div>

        {/* --- Xu Beihong --- */}
        <h3 className="lesson-subsection-title">徐悲鸿（1895–1953）</h3>

        <p className="lesson-paragraph">
          <span className="term">徐悲鸿<span className="term-en">Xu Beihong</span></span>
          是将西方学院派素描系统引入中国美术教育的先驱人物。1919年赴法留学，
          师从历史画大师弗拉芒克等人，系统研习了法国学院派的素描和油画技法。
          回国后，他在中央大学艺术系（后来的南京师范大学美术学院）和北平艺专
          （后来的中央美术学院）推行严格的素描基础训练，提出了著名的主张：
          <b>"素描是一切造型艺术的基础"</b>。
        </p>

        <p className="lesson-paragraph">
          徐悲鸿的素描功力极为深厚。他的人体素描和马的动态速写，将西方学院派的
          解剖精确性与中国传统笔墨的流畅气韵巧妙地融为一体。
          他坚持认为，中国画的现代化必须以扎实的素描训练为前提——
          这一主张深刻影响了此后近一个世纪的中国美术教育体系。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ff7%2FXu_Beihong_-_Slave_and_Lion.jpg%2F800px-Xu_Beihong_-_Slave_and_Lion.jpg"
            alt="徐悲鸿奴隶与狮"
          />
          <div className="artwork-caption">
            <div className="artwork-title">奴隶与狮</div>
            <div className="artwork-meta">徐悲鸿 · 1924年 · 布面油画 · 私人收藏</div>
            <div className="artwork-description">
              虽然这是一幅油画，但它充分体现了徐悲鸿扎实的素描基础。
              人体结构的精确描绘、肌肉的力量表达和狮子的动态捕捉，
              都源自长年严格的素描训练。徐悲鸿正是通过这样的作品证明了
              他所倡导的"素描为基础"的教育理念。
            </div>
          </div>
        </div>

        <blockquote className="lesson-quote">
          <p>
            素描是一切造型艺术的基础。学画必须从素描入手，
            素描画好了，才谈得上其他。
          </p>
          <div className="lesson-quote-source">—— 徐悲鸿</div>
        </blockquote>

        {/* --- 总结 --- */}
        <h3 className="lesson-subsection-title">大师素描的共同启示</h3>

        <p className="lesson-paragraph">
          纵观这些跨越五个世纪、横跨东西方的素描大师，我们可以发现几个共同的特质：
        </p>

        <ul className="lesson-list">
          <li>
            <b>持续不断的练习</b>——达·芬奇、米开朗基罗和徐悲鸿都是终身不辍的速写者，
            每天都以素描作为思考和观察的工具。
          </li>
          <li>
            <b>深入的结构理解</b>——伟大的素描不是对表面的复制，而是对内在结构的透彻把握。
            解剖学知识和对几何形体的理解是他们共同的基石。
          </li>
          <li>
            <b>个人风格的勇敢追求</b>——每位大师都在学院训练的基础上发展出了鲜明的个人语言：
            达·芬奇的精密，米开朗基罗的力量，安格尔的优雅，珂勒惠支的激情，
            徐悲鸿的中西融合。
          </li>
          <li>
            <b>真诚的表达</b>——正如安格尔所说，素描是艺术的诚实。
            这些大师的作品之所以动人，最终是因为其中蕴含的真诚——
            对自然的真诚、对艺术的真诚、对人类情感的真诚。
          </li>
        </ul>

        <div className="lesson-info-box">
          <p>
            <b>学习建议：</b>选择一位你最欣赏的素描大师，收集并临摹他/她的作品。
            临摹不是机械地复制，而是通过亲手重走大师的笔迹来理解其<b>思考方式</b>——
            他为什么在这里用轮廓排线？她为什么在那里加重压力？
            每一个笔触背后都有一个选择，而理解这些选择，就是你成长的开始。
          </p>
        </div>

      </div>
    </div>
  );
};

export default DrawingLesson;
