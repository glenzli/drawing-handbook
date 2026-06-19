import React from 'react';
import { ArtworkImage } from './ArtworkImage';

/**
 * Chapter 2 — 透视原理 (Perspective)
 *
 * A comprehensive lesson covering the theory, history, and application
 * of perspective in both Western and Eastern art traditions.
 */
export const PerspectiveLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        {/* ======== Title ======== */}
        <h1 className="lesson-title">透视原理</h1>
        <div className="lesson-title-en">Perspective — The Geometry of Seeing</div>

        <p className="lesson-paragraph">
          在绘画中，<b>透视</b>（<em>Perspective</em>）是将三维世界投影到二维平面上的系统方法。
          它不仅是一套数学几何技术，更是人类视觉认知的一次伟大突破——当文艺复兴画家们掌握了
          透视法则，绘画便第一次拥有了"窗口"般的真实深度感。本章将从透视的历史起源出发，
          系统讲解线性透视的三种基本类型、大气透视的色彩原理，以及中国画独特的散点透视方法，
          帮助你建立完整的空间表现知识体系。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>本章核心：</b>透视是绘画最基础也最严格的"科学"之一。掌握透视原理，
            你就掌握了在平面上创造深度幻觉的钥匙。从达·芬奇到建筑插画师，
            从宋代山水到现代概念艺术，空间表现能力是一切造型艺术的根基。
          </p>
        </div>

        {/* ================================================================
            SECTION 1: 透视的历史
            ================================================================ */}
        <h2 className="lesson-section-title">一、透视的历史</h2>

        <h3 className="lesson-subsection-title">1.1 透视法发明之前的世界</h3>

        <p className="lesson-paragraph">
          在透视法被系统化之前，不同文明各自发展出表现空间的方式。
          <b>古埃及艺术</b>使用一种被称为<span className="term">正面律<span className="term-en">Frontalism</span></span>
          的手法——人物的头部和腿部以侧面呈现，而躯干正面朝向观者，各部分按照"最易辨识"的角度拼合，
          而非按照从单一视点观察到的真实样貌。画面中的空间深度则通过<b>垂直分层</b>来暗示：
          越靠上的物体被理解为越远。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F7d%2FTomb_of_Nebamun.jpg%2F1280px-Tomb_of_Nebamun.jpg"
            alt="内巴蒙墓室壁画中的宴饮场景"
          />
          <div className="artwork-caption">
            <div className="artwork-title">内巴蒙墓室壁画（Nebamun Tomb Paintings）</div>
            <div className="artwork-meta">约前1350年 · 灰泥彩绘 · 大英博物馆</div>
            <div className="artwork-description">
              人物按照正面律绘制，没有统一的灭点或视线方向。空间关系通过上下排列和大小差异来表达，
              而非几何透视。这是透视法发明前世界各地艺术的典型空间处理方式。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          <b>中世纪欧洲绘画</b>同样缺乏统一的透视体系。哥特式祭坛画和手抄本插图
          往往使用<span className="term">反透视<span className="term-en">Reverse Perspective</span></span>
          ——物体近小远大，观者感到画面空间向自己"展开"而非退后。这并非技术缺陷，
          而是服务于宗教叙事的有意选择：神圣人物被放大以强调其精神重要性，
          而非按照物理空间中的实际大小来呈现。
        </p>

        <p className="lesson-paragraph">
          拜占庭镶嵌画中，圣母和圣子常常以金色背景衬托，完全取消了空间纵深暗示。
          这种<b>平面化</b>的空间处理暗含一个观念：神圣世界不受地上空间规律的约束。
          当文艺复兴画家们开始追求"如实再现眼前所见"时，透视法的诞生便成为必然。
        </p>

        <h3 className="lesson-subsection-title">1.2 布鲁内莱斯基的实验 (1415)</h3>

        <p className="lesson-paragraph">
          现代透视法的诞生可以追溯到一个确切的时刻：约1415年，佛罗伦萨建筑师
          <b>菲利波·布鲁内莱斯基</b>（<em>Filippo Brunelleschi</em>，1377—1446）
          在佛罗伦萨洗礼堂前进行了一项著名的实验。他站在大教堂入口，用一面小型画板
          精确描绘了对面洗礼堂的景象，然后在画板中心钻了一个小孔。观者从画板背面通过
          小孔观看，同时手持一面镜子反射画面——当镜子移开时，观者直接看到实景建筑；
          当镜子举起时，看到的是画板上的透视图。两者几乎完美重合。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>布鲁内莱斯基实验的革命性意义：</b>它用物理方法证明了线性透视的数学准确性——
            从固定视点观看的三维场景，可以被精确投影到二维平面上。这不是"看起来差不多"的
            近似手法，而是可以用几何学严格推导的科学方法。
          </p>
        </div>

        <h3 className="lesson-subsection-title">1.3 阿尔伯蒂《论绘画》(1435)</h3>

        <p className="lesson-paragraph">
          如果说布鲁内莱斯基是透视法的实验者，那么
          <b>莱昂·巴蒂斯塔·阿尔伯蒂</b>（<em>Leon Battista Alberti</em>，1404—1472）
          则是它的理论化身。1435年，阿尔伯蒂出版了拉丁文专著《论绘画》（<em>De Pictura</em>），
          首次将透视法则系统化为可以学习和传授的理论。他提出了一个至今仍是透视学核心的比喻——
          <b>画面即窗口</b>（<em>the picture plane as an open window</em>）：
        </p>

        <blockquote className="lesson-quote">
          <p>
            "我首先在要作画的表面上画一个适当大小的四边形，它对于我就像一扇敞开的窗户，
            透过它我可以观看画面中呈现的一切。"
          </p>
          <div className="lesson-quote-source">
            —— 莱昂·巴蒂斯塔·阿尔伯蒂，《论绘画》（De Pictura），1435年
          </div>
        </blockquote>

        <p className="lesson-paragraph">
          阿尔伯蒂在书中详细描述了如何使用<span className="term">灭点<span className="term-en">Vanishing Point</span></span>
          和<span className="term">视平线<span className="term-en">Horizon Line</span></span>来构建正确的透视空间。
          他发明了一种被称为"阿尔伯蒂格栅"（<em>Alberti's Grid</em>）的辅助工具——
          在画面上覆盖规则的方格网，将三维空间的地面分割为等距的正方形单元，
          以此为参照确定画面中各物体的大小和位置关系。
        </p>

        <h3 className="lesson-subsection-title">1.4 透视革命：文艺复兴绘画的变革</h3>

        <p className="lesson-paragraph">
          透视法的传播以惊人的速度改变了整个欧洲绑画。佛罗伦萨画家
          <b>马萨乔</b>（<em>Masaccio</em>，1401—1428）是最早运用科学透视法的画家之一。
          他在佛罗伦萨圣母玛利亚新圣殿绘制的《圣三位一体》（约1427年）被视为透视法在绘画中
          最早的完美应用——画面中的桶形拱顶以严格的一点透视向纵深退去，
          创造出令观者震惊的空间幻觉。据传当时佛罗伦萨市民站在壁画前，
          以为教堂墙壁上真的凿出了一个礼拜堂。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fd%2Fd2%2FMasaccio%252C_trinit%25C3%25A0.jpg%2F800px-Masaccio%252C_trinit%25C3%25A0.jpg"
            alt="马萨乔《圣三位一体》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">圣三位一体（Holy Trinity）</div>
            <div className="artwork-meta">马萨乔（Masaccio）· 约1427年 · 湿壁画 · 佛罗伦萨圣母玛利亚新圣殿</div>
            <div className="artwork-description">
              这是已知最早严格运用线性透视法的绘画之一。桶形拱顶的透视线条严格汇聚于同一灭点，
              灭点位于画面下方十字架基座附近，恰好与观者的视线高度齐平。
              这幅壁画标志着绘画从中世纪平面化风格向文艺复兴空间幻觉的革命性转变。
            </div>
          </div>
        </div>

        {/* ================================================================
            SECTION 2: 透视的基本概念
            ================================================================ */}
        <h2 className="lesson-section-title">二、透视的基本概念</h2>

        <p className="lesson-paragraph">
          在深入学习一点、两点、三点透视之前，我们需要建立一套精确的术语体系。
          以下概念是所有线性透视讨论的基础。理解它们之间的关系，
          才能正确构建任何透视图。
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
          是画面中代表观者眼睛高度的水平线。在户外场景中，如果地面是平坦的，
          视平线就与真实的地平线重合。但在室内场景或起伏的地形中，
          视平线仍然代表观者的<b>眼睛高度</b>（<em>Eye Level</em>），
          即使无法看到真正的地平线。<b>所有水平面上的平行线组的灭点都落在视平线上</b>，
          这是透视学最基本的定律之一。
        </p>

        <h3 className="lesson-subsection-title">2.3 灭点 / 消失点 (Vanishing Point)</h3>
        <p className="lesson-paragraph">
          <span className="term">灭点<span className="term-en">Vanishing Point</span></span>
          是一组平行线在透视中汇聚消失的点。在现实中平行的线条（如铁轨、走廊两侧的墙壁），
          在透视图中不再平行，而是向远处逐渐靠拢，最终汇聚于一个点。
          水平面上的平行线灭点总是落在视平线上；
          向上倾斜的平行线灭点在视平线上方；向下倾斜的则在下方。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 理解灭点的关键</div>
          <p>
            场景中有多少组不同方向的平行线，就有多少个灭点。
            一点透视只有一个主灭点，是因为场景中只有一组主要平行线（沿视线方向的纵深线）
            直接退向远方。两点透视有两个灭点，是因为场景中有两组水平平行线。
            理论上，一个复杂场景可以有无数个灭点。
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
          是观者眼睛在空间中的精确位置。线性透视的一切推导都建立在一个假设上：
          <b>观者只有一只眼睛，且固定在空间中一个点上</b>。这是透视法的根本简化
          ——它模拟的是单眼、定点的观看方式。这也解释了为什么透视图在观者站在
          正确位置时效果最佳，而偏离时会出现变形。
        </p>

        <h3 className="lesson-subsection-title">2.6 视锥 (Cone of Vision)</h3>
        <p className="lesson-paragraph">
          <span className="term">视锥<span className="term-en">Cone of Vision</span></span>
          是从视点出发、以视线为轴心的圆锥形区域，代表人眼不转动时能清晰感知的空间范围。
          人眼的舒适视锥角度约为<b>60°</b>。在构建透视图时，
          画面内容应尽量保持在60°视锥范围内——超出此范围的物体将产生明显的边缘变形
          （类似广角镜头的桶形畸变），这是透视绘图中最常见的错误之一。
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
                <td>代表观者眼睛高度的水平线，所有水平面灭点落于此线</td>
              </tr>
              <tr>
                <td>灭点 / 消失点</td>
                <td>Vanishing Point (VP)</td>
                <td>一组平行线在透视中汇聚的点</td>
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
                <td>从视点出发约60°的圆锥形可视范围</td>
              </tr>
              <tr>
                <td>透视线 / 汇聚线</td>
                <td>Orthogonal / Convergence Line</td>
                <td>画面中向灭点汇聚的线条</td>
              </tr>
              <tr>
                <td>横截线</td>
                <td>Transversal</td>
                <td>与透视线垂直、平行于画面的水平线</td>
              </tr>
              <tr>
                <td>前缩法 / 缩短</td>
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
          是最简单也是最常见的透视形式。当观者正面面对一个场景，且场景中有一组主要的
          平行线沿视线方向退向远方时，这些平行线就会汇聚于一个位于视平线上的
          <b>灭点</b>。典型场景包括：笔直的道路、走廊、隧道、铁路轨道、
          以及从正面观看的房间内部。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/one_point_perspective.png"
            alt="一点透视示意图"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">一点透视构造示意：所有纵深线汇聚于视平线上的唯一灭点（VP）</div>
        </div>

        <h3 className="lesson-subsection-title">3.1 适用场景</h3>
        <ul className="lesson-list">
          <li>笔直延伸的道路、铁路或桥梁——平行的路边线和轨道汇聚于正前方</li>
          <li>走廊和隧道——两侧墙壁、天花板和地面线条汇聚于一点</li>
          <li>正面观看的房间内部——对面的墙壁与观者平行，侧墙线条向灭点收拢</li>
          <li>教堂中殿和长廊——文艺复兴建筑绘画中最经典的一点透视应用</li>
        </ul>

        <h3 className="lesson-subsection-title">3.2 构图步骤</h3>
        <ol className="lesson-list">
          <li><b>确定视平线：</b>根据观者高度在画面上画一条水平线。站立观看时约在画面中上部，坐姿或低视角时偏下。</li>
          <li><b>确定灭点：</b>在视平线上选择一个点作为主灭点（Vanishing Point, VP）。灭点通常位于画面中央附近，但不必严格居中。</li>
          <li><b>画出透视线（正交线）：</b>从画面边缘或物体的关键角点向灭点画出辐射状的线条。这些线代表沿纵深方向退去的平行线。</li>
          <li><b>画出横截线：</b>横截线是平行于画面的水平线，用来定义物体在纵深方向上的各个截面。横截线之间的间距应按照透视规律逐渐缩小。</li>
          <li><b>在透视框架中绘制物体：</b>利用透视线和横截线构建的网格，将三维物体投影到画面上。注意所有与画面平行的线条保持水平或垂直。</li>
          <li><b>擦去辅助线，完善画面：</b>移除多余的辅助线，添加细节和明暗。</li>
        </ol>

        <h3 className="lesson-subsection-title">3.3 大师范例：达·芬奇《最后的晚餐》</h3>

        <p className="lesson-paragraph">
          <b>列奥纳多·达·芬奇</b>的《最后的晚餐》（约1495—1498年）是一点透视法最
          经典的范例。画面中，修道院食堂的天花板线条、两侧墙壁上的壁毯线条、
          以及背景中三扇窗户的透视线条，全部精确汇聚于<b>基督头部</b>后方的一个点——
          这个灭点恰好位于耶稣的右太阳穴处。透视的数学逻辑与叙事的精神中心合而为一，
          达·芬奇借此将观者的视线不可抗拒地引向画面的核心人物。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F48%2FThe_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg%2F1280px-The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg"
            alt="达·芬奇《最后的晚餐》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">最后的晚餐（The Last Supper）</div>
            <div className="artwork-meta">
              列奥纳多·达·芬奇（Leonardo da Vinci）· 约1495—1498年 · 蛋彩与油画 · 米兰圣母感恩教堂
            </div>
            <div className="artwork-description">
              一点透视的教科书级范例。所有透视汇聚线（天花板、墙壁、地面）
              指向画面中心——基督的头部。达·芬奇以几何透视强化叙事重心，
              使观者视线自然聚焦于主角，这一构图策略至今仍被广泛使用。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.4 大师范例：拉斐尔《雅典学派》</h3>

        <p className="lesson-paragraph">
          <b>拉斐尔</b>的《雅典学派》（1509—1511年）是另一幅一点透视的典范之作。
          画面展现了一座宏伟的古典建筑内部，连续的桶形拱顶向纵深退去，
          透视线条汇聚于画面中央柏拉图和亚里士多德两位哲学家之间。
          与《最后的晚餐》类似，拉斐尔将透视的灭点与画面的叙事焦点合一。
          但《雅典学派》更为复杂——建筑空间远比食堂宏大，地面的方格图案
          提供了精确的纵深刻度，几十位人物在透视空间中各占其位，
          既遵循几何规律又保持自然生动。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F49%2F%2522The_School_of_Athens%2522_by_Raffaello_Sanzio_da_Urbino.jpg%2F1280px-%2522The_School_of_Athens%2522_by_Raffaello_Sanzio_da_Urbino.jpg"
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
          <div className="tip-label">💡 一点透视的构图力量</div>
          <p>
            在一点透视中，灭点具有极强的视觉吸引力——观者的眼睛会被"拉"向灭点位置。
            文艺复兴画家深谙此理，刻意将叙事主体放置在灭点位置或附近，
            使透视的数学逻辑为故事叙述服务。现代摄影和电影中，
            "中心对称一点透视"仍是最有力的构图手段之一
            （如导演斯坦利·库布里克的标志性构图）。
          </p>
        </div>

        {/* ================================================================
            SECTION 4: 两点透视
            ================================================================ */}
        <h2 className="lesson-section-title">四、两点透视</h2>

        <p className="lesson-paragraph">
          <span className="term">两点透视<span className="term-en">Two-Point Perspective</span></span>
          是日常观看建筑和物体最常遇到的透视情况。当你不是正面面对一个物体，
          而是从一个<b>斜角</b>观看它的两个面（比如站在街角同时看到一栋建筑的两面墙），
          每一面墙上的水平线条就会各自退向不同的灭点，形成两组汇聚线。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/two_point_perspective.png"
            alt="两点透视示意图"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">两点透视构造示意：建筑两面的水平线分别汇聚于左右两个灭点（VP₁ / VP₂），垂直线保持竖直</div>
        </div>

        <p className="lesson-paragraph">
          两个灭点都位于视平线上，物体的<b>垂直线条保持垂直</b>。
        </p>

        <h3 className="lesson-subsection-title">4.1 适用场景</h3>
        <ul className="lesson-list">
          <li><b>建筑物的角落：</b>从斜角观看一栋建筑，两面墙壁分别退向左右两个灭点</li>
          <li><b>街景：</b>站在十字路口，两条街道分别退向不同方向</li>
          <li><b>家具和静物：</b>从角度观看桌子、书本等长方体物品</li>
          <li><b>室内场景：</b>不正对任何一面墙，而是从角落方向观看房间</li>
        </ul>

        <h3 className="lesson-subsection-title">4.2 构图步骤</h3>
        <ol className="lesson-list">
          <li><b>确定视平线：</b>在画面上画出水平的视平线。</li>
          <li><b>确定两个灭点：</b>在视平线上分别标出左灭点（VPL）和右灭点（VPR）。两个灭点之间的距离应足够大——通常至少一个灭点落在画面外。灭点距离太近会导致透视变形。</li>
          <li><b>画出物体的"前缘"垂直线：</b>这是距观者最近的垂直棱线，它的长度决定物体的高度比例。</li>
          <li><b>从前缘顶端和底端向两个灭点分别连线：</b>这些线条定义了物体两个可见面的上下边界。</li>
          <li><b>确定物体宽度和深度：</b>在透视线上标定物体两个面的宽度边界，画出垂直线。</li>
          <li><b>补全不可见边线：</b>为了构图精确，可以用虚线画出物体被遮挡的边线，帮助理解完整的三维形体。</li>
        </ol>

        <div className="lesson-warning-box">
          <p>
            <b>⚠ 两点透视最常见的错误：灭点距离太近。</b>
            当两个灭点之间的距离小于物体宽度的3—4倍时，透视图会产生严重变形，
            物体看起来像被"拉伸"或"扭曲"。这相当于使用了一个极端广角镜头。
            经验法则：至少一个灭点（通常两个都）应该落在画面之外。
          </p>
        </div>

        <h3 className="lesson-subsection-title">4.3 垂直线条的法则</h3>
        <p className="lesson-paragraph">
          两点透视的一个基本规则是：<b>所有垂直线条在画面中保持真正的垂直</b>。
          这是因为两点透视假设观者的视线保持水平——你既不仰头也不低头。
          在这种条件下，与地面垂直的线条（建筑的柱子、墙角等）在画面中不会汇聚，
          而是保持平行的垂直线。一旦你抬头仰望或俯视，垂直线就开始汇聚，
          这时就进入了三点透视的领域。
        </p>

        <h3 className="lesson-subsection-title">4.4 应用范例</h3>
        <p className="lesson-paragraph">
          两点透视是建筑渲染和城市速写中最常用的透视方法。
          18—19世纪的建筑效果图几乎全部使用两点透视来呈现建筑设计方案，
          因为它既能展示建筑的两个立面，又能保持垂直线条的端正感——
          这对于建筑表现来说至关重要。
          今天的概念艺术家和场景设计师在设计游戏和电影中的建筑环境时，
          同样以两点透视为主要工具。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 两个灭点的位置暗示什么？</div>
          <p>
            两个灭点在视平线上的位置反映了观者与物体的角度关系。
            如果你几乎正对一个面，该面对应的灭点会非常远（接近一点透视），
            另一个灭点则离画面较近。两个灭点等距于画面中心时，
            表示你恰好以45°角观看物体的棱角——两个可见面的宽度在视觉上相等。
          </p>
        </div>

        {/* ================================================================
            SECTION 5: 三点透视
            ================================================================ */}
        <h2 className="lesson-section-title">五、三点透视</h2>

        <p className="lesson-paragraph">
          <span className="term">三点透视<span className="term-en">Three-Point Perspective</span></span>
          在两点透视的基础上增加了<b>第三个灭点</b>——这个灭点位于视平线上方或下方，
          用来汇聚所有垂直线条。当你仰头看摩天大楼或俯瞰地面时，
          原本垂直的建筑边线不再平行，而是向高处或低处汇聚，
          这就是三点透视产生的原因。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/three_point_perspective.png"
            alt="三点透视示意图"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">三点透视构造示意：仰视高楼时，除左右两个水平灭点外，垂直线也向上方第三灭点（VP₃）汇聚</div>
        </div>

        <h3 className="lesson-subsection-title">5.1 仰视 — 蛙眼视角 (Worm's Eye View)</h3>
        <p className="lesson-paragraph">
          当观者仰头向上看时，第三个灭点位于画面<b>上方</b>。
          建筑物的垂直线条向顶端汇聚，越高的部分越窄，形成一种"向天空收缩"的效果。
          这是城市摄影中常见的"仰拍"效果。在插画和漫画中，
          仰视三点透视常用来表现建筑的雄伟感和角色的压迫感。
        </p>

        <h3 className="lesson-subsection-title">5.2 俯视 — 鸟瞰视角 (Bird's Eye View)</h3>
        <p className="lesson-paragraph">
          当观者从高处俯瞰时，第三个灭点位于画面<b>下方</b>（地面方向）。
          建筑物的垂直线条向底部汇聚，越低的部分越窄。
          鸟瞰视角常用于城市规划效果图、地图插画和动漫中的俯瞰场景，
          能有效传达空间的广阔感和高度落差。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/three_point_perspective_bird.png"
            alt="三点透视俯视示意图"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">俯视（鸟瞰）：视点在高处向下看，除左右水平灭点外，垂直线向下方的第三灭点（天底）汇聚</div>
        </div>

        <div className="lesson-info-box">
          <p>
            <b>三点透视的使用原则：</b>只有当观者的视线明显偏离水平方向时（大幅仰视或俯视），
            三点透视才变得重要。如果你的视线接近水平（如正常行走时的视角），
            垂直线条的汇聚非常轻微，通常可以忽略不计，使用两点透视即可。
            一般认为，当仰角或俯角超过约20°—30°时，三点透视的效果才开始显著。
          </p>
        </div>

        <h3 className="lesson-subsection-title">5.3 在概念艺术与漫画中的应用</h3>
        <p className="lesson-paragraph">
          三点透视是概念艺术家和漫画家的有力工具。在科幻城市设计中，
          极端的仰视三点透视可以让建筑看起来直插云霄、令人眩晕；
          在漫画的动作场景中，夸张的俯视三点透视可以增强坠落感和速度感。
          日本漫画家大友克洋在《阿基拉》中大量使用三点透视来表现新东京的巨大城市空间；
          美漫画家也常在超级英雄题材中使用极端仰视透视，让英雄人物显得格外高大有力。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 三点透视的第三灭点放在哪？</div>
          <p>
            第三个灭点的位置决定了仰俯角度的极端程度。灭点离画面中心越近，
            仰俯角越大，垂直线条的汇聚越剧烈。灭点非常远时，垂直线几乎平行，
            接近两点透视。初学者可以先从温和的三点透视入手——将第三灭点放在画面外
            较远处，制造微妙的仰俯感，然后逐渐尝试更极端的角度。
          </p>
        </div>

        {/* ================================================================
            SECTION 6: 大气透视
            ================================================================ */}
        <h2 className="lesson-section-title">六、大气透视 / 空气远近法</h2>

        <p className="lesson-paragraph">
          <span className="term">大气透视<span className="term-en">Atmospheric Perspective / Aerial Perspective</span></span>
          是与线性透视互补的另一套空间表现方法。它不依赖几何线条的汇聚，
          而是利用大气对光线的散射效应来表现远近——距离观者越远的物体，
          受到越多大气层中水汽和微粒的干扰，在视觉上产生系统性的变化。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/atmospheric_perspective.png"
            alt="大气透视示意图"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">大气透视效果：从近景到远景，对比减弱、色彩偏冷、细节减少——这是空气中微粒散射光线的结果</div>
        </div>

        <h3 className="lesson-subsection-title">6.1 达·芬奇的观察与总结</h3>
        <p className="lesson-paragraph">
          虽然画家们很早就直觉地运用了大气透视效果，但首先将其系统化为理论的是
          <b>列奥纳多·达·芬奇</b>。他在笔记中详细记录了自己的观察，
          将大气对远处物体的影响归纳为三个基本效应：
        </p>

        <blockquote className="lesson-quote">
          <p>
            "空气中最接近地面的部分是最稠密的，越往高处越稀薄。
            远处的物体底部比顶部显得更模糊……在远距离上，
            物体的颜色中蓝色成分增加，这是因为空气本身被光线照亮后呈蓝色。"
          </p>
          <div className="lesson-quote-source">
            —— 列奥纳多·达·芬奇，手稿笔记
          </div>
        </blockquote>

        <h3 className="lesson-subsection-title">6.2 大气透视的三个效应</h3>

        <h4 className="lesson-h4">效应一：明度变浅 (Value Shift)</h4>
        <p className="lesson-paragraph">
          远处的物体<b>明度对比降低</b>，整体变得更浅更灰。近景中可以有从纯黑到纯白
          的完整明度范围，而远景中暗部被"提亮"、亮部被"压暗"，
          明度范围被大幅压缩。这是大气中悬浮的微粒散射光线的结果——
          远处物体反射的暗色光线在到达眼睛之前，被大气中散射的亮光"冲淡"了。
        </p>

        <h4 className="lesson-h4">效应二：色彩偏冷偏蓝 (Color Shift)</h4>
        <p className="lesson-paragraph">
          远处的物体<b>色相偏向蓝紫调</b>，色彩饱和度降低。这是因为大气中的
          分子和微粒对短波长光（蓝光）的散射作用更强——同样的原理使天空呈蓝色。
          在实践中，近景使用暖色调（红、橙、黄），远景渐变为冷色调（蓝、蓝灰），
          是创造空间深度最直观的色彩策略。
        </p>

        <h4 className="lesson-h4">效应三：边缘变柔 (Edge Softening)</h4>
        <p className="lesson-paragraph">
          远处物体的<b>轮廓和细节变得模糊</b>，边缘失去锐利感。近景的树木你可以
          看到每一片叶子的轮廓；中景的树木只能分辨枝干结构；
          远景的树木则融化为一团模糊的色块。这一效应提醒画家：
          <b>不要在远景中描绘过多细节</b>——过分精细的远景反而会破坏空间感。
        </p>

        <h3 className="lesson-subsection-title">6.3 大师范例：《岩间圣母》</h3>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F7%2F7a%2FLeonardo_da_Vinci_-_Virgin_of_the_Rocks_%2528Louvre%2529.jpg%2F800px-Leonardo_da_Vinci_-_Virgin_of_the_Rocks_%2528Louvre%2529.jpg"
            alt="达·芬奇《岩间圣母》（卢浮宫版本）"
          />
          <div className="artwork-caption">
            <div className="artwork-title">岩间圣母（Virgin of the Rocks）</div>
            <div className="artwork-meta">
              列奥纳多·达·芬奇 · 约1483—1486年 · 木板油画 · 巴黎卢浮宫
            </div>
            <div className="artwork-description">
              达·芬奇将大气透视理论完美付诸实践。画面背景中的岩石和天空
              随着距离增大而逐渐变得更蓝、更浅、更模糊，与清晰温暖的前景人物
              形成鲜明的空间层次。这种处理被后世称为达·芬奇标志性的"sfumato"
              （渐隐法）技术的一部分。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">6.4 中国山水画中的空气感</h3>
        <p className="lesson-paragraph">
          大气透视的原理在中国传统山水画中有着同样深刻的应用，
          尽管中国画家用的不是西方"大气透视"这个术语。
          宋代山水画中大量运用<b>留白</b>和<b>淡墨</b>来表现云雾弥漫、
          山岚缥缈的效果——近处的山石用浓墨勾勒，层次分明；
          远处的山峰以淡墨点染，虚实相生，甚至只留一抹朦胧的轮廓。
          <b>郭熙</b>在《林泉高致》中提出的"三远法"（高远、深远、平远）
          虽然不同于西方透视体系，但在空间表现的实际效果上，
          与大气透视有着惊人的相通之处。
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
                <td>几何投影——平行线在视觉中汇聚</td>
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
                <td>数学严格性</td>
                <td>高——可用几何学精确推导</td>
                <td>中——基于观察经验的渐变规律</td>
              </tr>
              <tr>
                <td>最佳适用场景</td>
                <td>建筑、室内、城市等有明确直线的场景</td>
                <td>风景、自然场景、大尺度空间</td>
              </tr>
              <tr>
                <td>在中国画中的对应</td>
                <td>无直接对应（中国画不采用统一灭点）</td>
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
          <div className="tip-label">💡 实践建议</div>
          <p>
            线性透视和大气透视并不是二选一的关系，它们通常需要<b>配合使用</b>。
            一幅城市风景画可以用线性透视确定建筑的几何结构，
            同时用大气透视使远处的建筑变淡、变蓝、变模糊。
            只用线性透视而忽略大气透视的画面会显得生硬和"图纸感"；
            只用大气透视而忽略线性透视的画面则缺乏结构和纵深的说服力。
          </p>
        </div>

        {/* ================================================================
            SECTION 7: 散点透视 — 中国画的空间观
            ================================================================ */}
        <h2 className="lesson-section-title">七、散点透视 — 中国画的空间观</h2>

        <p className="lesson-paragraph">
          西方线性透视建立在一个前提上：观者<b>只有一个固定视点</b>。
          然而，中国传统绘画——尤其是长卷和立轴山水——采用了一种完全不同的空间表现方式：
          <span className="term">散点透视<span className="term-en">Shifting Perspective / Multiple Perspective</span></span>。
          在散点透视中，画面没有统一的灭点，观者的视点是<b>移动的</b>，
          画面中的每个局部可以拥有各自独立的视角。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/scattered_perspective_scroll.png"
            alt="散点透视示意图"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">散点透视：视点不是固定的，而是随着画卷的展开或观者的视线游移而移动，打破了西方焦点透视的限制</div>
        </div>

        <h3 className="lesson-subsection-title">7.1 步移景异 — 移动的视点</h3>
        <p className="lesson-paragraph">
          散点透视的核心概念是<span className="term">步移景异<span className="term-en">Shifting View</span></span>
          ——随着观者"行走"于画面之中，景物不断变化，
          每一段都呈现出从不同位置和角度观看到的景象。
          这种方式特别适合<b>手卷</b>（横向长卷）的观看习惯——
          观者从右向左徐徐展开画卷，所见的景物如同一次视觉旅行，
          而非通过一扇固定的"窗户"窥视。
        </p>

        <p className="lesson-paragraph">
          西方透视是<b>空间的</b>——它冻结一个瞬间从一个位置看到的景象；
          中国散点透视更接近<b>时间的</b>——它在画面中展开一段行旅，
          将不同时间、不同地点的所见所感统合在一个连续的画面上。
          这不是"不懂"透视的结果，而是基于完全不同的美学目标的有意选择。
        </p>

        <h3 className="lesson-subsection-title">7.2 经典范例：《清明上河图》</h3>

        <p className="lesson-paragraph">
          <b>张择端</b>的《清明上河图》（北宋，约12世纪初）是散点透视最著名的实例。
          这幅长约5.3米的手卷描绘了北宋都城汴京（今开封）从郊外到城内的繁华景象——
          从宁静的乡村开始，经过漕运繁忙的汴河大桥，进入热闹的城门和街市。
          画面中有超过800个人物、数十栋建筑、各种船只和车马，
          每一组景物都有自己的观看角度。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F1%2F12%2FAlong_the_River_During_the_Qingming_Festival_%2528Partial%2529.jpg%2F1280px-Along_the_River_During_the_Qingming_Festival_%2528Partial%2529.jpg"
            alt="清明上河图（局部）"
          />
          <div className="artwork-caption">
            <div className="artwork-title">清明上河图（局部）— Along the River During the Qingming Festival</div>
            <div className="artwork-meta">
              张择端（Zhang Zeduan）· 北宋，约12世纪初 · 绢本设色 · 北京故宫博物院
            </div>
            <div className="artwork-description">
              散点透视的巅峰之作。画面中每组建筑、每段河岸都采用各自的视角——
              有的微微俯视，有的接近平视。观者徐徐展开画卷，如同沿着汴河行走，
              目光自然地从一个场景移到下一个场景。这种"步移景异"的空间构成
              是西方线性透视体系无法实现的。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">7.3 为什么散点透视适合中国卷轴画？</h3>

        <p className="lesson-paragraph">
          散点透视与中国画的物质载体——<b>卷轴</b>——之间存在深刻的呼应关系。
          手卷的宽度通常只有25—35厘米，但长度可以达到数米甚至十几米。
          观者不可能也不应该一次看完全画，而是双手持卷，
          一段一段地展开和收起。在这种观看方式下，
          统一灭点的线性透视不仅不必要，反而会破坏画面——
          如果一幅五米长的手卷使用一点透视，那么只有在灭点附近的那一小段
          看起来是"正确"的，其余部分会严重变形。
        </p>

        <p className="lesson-paragraph">
          而散点透视恰好解决了这个问题：画面中的每一段在独立观看时都是舒适自然的，
          因为每段都有自己的合理视角。这种方法让观者可以在任何位置"进入"画面，
          获得沉浸式的体验。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>东西方透视观的根本差异：</b>
            西方线性透视假设一个固定的、理想化的观者，整个画面服务于这一个"正确"的观看位置；
            中国散点透视则假设一个移动的、参与式的观者，画面随观看过程逐步展开。
            前者追求空间的精确再现，后者追求时间中的游历体验。
            两种方法没有优劣之分，只有目标和美学传统的差异。
          </p>
        </div>

        {/* ================================================================
            SECTION 8: 透视中的常见错误
            ================================================================ */}
        <h2 className="lesson-section-title">八、透视中的常见错误</h2>

        <p className="lesson-paragraph">
          即使理解了透视原理，在实际绑画中仍然容易犯错。以下是初学者和中级画者
          最常见的透视问题，以及如何诊断和修正它们。
        </p>

        <h3 className="lesson-subsection-title">8.1 多条视平线</h3>
        <p className="lesson-paragraph">
          <b>症状：</b>画面中不同物体似乎处于不同的"高度"观看——有的物体像是从上往下看，
          有的物体像是从下往上看，但它们应该在同一个平面上。<br />
          <b>原因：</b>在构建透视时，不同部分使用了不同高度的视平线。<br />
          <b>修正：</b>一幅画面只能有<b>一条</b>视平线（除非刻意制造超现实效果）。
          在开始画面构建时首先确定视平线位置，并用一条轻线贯穿整个画面。
          所有水平面的灭点都必须落在这条线上。
        </p>

        <h3 className="lesson-subsection-title">8.2 灭点不一致</h3>
        <p className="lesson-paragraph">
          <b>症状：</b>同一组平行线（例如一栋建筑同一面墙上的窗户框线条）
          并不指向同一个灭点，画面看起来"歪扭"。<br />
          <b>原因：</b>凭感觉手画透视线，而不是严格从灭点放射。<br />
          <b>修正：</b>用长尺从灭点向各关键点连线。在数字绑画中可以设置辅助灭点标记。
          检查方法：用尺子延长画面中同一组平行线，如果它们不汇聚于一点，就需要修正。
        </p>

        <h3 className="lesson-subsection-title">8.3 超出视锥范围（鱼眼畸变）</h3>
        <p className="lesson-paragraph">
          <b>症状：</b>画面边缘的物体看起来被拉伸或弯曲，圆形物体变成了椭圆。
          整体效果类似鱼眼广角镜头。<br />
          <b>原因：</b>画面所表现的视角范围超出了约60°的舒适视锥。
          灭点在画面上的位置离物体太近。<br />
          <b>修正：</b>缩小画面表现的场景范围，或将灭点移远。
          检查方法：在灭点位置以60°角画一个锥形范围——画面主要内容应在此范围内。
        </p>

        <h3 className="lesson-subsection-title">8.4 忽视前缩法 (Foreshortening)</h3>
        <p className="lesson-paragraph">
          <b>症状：</b>向观者伸出的手臂画得太长，斜向远处的道路不够"短"，
          圆形在透视中没有变成椭圆。<br />
          <b>原因：</b>大脑用"已知的"物体尺寸覆盖了"看到的"视觉效果。
          你知道手臂有一定长度，就下意识地画出了那个长度，而非它在特定角度下
          呈现出的大幅压缩。<br />
          <b>修正：</b>练习"画你看到的，而不是你知道的"。
          用拇指测量法（伸出手臂用拇指比较目标的视觉尺寸）来校准前缩效果。
          参考照片也是理解前缩法的有效学习工具。
        </p>

        <h3 className="lesson-subsection-title">8.5 垂直线倾斜（非预期的三点透视）</h3>
        <p className="lesson-paragraph">
          <b>症状：</b>在本应使用两点透视的画面中，垂直线条不垂直，
          建筑物看起来在"倾倒"。<br />
          <b>原因：</b>作画时画板倾斜或手部姿势不稳，无意中让垂直线偏离了真正的垂直方向。
          或者在写生时微微仰头但仍试图画两点透视。<br />
          <b>修正：</b>使用T尺或直尺确保垂直线条精确垂直。
          如果确实在仰视或俯视，就应该有意识地使用三点透视，让垂直线汇聚到第三灭点。
        </p>

        <div className="lesson-warning-box">
          <p>
            <b>⚠ 诊断透视问题的通用方法：</b>
            当画面"看着不对劲"但说不清哪里有问题时，拿一把长尺，
            延长画面中你认为在三维空间中应该平行的各组线条。
            同一组平行线应该汇聚于同一个灭点，
            所有水平面的灭点应该落在同一条视平线上。
            如果这两个条件不满足，你就找到了问题所在。
          </p>
        </div>

        {/* ================================================================
            SECTION 9: 透视大师赏析
            ================================================================ */}
        <h2 className="lesson-section-title">九、透视大师赏析</h2>

        <p className="lesson-paragraph">
          以下几位艺术家在透视的运用上达到了登峰造极的高度——
          有的将透视推向极致的精确，有的将透视引向不可能的悖论，
          有的用透视丈量城市的每一寸肌理。他们的作品是学习透视的最佳视觉教材。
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
          皮拉内西的监狱系列展示了一种对透视法的<b>超越性运用</b>：
          他熟练掌握透视规则，却有意制造多个透视系统的冲突和叠加——
          一组楼梯的透视指向一个方向，另一组却指向另一个方向，
          创造出一种理性结构中的非理性空间。这一手法深刻影响了后来的
          超现实主义艺术和当代的建筑幻想插画。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F0%2F07%2FGiovanni_Battista_Piranesi_-_Le_Carceri_d%2527Invenzione_-_Second_Edition_-_1761_-_07_-_The_Drawbridge.jpg%2F800px-Giovanni_Battista_Piranesi_-_Le_Carceri_d%2527Invenzione_-_Second_Edition_-_1761_-_07_-_The_Drawbridge.jpg"
            alt="皮拉内西《虚构的监狱》之吊桥"
          />
          <div className="artwork-caption">
            <div className="artwork-title">虚构的监狱·吊桥（Carceri d'Invenzione — The Drawbridge）</div>
            <div className="artwork-meta">
              皮拉内西（Giovanni Battista Piranesi）· 1761年（第二版）· 蚀刻版画
            </div>
            <div className="artwork-description">
              皮拉内西以极端的透视深度和多层空间结构创造出令人窒息的建筑幻境。
              注意画面中多个透视系统的叠加——楼梯和拱门各自遵循不同的汇聚方向，
              制造出理性几何中的迷幻效果。这一系列对M.C.埃舍尔产生了深远影响。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">9.2 M.C. 埃舍尔 — 不可能的透视</h3>

        <p className="lesson-paragraph">
          <b>莫里茨·科内利斯·埃舍尔</b>（<em>M.C. Escher</em>，1898—1972）
          是荷兰版画家，以数学灵感驱动的视觉悖论闻名于世。
          他的作品大量利用透视法则来构建"看起来合理但实际上不可能"的空间——
          永远向上的楼梯、水往高处流的瀑布、不断翻转的建筑结构。
        </p>

        <p className="lesson-paragraph">
          埃舍尔的透视悖论之所以令人信服，恰恰是因为<b>他的每一个局部都遵循严格的透视规律</b>。
          当你只看画面的一小部分时，一切都是正确的、合理的；
          但当你试图追踪一条路径走完全程时，才发现空间在逻辑上自相矛盾。
          他的作品是对透视法"有限真实性"的最深刻揭示——
          透视法只能保证局部的视觉准确性，而全局的空间一致性需要额外的约束。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2Fa%2Fa3%2FEscher%2527s_Relativity.jpg"
            alt="埃舍尔《相对性》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">相对性（Relativity）</div>
            <div className="artwork-meta">
              M.C. 埃舍尔（M.C. Escher）· 1953年 · 石版画
            </div>
            <div className="artwork-description">
              三组人物各自生活在不同的重力方向中——每组人物的楼梯和地面
              都遵循各自的透视逻辑，但三个重力系统共存于同一空间中，
              创造出不可能的建筑。这幅作品直接受到皮拉内西《虚构的监狱》的启发，
              并将透视悖论推向了极致。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">9.3 卡纳莱托 — 精确的城市透视</h3>

        <p className="lesson-paragraph">
          <b>卡纳莱托</b>（<em>Canaletto</em>，本名 Giovanni Antonio Canal，1697—1768）
          是威尼斯画派的风景画大师，以精确描绘威尼斯城市景观的
          <span className="term">景观画<span className="term-en">Veduta</span></span>闻名。
          他的画作以照片般的透视精确性著称——建筑的每一条线条、
          运河的每一个弯曲、广场的每一块铺石都经过精密的透视计算。
        </p>

        <p className="lesson-paragraph">
          卡纳莱托广泛使用<span className="term">暗箱<span className="term-en">Camera Obscura</span></span>
          作为辅助工具——这是一种利用小孔成像原理将实景投影到画面上的光学装置，
          相当于早期的"投影仪"。通过暗箱，他可以精确描摹场景中的透视关系，
          然后在工作室中完成画面的色彩和细节。这种方法使他的城市风景画
          达到了同时代无人能及的透视精确性。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fd%2Fd2%2FCanaletto_-_The_Grand_Canal_and_the_Church_of_the_Salute.jpg%2F1280px-Canaletto_-_The_Grand_Canal_and_the_Church_of_the_Salute.jpg"
            alt="卡纳莱托《大运河与安康圣母教堂》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">大运河与安康圣母教堂（The Grand Canal and the Church of the Salute）</div>
            <div className="artwork-meta">
              卡纳莱托（Canaletto）· 约1730年代 · 布面油画
            </div>
            <div className="artwork-description">
              卡纳莱托的城市景观画展示了线性透视与大气透视的完美结合。
              运河两岸的建筑严格遵循两点透视（甚至局部的一点透视），
              远处的建筑和天空则随着距离变得更浅、更蓝、更柔和。
              这种精确的透视感使他的画作成为历史学家研究18世纪威尼斯建筑的珍贵资料。
            </div>
          </div>
        </div>

        <blockquote className="lesson-quote">
          <p>
            "透视法不是艺术的束缚，而是自由的基石。
            只有当你完全理解了空间的法则，才能有意义地打破它。"
          </p>
          <div className="lesson-quote-source">
            —— 教学总结
          </div>
        </blockquote>

        <div className="lesson-info-box">
          <p>
            <b>本章小结：</b>透视是绘画中"最科学"的一个课题。从布鲁内莱斯基的光学实验到
            阿尔伯蒂的几何理论，从一点透视到三点透视，从达·芬奇的大气透视到
            张择端的散点透视——不同的空间表现方法服务于不同的观看方式和美学目标。
            掌握透视法则的画家可以精确地在平面上构建深度幻觉；
            而理解透视法则的局限的画家，则可以像埃舍尔那样，
            有意识地打破规则来创造超越现实的视觉体验。
          </p>
          <p>
            下一步练习建议：找一张从走廊一端拍摄的照片，在打印的照片上用尺子
            延长所有你能找到的平行线——确认它们是否汇聚于同一个灭点。
            然后尝试在白纸上用一点透视从头构建一个简单的走廊空间。
            这是建立"透视直觉"最有效的第一步。
          </p>
        </div>

      </div>
    </div>
  );
};
