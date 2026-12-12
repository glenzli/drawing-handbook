import React from 'react';
import { ArtworkImage } from './ArtworkImage';
import { CorridorPair } from '../studies/perspective/Arcade';
import { ElevationPair, PerspectiveOverlay, SupperStudy } from './PerspectiveOverlay';

export const PerspectiveLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        {/* ======== Title ======== */}
        <h1 className="lesson-title">透视原理</h1>
        <div className="lesson-title-en">Perspective — The Geometry of Seeing</div>

        <p className="lesson-paragraph">
          把一本厚书平放在桌上，坐着看一眼，再站起来看。露出的封面多了，书脊却没有变长。
          现在保持眼睛的位置，沿桌边把书转过一点。书上彼此平行的两条边，画到纸上该有多斜？
          <b>透视</b>（<em>Perspective</em>）从这些观察开始。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>先试一笔。</b>把下面的门廊看作一只大盒子。关掉辅助线，用铅笔在纸上画下屋顶和墙脚的四条长边。
            顺着每一条边轻轻延长，猜一猜它们会在哪里相遇。打开辅助线，核对你刚才的判断。
          </p>
        </div>

        <PerspectiveOverlay />

        {/* ================================================================
            SECTION 1: 透视的历史
            ================================================================ */}
        <h2 className="lesson-section-title">一、透视的历史</h2>

        <h3 className="lesson-subsection-title">1.1 画家怎样安排远近</h3>
        <p className="lesson-paragraph">
          画面上一只脚挡住另一只脚，前后关系便已显现。古埃及画家还用上下分栏来组织人物。
          在<a href="https://www.britishmuseum.org/sites/default/files/2025-08/Nebamun_tomb_paintings_teacher_notes.pdf#page=4" target="_blank" rel="noreferrer">内巴蒙墓室的宴饮图</a>中，
          上下两排人物分坐成组。分栏可以区分人物和事件，上面的一排未必离观者更远。
          画中头部常取侧面，肩胸却向前展开，便于辨认身体各部。这类画法常称为<b>正面律</b>。
        </p>
        <p className="lesson-paragraph">
          再看一些中世纪圣像，宝座侧边离观者越远，间距反而越开。这种空间处理常称为
          <span className="term">反透视<span className="term-en">Reverse Perspective</span></span>。
          画家还可以把重要人物画得格外高大。读画时，要把这种身份的尺度和距离造成的大小变化分开。
        </p>

        <h3 className="lesson-subsection-title">1.2 布鲁内莱斯基的镜子</h3>
        <p className="lesson-paragraph">
          15 世纪初，佛罗伦萨建筑师<b>菲利波·布鲁内莱斯基</b>（Filippo Brunelleschi）
          画下从大教堂门口望去的洗礼堂。在传记记述的
          <a href="https://smarthistory.org/linear-perspective-brunelleschis-experiment/" target="_blank" rel="noreferrer">透视实验</a>里，
          观者从画板背后的小孔望去，举起镜子，看见画的倒影，移开镜子，看见眼前的建筑。
          小孔把眼睛限定在一个位置，使人能逐处核对屋檐、窗棂和墙角。
        </p>

        <h3 className="lesson-subsection-title">1.3 阿尔伯蒂《论绘画》与画窗</h3>
        <p className="lesson-paragraph">
          莱昂·巴蒂斯塔·阿尔伯蒂（Leon Battista Alberti）在
          <a href="https://smarthistory.org/albertis-revolution-in-painting/" target="_blank" rel="noreferrer">《论绘画》</a>（1435 年拉丁文稿）
          中把画幅比作一扇敞开的窗。隔着窗玻璃望出去，把视线经过玻璃的位置逐一点下，
          再把点连起来，就得到一幅以眼睛为中心的投影。地面上的方砖是很好的参照，
          它们在实地等宽等长，画到玻璃上却逐排变窄。
        </p>

        <h3 className="lesson-subsection-title">1.4 壁画里的小礼拜堂</h3>
        <p className="lesson-paragraph">
          在佛罗伦萨新圣母大殿，马萨乔（Masaccio）约于 1427 年绘制了
          <a href="https://smarthistory.org/early-applications-of-linear-perspective/" target="_blank" rel="noreferrer">《圣三位一体》</a>。
          看拱顶下的一格格凹板，先遮住人物，试着延长朝里去的板缝。它们会把视线引向低处，
          让站在壁画前的人感到自己正仰望一座向墙内延伸的小礼拜堂。
        </p>
        {/* ================================================================
            SECTION 2: 透视的基本概念
            ================================================================ */}
        <h2 className="lesson-section-title">二、透视的基本概念</h2>

        <p className="lesson-paragraph">
          取一张描图纸贴在窗上，闭起一只眼睛。不移动头，描一段屋檐。稍向左挪一挪，原先的线就对不上了。
          这个小练习里有三个要素，窗外的物体、眼睛所在的视点，以及两者之间的画面。
        </p>

        <h3 className="lesson-subsection-title">2.1 画面 (Picture Plane)</h3>
        <p className="lesson-paragraph">
          <span className="term">画面<span className="term-en">Picture Plane</span></span>
          是一个想象中的透明平面，垂直于观者的视线方向，位于观者和被观察场景之间。
          你可以把它想象为一块透明的玻璃板——场景中的所有三维物体，
          通过视线投射到这块玻璃上，就形成了透视图。我们的画纸或画布就代表这个画面。
        </p>

        <h3 className="lesson-subsection-title">2.2 视平线 / 地平线 (Horizon Line / Eye Level)</h3>
        <p className="lesson-paragraph">
          <span className="term">视平线<span className="term-en">Horizon Line</span></span>
          是过眼睛的水平面与画面的交线。眼前有一堵墙，视平线就从墙上穿过，位置与眼睛等高。
          在画幅保持端正、视线对准画幅中心的取景方式下，平视时它穿过画心。
          站得更高，它在墙上经过的部位也更高。抬头仰看时，它在画幅上的位置反而降低。
        </p>

        <h3 className="lesson-subsection-title">2.3 灭点 / 消失点 (Vanishing Point)</h3>
        <p className="lesson-paragraph">
          <span className="term">灭点<span className="term-en">Vanishing Point</span></span>
          标记一个方向。沿走廊向深处看的两条踢脚线在实地相互平行，
          它们的像越远越靠拢，延长后交会于一点。与它们平行的天花板边缘也朝向同一点。
          <b>与画面平行的直线组在图上仍然平行</b>，没有有限的交点。
        </p>
        <div className="lesson-tip-box">
          <div className="tip-label">数一数门廊的方向</div>
          <p>
            一点、两点、三点，数的是长方体长、宽、高三个方向中有几个有限灭点。
            水平方向的有限灭点都在视平线上，竖向的灭点在它上方或下方。
            画面里若添一只斜放的木箱，它又会带来新的方向。<b>灭点落在纸外也要算</b>。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.4 地面 (Ground Plane)</h3>
        <p className="lesson-paragraph">
          <span className="term">地面<span className="term-en">Ground Plane</span></span>
          是场景中水平延展的平面，通常代表物体放置的基准面。
          在透视图中，地面从画面底部向视平线方向退去，视平线处即为地面的尽头（无限远处）。
          地面上的网格线是构建透视空间最常用的辅助工具。
        </p>

        <h3 className="lesson-subsection-title">2.5 视点 (Station Point / Viewpoint)</h3>
        <p className="lesson-paragraph">
          <span className="term">视点<span className="term-en">Station Point</span></span>
          是用来作投影的眼睛所在的位置。写生时用一只眼睛比量，固定头的位置，
          这样每次看到的物体遮挡关系和大小比例才能相互对得上。
        </p>

        <h3 className="lesson-subsection-title">2.6 视锥 (Cone of Vision)</h3>
        <p className="lesson-paragraph">
          从眼睛向外张开一个圆锥，把想画的景物圈在里面，可以帮助估计取景有多宽。
          这个圆锥叫<span className="term">视锥<span className="term-en">Cone of Vision</span></span>。
          常见的入门练习取约 60° 的张角，便于控制画幅边缘的拉伸。具体画多宽，取决于观看距离和构图目的。
        </p>

        <h3 className="lesson-subsection-title">2.7 术语速查表</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>中文术语</th>
                <th>英文术语</th>
                <th>定义</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>画面</td>
                <td>Picture Plane</td>
                <td>观者与场景之间的想象平面，即画布所代表的平面</td>
              </tr>
              <tr>
                <td>视平线 / 地平线</td>
                <td>Horizon Line / Eye Level</td>
                <td>过视点的水平面与画面的交线，包含水平方向的各有限灭点</td>
              </tr>
              <tr>
                <td>灭点 / 消失点</td>
                <td>Vanishing Point (VP)</td>
                <td>一组向纵深延伸的平行线在画面上的汇聚点</td>
              </tr>
              <tr>
                <td>地面</td>
                <td>Ground Plane</td>
                <td>场景中水平延展的基准平面</td>
              </tr>
              <tr>
                <td>视点</td>
                <td>Station Point / Viewpoint</td>
                <td>观者眼睛在三维空间中的精确位置</td>
              </tr>
              <tr>
                <td>视锥</td>
                <td>Cone of Vision</td>
                <td>从视点向场景张开的圆锥形范围</td>
              </tr>
              <tr>
                <td>透视线 / 汇聚线</td>
                <td>Orthogonal / Convergence Line</td>
                <td>画面中向灭点汇聚的线条</td>
              </tr>
              <tr>
                <td>横截线</td>
                <td>Transversal</td>
                <td>在一点透视的地砖图中，横贯各条纵深线的水平线</td>
              </tr>
              <tr>
                <td>短缩 / 前缩法</td>
                <td>Foreshortening</td>
                <td>物体因角度关系在视觉上被压缩的现象</td>
              </tr>
              <tr>
                <td>大气透视</td>
                <td>Atmospheric / Aerial Perspective</td>
                <td>利用色彩、明度、清晰度变化表现空间深度</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ================================================================
            SECTION 3: 一点透视
            ================================================================ */}
        <h2 className="lesson-section-title">三、一点透视</h2>

        <p className="lesson-paragraph">
          <span className="term">一点透视<span className="term-en">One-Point Perspective</span></span>
          可从正对一面竖直的墙、平视前方的情形学起。当场景中有一组主要的
          平行线沿视线方向退向远方时，这些平行线就会汇聚于一个位于视平线上的
          <b>灭点</b>。站在一条平直走廊的正中向前看，往往就有这样的感受。
        </p>

        <h3 className="lesson-subsection-title">3.1 适用场景</h3>
        <ul className="lesson-list">
          <li>笔直延伸的道路、铁路或桥梁——平行的路边线和轨道汇聚于正前方</li>
          <li>沿走廊或隧道的中轴看去，两侧墙根与天花板上向里延伸的边线指向同一个灭点</li>
          <li>平视房间内部，远墙与画面平行，侧墙的上下边向灭点收拢</li>
          <li>教堂中殿和长廊——文艺复兴建筑绘画中最经典的一点透视应用</li>
        </ul>

        <h3 className="lesson-subsection-title">3.2 构图步骤</h3>
        <CorridorPair />
        <ol className="lesson-list">
          <li><b>取景。</b>正对走廊尽头，先画远墙的矩形，再在眼睛的高度轻画视平线。</li>
          <li><b>找灭点。</b>在这条线上标出走廊纵深方向的灭点。正居中向前看时，它落在远墙中央竖线上。</li>
          <li><b>连四角。</b>从灭点经过远墙的四角，把四条线向外延长，得到墙根与天花板两侧的边线。</li>
          <li><b>铺地砖。</b>在最近的横线上等分砖宽，从分点连到灭点。观察实物，定出第一排砖的深度。延长第一块砖的对角线，过它与各条纵缝的交点画水平横缝。</li>
          <li><b>加门窗。</b>门框竖边保持直立。沿同一面墙看，等高的门楣排在同一条纵深线上，窗台也各有参照。</li>
          <li><b>收拾画面。</b>检查地砖的间距是否逐渐缩小，擦淡辅助线，最后添上明暗。</li>
        </ol>

        <h3 className="lesson-subsection-title">3.3 大师范例：达·芬奇《最后的晚餐》</h3>

        <p className="lesson-paragraph">
          餐桌的长边横贯画幅，门徒分列在基督左右。达·芬奇在他们头顶上方安排了一排排天花格，
          让人的目光顺着格线朝里走。先找出其中几条与桌边方向不同的线，再逐步揭开画上的标记。
        </p>
        <SupperStudy />

        <h3 className="lesson-subsection-title">3.4 大师范例：拉斐尔《雅典学派》</h3>

        <p className="lesson-paragraph">
          <b>拉斐尔</b>的《雅典学派》（1509—1511年）是另一幅一点透视的典范之作。
          画面展现了宏伟的古典建筑内部，连续的桶形拱顶向纵深退去，
          透视线条汇聚于画面中央柏拉图和亚里士多德两位哲学家之间。
          与《最后的晚餐》类似，拉斐尔将透视的灭点与画面的叙事焦点合一。
          但《雅典学派》更为复杂——建筑空间远比食堂宏大，地面的方格图案
          提供了精确的纵深刻度，几十位人物在透视空间中各占其位，
          既遵循几何规律又保持自然生动。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/downloads/1280px-_The_School_of_Athens__by_Raffaello_Sanzio_da_Urbino.jpg"
            alt="拉斐尔《雅典学派》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">雅典学派（The School of Athens）</div>
            <div className="artwork-meta">
              拉斐尔（Raphael）· 1509—1511年 · 湿壁画 · 梵蒂冈宗座宫
            </div>
            <div className="artwork-description">
              宏伟的古典建筑采用严格的一点透视，灭点位于柏拉图与亚里士多德之间。
              地面的方格图案提供了精确的空间刻度。注意远处拱门外的天空
              如何增强了空间深度感——这是线性透视与大气透视的结合。
            </div>
          </div>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">比较两幅画</div>
          <p>
            在纸上用两个相同的小框分别概括构图，点出灭点，再用简短的竖线代表主要人物。
            哪一位人物与灭点几乎重叠？哪两位人物分站在灭点左右？画家可以借助建筑线条安排叙事的重心。
          </p>
        </div>
        {/* ================================================================
            SECTION 4: 两点透视
            ================================================================ */}
        <h2 className="lesson-section-title">四、两点透视</h2>

        <p className="lesson-paragraph">
          <span className="term">两点透视<span className="term-en">Two-Point Perspective</span></span>
          常见于街角写生。平视前方，从一个<b>斜角</b>看同一栋建筑的两面直角相交的墙，
          每一面墙上的水平线条就会各自退向不同的灭点，形成两组汇聚线。
        </p>

        <p className="lesson-paragraph">
          回到<a href="#perspective/study" onClick={e => {
            if (location.hash === e.currentTarget.hash) document.getElementById('perspective-study')?.scrollIntoView()
          }}>门廊写生</a>，选择“两点透视”。望向门廊前角，
          左墙的两道檐线向左收拢，正面的两道向右收拢。两组边各有自己的灭点。
          试着沿一条檐线向纸外比画，留意它与视平线的距离怎样缩小。
        </p>

        <h3 className="lesson-subsection-title">4.1 适用场景</h3>
        <ul className="lesson-list">
          <li><b>建筑。</b>从斜角看一座楼，两面墙的水平边分别退向左右两个灭点</li>
          <li><b>街景。</b>站在十字路口，沿两条街道分别向远处望去</li>
          <li><b>静物。</b>把一只盒子斜放在眼前，留意盒盖上下两道边的方向</li>
          <li><b>室内。</b>面向房间的墙角，观察墙脚线从两边汇到墙角的走势</li>
        </ul>

        <h3 className="lesson-subsection-title">4.2 构图步骤</h3>
        <ol className="lesson-list">
          <li><b>确定视平线。</b>在画面上定出与眼睛等高的位置，轻画一条水平线。</li>
          <li><b>定两个灭点。</b>沿视平线向左右找两组水平边的交会处。若灭点在画外，可以在纸的两边接上废纸作辅助。</li>
          <li><b>画出前棱。</b>找出离你最近的一条竖棱，用它的长度衡量墙面的宽度。</li>
          <li><b>连上下端。</b>分别从前棱两端向左右灭点连线，定出两面墙的上下边。</li>
          <li><b>定宽度和深度。</b>在左右标出两面墙的尽头，各画一条竖线。</li>
          <li><b>画出遮住的部分。</b>从两条竖线的顶端分别连往对侧灭点，交点就是屋顶的后角。打开“只看结构”核对。</li>
        </ol>

        <div className="lesson-warning-box">
          <p>
            <b>别把两个灭点硬挤进画幅。</b>为了让尺子够到，常有人把纸外的灭点搬进来，
            这会改变墙角的开合。可以用胶带把一根线固定在画外的灭点上，用另一端轻轻扫过画纸来取方向。
          </p>
        </div>

        <h3 className="lesson-subsection-title">4.3 为什么竖线仍然直立</h3>
        <p className="lesson-paragraph">
          保持画面竖直，左右转动身体，前方的两根立柱始终与画面平行，画出来也相互平行。
          再把画面向上仰，竖线便有了向高处收拢的趋势。
          这两种变化可以在门廊图里分别用“转角”和“仰俯”来试验。
        </p>

        <h3 className="lesson-subsection-title">4.4 两个灭点能告诉你什么</h3>
        <p className="lesson-paragraph">
          当视线几乎垂直于正墙，沿正墙延伸的檐口在画上接近水平，交点远在画外。
          转到 45°，若两面墙在实地成直角、平视且取景居中，两个灭点便与画心等距。
          再比较两面墙画出来的宽度，想一想，墙本身的长度和它离你的距离是否也有影响？
        </p>

        {/* ================================================================
            SECTION 5: 三点透视
            ================================================================ */}
        <h2 className="lesson-section-title">五、三点透视</h2>

        <p className="lesson-paragraph">
          <span className="term">三点透视<span className="term-en">Three-Point Perspective</span></span>
          在两点透视的基础上增加了<b>第三个灭点</b>——这个灭点位于视平线上方或下方，
          用来汇聚所有垂直线条。斜对着楼角再仰望或俯看时，
          原本垂直的建筑边线不再平行，而是向高处或低处汇聚，
          这就是三点透视产生的原因。
        </p>

        <ElevationPair />

        <h3 className="lesson-subsection-title">5.1 仰视 — 蛙眼视角 (Worm's Eye View)</h3>
        <p className="lesson-paragraph">
          向上仰视时，第三个灭点在<b>视平线上方</b>，常落在画幅外。
          建筑物的垂直线条向顶端汇聚，越高的部分越窄，仿佛向天空收缩。
          这是城市摄影中常见的仰拍效果。在插画和漫画中，
          仰视三点透视常用来表现建筑的雄伟感和角色的压迫感。
        </p>

        <h3 className="lesson-subsection-title">5.2 俯视 — 鸟瞰视角 (Bird's Eye View)</h3>
        <p className="lesson-paragraph">
          从高处俯瞰时，第三个灭点在<b>视平线下方</b>，也可能落在画幅外。
          建筑物的垂直线条向底部汇聚，越低的部分越窄。
          鸟瞰视角常用于城市规划效果图、地图插画和动漫中的俯瞰场景，
          能有效传达空间的广阔感和高度落差。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>同一座楼，分两次看。</b>在门廊图里把眼高升到 5 米，仰俯保持 0°，这时你已经能看见屋顶，
            竖线仍然平行。再把仰俯调到负值，观察两侧立柱下端的距离。能看见顶面和竖线开始收拢，原因各有不同。
          </p>
        </div>

        <h3 className="lesson-subsection-title">5.3 在概念艺术与漫画中的应用</h3>
        <p className="lesson-paragraph">
          想让一幢楼显得巍峨，可以压低眼高，留出一大片向天空伸展的墙面。
          想表现人在高处俯看，可以将屋顶和街面都收入画框，用竖线的汇聚强调高度。
          视野大小相同时，竖向灭点离画心越近，收拢就越显著。
        </p>
        <div className="lesson-tip-box">
          <div className="tip-label">画两张小稿</div>
          <p>
            纸上并排画两个小框，仿照上图各画出门廊的大轮廓，只留几道檐线和三根柱子。
            用手遮住屋顶，单凭柱子的走势，能否认出哪一幅是从低处仰看的？
          </p>
        </div>

        {/* ================================================================
            SECTION 6: 大气透视
            ================================================================ */}
        <h2 className="lesson-section-title">六、大气透视 / 空气远近法</h2>

        <p className="lesson-paragraph">
          <span className="term">大气透视<span className="term-en">Atmospheric Perspective / Aerial Perspective</span></span>
          利用空气对景物明暗、颜色和细节的影响表现距离。光穿过长长一段空气，
          眼睛收到的既有从景物传来的光，也有沿途散射进来的光。近处清楚的纹理，远望时往往难以分辨。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/atmospheric_perspective.png"
            alt="大气透视示意图"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">山景示意。比较四层山岭的明暗范围和墨色浓淡，此处远景取冷色。</div>
        </div>

        <h3 className="lesson-subsection-title">6.1 达·芬奇与远山</h3>
        <p className="lesson-paragraph">
          远山的蓝灰色曾引起达·芬奇的注意。试在窗前找三层远近不同的树或楼，
          一层一层地看，只比较同一类物体的背光面，记下你看到的三个灰色。
          再选一天雨后或日落时重画，看看哪些变化仍然存在。
        </p>

        <h3 className="lesson-subsection-title">6.2 大气透视的三个效应</h3>
        <h4 className="lesson-h4">明暗对比 (Value Contrast)</h4>
        <p className="lesson-paragraph">
          清晨有雾时，近处的树干仍然黑，远处的树干却像隔了一层白纱。
          <b>近处与远处的差异常体现在明暗范围上。</b>远处的亮部和暗部更接近，最黑的地方往往先失去分量。
        </p>
        <h4 className="lesson-h4">色彩倾向 (Color Shift)</h4>
        <p className="lesson-paragraph">
          晴天的远山常偏蓝灰。落日照亮薄雾时，远景也可能呈金色或粉橙色。
          写生时先看看远处空气透着什么颜色，再决定该往调色盘上添哪一种颜色。
        </p>
        <h4 className="lesson-h4">边缘与细节 (Edges and Details)</h4>
        <p className="lesson-paragraph">
          近处看得见叶片，中景只分得出枝干，到远处往往只剩树冠的大轮廓。
          距离使细节在画面里变小，空气又削弱了对比。画远景时可以合并细节，保留少数起伏明确的轮廓。
        </p>

        <h3 className="lesson-subsection-title">6.3 大师范例：《岩间圣母》</h3>
        <p className="lesson-paragraph">
          打开<a href="https://collections.louvre.fr/en/ark%3A/53355/cl010062373" target="_blank" rel="noreferrer">卢浮宫藏《岩间圣母》</a>，
          先比一比人物身旁的岩石和透过石隙看见的远山。两者都画石头，用色和轮廓有何不同？
          再观察人物面颊上的柔和过渡。面部的渐隐法（Sfumato）侧重塑造形体，
          远山的空气感侧重拉开距离，两处的柔和各有用意。
        </p>

        <h3 className="lesson-subsection-title">6.4 中国山水画中的空气感</h3>
        <p className="lesson-paragraph">
          看一幅山水，先找浓墨勾勒的近石，再找淡墨点染的远峰。两山之间常留出一段纸白，
          一边的山势隐入云中，另一边又从雾里露出。把纸白暂时遮住，看看前后两层山会不会贴到一起。
          郭熙论山水有高远、深远、平远之分。读“三远”时还要看山势如何引人仰望、向里探看或平望。
        </p>

        <h3 className="lesson-subsection-title">6.5 线性透视与大气透视对比</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>比较维度</th>
                <th>线性透视 (Linear Perspective)</th>
                <th>大气透视 (Atmospheric Perspective)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>核心原理</td>
                <td>几何投影，向纵深延伸的平行线在画面上汇聚</td>
                <td>大气散射——空气改变远处物体的视觉特征</td>
              </tr>
              <tr>
                <td>使用的视觉元素</td>
                <td>线条、角度、几何关系</td>
                <td>色彩、明度、边缘清晰度</td>
              </tr>
              <tr>
                <td>理论化时代</td>
                <td>文艺复兴早期（15世纪）</td>
                <td>达·芬奇系统总结（15—16世纪）</td>
              </tr>
              <tr>
                <td>画前判断</td>
                <td>视点在哪里？哪些边彼此平行？</td>
                <td>远处的对比与色温怎样变化？</td>
              </tr>
              <tr>
                <td>最佳适用场景</td>
                <td>建筑、室内、城市等有明确直线的场景</td>
                <td>风景、自然场景、大尺度空间</td>
              </tr>
              <tr>
                <td>在中国画中的对应</td>
                <td>界画等作品对建筑边线与远近关系的经营</td>
                <td>山水画中的云雾留白、墨色浓淡变化</td>
              </tr>
              <tr>
                <td>常见错误</td>
                <td>灭点不一致、视锥过大导致畸变</td>
                <td>远景画得太清晰、色彩太鲜艳</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">把两种方法用在同一张街景上</div>
          <p>
            先用一条视平线安排街道和两侧建筑，再把窗户按近、中、远分成三组。
            最近一组画出窗棂，第二组只留明暗面，最后一组用几笔相近的灰色连成一片。
            退后几步，看看街道有没有向远处延伸。
          </p>
        </div>

        {/* ================================================================
            SECTION 7: 散点透视 — 中国画的空间观
            ================================================================ */}
        <h2 className="lesson-section-title">七、散点透视 — 中国画的空间观</h2>

        <p className="lesson-paragraph">
          画门廊的柱子时，我们把眼睛固定在一点。现在换一种看法，想象你沿河岸走，
          到桥头停下来，转身看船，又跟着人流走进街市。
          <span className="term">散点透视<span className="term-en">Shifting Perspective</span></span>
          是描述这类空间组织的一种说法。画家把从不同位置所见的景物衔接在一起，
          局部各有合适的观看角度，通篇有一条可循的路。
        </p>

        <h3 className="lesson-subsection-title">7.1 步移景异 — 移动的视点</h3>
        <p className="lesson-paragraph">
          散点透视的核心概念是<span className="term">步移景异<span className="term-en">Shifting View</span></span>。展开一幅<b>手卷</b>时，从右往左，
          每次只看眼前的一段。先看桥头，再看河面。你能看见桥身的侧面，又能俯看船舱的内部，
          仿佛自己也变换了脚下的位置。
        </p>

        <h3 className="lesson-subsection-title">7.2 经典范例：《清明上河图》</h3>
        <p className="lesson-paragraph">
          展开<a href="#chinese-art-history/study">张择端《清明上河图》手卷</a>，
          从汴京郊外向城中看。先在汴河大桥一带停下，看看桥上的行人、桥下的船，
          再看两岸屋顶各露出多大一片。进入城门时，留意视线如何沿着街道改换方向。
        </p>
        <h3 className="lesson-subsection-title">7.3 手卷如何连接两段景色</h3>
        <p className="lesson-paragraph">
          手卷往往只展出一段，下一段逐渐进入视野时，前一段还留在记忆里。
          弯曲的河道、穿过画面的道路、一片掩映的树丛，都能引人从一处走到另一处。
          看一看画家在哪些地方把景物画得密，在哪些地方又留出一段水面，让目光歇息。
        </p>
        <div className="lesson-info-box">
          <p>
            <b>手卷小练习。</b>把一条窄纸折成三段。分别从门外、窗前、桌边画同一间屋子，
            用一条连续的地板缝或桌沿把相邻两段接起来。逐段展开，请身旁的人循着线条说说自己走到了哪里。
          </p>
        </div>

        {/* ================================================================
            SECTION 8: 透视中的常见错误
            ================================================================ */}
        <h2 className="lesson-section-title">八、透视中的常见错误</h2>

        <p className="lesson-paragraph">
          以下五项适用于固定视点的线性透视写生。先凭眼睛起稿，保留最早的几根线，画完再用直尺核对。
        </p>

        <h3 className="lesson-subsection-title">8.1 视平线忽高忽低</h3>
        <p className="lesson-paragraph">
          如果同一条平路两边的店铺像是从不同高度看到的，分别延长两侧店铺朝深处去的水平檐线。
          在端正取景时，这些线的有限灭点应当等高。先排除斜坡或屋面本身倾斜的情况。
        </p>

        <h3 className="lesson-subsection-title">8.2 把不同方向的边拉向同一点</h3>
        <p className="lesson-paragraph">
          先按实物的方向分组，再核对线条。同一面平墙上一排窗户的水平上沿应当彼此平行，
          它们的像共同指向一个灭点，或仍然平行。街道转弯后，下一排窗户要另找方向。
        </p>

        <h3 className="lesson-subsection-title">8.3 边缘被拉长</h3>
        <p className="lesson-paragraph">
          取景很宽时，画幅边缘的人物或圆柱可能显得特别宽。线性透视下直边仍然是直的，
          鱼眼镜头那样的弯曲属于另一种投影效果。可以退后重画，或裁掉一部分边缘，让主体靠近画心。
        </p>

        <h3 className="lesson-subsection-title">8.4 忽视短缩 (Foreshortening)</h3>
        <p className="lesson-paragraph">
          一支笔的笔尖转向你时，笔杆在画面上显得越来越短。拿一支铅笔横在眼前，手臂伸直，
          用拇指在铅笔上标下对象的表观长度。保持手臂的伸展长度，再量宽度。把两次读到的比例与纸上的比例相比。
        </p>

        <h3 className="lesson-subsection-title">8.5 竖线各自倾斜</h3>
        <p className="lesson-paragraph">
          只画一根柱子很难发现倾斜，换到一排柱子就很显眼。平视且画幅端正时用垂线检查，
          若斜向仰看或俯看，则延长最外两根柱子的边线，看中间几根是否向同一个竖向灭点收拢。
        </p>

        {/* ================================================================
            SECTION 9: 透视大师赏析
            ================================================================ */}
        <h2 className="lesson-section-title">九、透视大师赏析</h2>

        <p className="lesson-paragraph">
          对着下面三件作品各问一个问题。建筑有多高？脚下哪里是地面？视线怎样沿河道走向远处？
        </p>

        <h3 className="lesson-subsection-title">9.1 乔瓦尼·巴蒂斯塔·皮拉内西 — 极端建筑透视</h3>

        <p className="lesson-paragraph">
          <b>皮拉内西</b>（<em>Giovanni Battista Piranesi</em>，1720—1778）
          是意大利版画家和建筑师，以极端的建筑透视闻名。他最著名的系列作品
          《虚构的监狱》（<em>Carceri d'Invenzione</em>，约1745—1761年）
          描绘了一系列巨大的、迷宫般的想象建筑内部——巨大的拱门、无尽的楼梯、
          悬在空中的桥梁和吊桥，空间向各个方向延伸，令人目眩。
        </p>
        <p className="lesson-paragraph">
          看大都会艺术博物馆所藏系列第七幅<a href="https://www.metmuseum.org/art/collection/search/405406" target="_blank" rel="noreferrer">《吊桥》</a>。
          先找到小小的人影，以他们的身高去估量拱门，再顺着桥面和阶梯寻找落脚处。
          即使局部的石块和踏步都交代得很清楚，视线一旦越过几重遮挡，路的去向便难以把握。
        </p>

        <h3 className="lesson-subsection-title">9.2 M.C. 埃舍尔 — 不可能的透视</h3>

        <p className="lesson-paragraph">
          <b>莫里茨·科内利斯·埃舍尔</b>（<em>M.C. Escher</em>，1898—1972）
          是荷兰版画家，以数学灵感驱动的视觉悖论闻名于世。
          他笔下的楼梯可以永远向上，瀑布里的水仿佛能自行流回高处。
        </p>

        <p className="lesson-paragraph">
          看《相对性》时，用一张纸挡去大半幅画，只留下一组登楼的人。
          顺着他们脚下的台阶看，哪里是上，哪里是下？揭开纸片，再照另一组人物的姿势看一次。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/downloads/Escher_s_Relativity.jpg"
            alt="埃舍尔《相对性》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">相对性（Relativity）</div>
            <div className="artwork-meta">
              M.C. 埃舍尔（M.C. Escher）· 1953年 · 石版画
            </div>
            <div className="artwork-description">
              沿着每个人头顶到脚下的方向各画一支箭头，你会找到三组不同的重力方向。
              同一道楼梯，在不同人物脚下有了不同的上下之分。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">9.3 卡纳莱托 — 精确的城市透视</h3>

        <p className="lesson-paragraph">
          <b>卡纳莱托</b>（<em>Canaletto</em>，本名 Giovanni Antonio Canal，1697—1768）
          是威尼斯画派的风景画大师，以精确描绘威尼斯城市景观的
          <span className="term">景观画<span className="term-en">Veduta</span></span>闻名。
          沿着运河望去，楼群、船只和岸边人影的大小变化给观者提供了估量距离的线索。
        </p>
        <p className="lesson-paragraph">
          在<a href="https://www.rct.uk/collection/404416/a-regatta-on-the-grand-canal" target="_blank" rel="noreferrer">《大运河上的赛舟会》</a>里，
          找一找左前方水面上的彩棚，再沿对岸的楼群望向河道深处。
          近处的船桨、窗扇和观众都可细看，到了远处，同样的东西只要一两笔便足以让人辨认。
          选一段屋檐，用尺子试试它的走势，再看相邻楼房的屋檐是否指向同一处。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>回到桌上的那本书。</b>用五分钟画三次。先正对书脊平视，再转动书，最后保持书不动，
            从斜上方俯看。每张都先勾外轮廓，再用另一种颜色把同向的边延长。
          </p>
          <p>
            检查哪一组线仍平行，哪几组有了灭点。若有一根线不合群，留住原稿，紧挨着它轻轻改一笔。
            把最后一张留给下一章，用一盏台灯找出书上最亮和最暗的面。
          </p>
        </div>

      </div>
    </div>
  );
};
