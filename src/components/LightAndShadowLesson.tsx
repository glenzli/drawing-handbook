import React from 'react';
import { ArtworkImage } from './ArtworkImage';

export const LightAndShadowLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <h1 className="lesson-title">光影与明暗</h1>
      <div className="lesson-title-en">Light & Shadow — The Foundation of Form</div>

      <div className="lesson-content">
        {/* ============================================================
            INTRODUCTION
            ============================================================ */}
        <p className="lesson-paragraph">
          在所有造型艺术的语言中，<b>光影</b>是最具戏剧性、也最为本质的一种。
          没有光，我们看不见世界；没有影，世界将失去深度与体量。从史前洞穴壁画中火把投下的摇曳暗影，
          到文艺复兴时期卡拉瓦乔画室中那束精心控制的天窗光线，再到当代摄影棚中被无数柔光箱塑造的人像——
          <b>对光的理解与控制</b>始终是视觉艺术家最核心的能力之一。
        </p>
        <p className="lesson-paragraph">
          本章将从光的物理原理出发，系统讲解光源类型、<b>明暗五调子</b>、固有色与环境色的关系、
          黑白灰的价值体系，并回顾<em>明暗法</em>（Chiaroscuro）在美术史中的演变。
          最后，我们将讨论不同画种中处理光影的方法，并提供切实可行的练习建议。
        </p>

        <blockquote className="lesson-quote">
          <p>「光是绘画的灵魂。」</p>
          <div className="lesson-quote-source">—— 列奥纳多·达·芬奇 (Leonardo da Vinci)</div>
        </blockquote>

        {/* ============================================================
            SECTION 1: 光的物理基础
            ============================================================ */}
        <h2 className="lesson-section-title">一、光的物理基础</h2>

        <h3 className="lesson-subsection-title">1.1 光沿直线传播</h3>
        <p className="lesson-paragraph">
          理解光影的第一条基本法则极为简洁：<b>光沿直线传播</b>（Light travels in straight lines）。
          当光线遇到不透明物体时，被物体挡住的区域就形成了<span className="term">阴影<span className="term-en">Shadow</span></span>。
          阴影的形状、边缘硬度和深浅，都取决于光线的方向、距离和光源面积。
        </p>
        <p className="lesson-paragraph">
          这条原则在几何学中被称为<em>射影</em>（Projection）。无论你画的是一颗苹果还是一座大教堂，
          所有阴影的构造都可以用"从光源出发经过物体边缘的直线"来推导。
          掌握这一原理，你就能在任何想象的场景中——即使没有参考照片——准确地画出光影。
        </p>

        <h3 className="lesson-subsection-title">1.2 直射光与漫射光</h3>
        <p className="lesson-paragraph">
          光源可以分为两大类型：<b>直射光</b>（Direct Light）和<b>漫射光</b>（Diffused Light）。
          直射光来自一个相对较小的光源（如太阳、聚光灯），它产生<b>清晰、锐利的阴影边缘</b>和
          强烈的明暗对比。漫射光则来自大面积光源（如阴天的天空、柔光箱），
          阴影边缘柔和甚至几乎消失，明暗过渡平缓。
        </p>

        <div className="lesson-info-box">
          <p><b>关键概念：</b>阴影的"硬"与"软"并非由光的强弱决定，而是由<b>光源的相对面积</b>决定。
          一个很暗的聚光灯仍然会产生硬边阴影；一个很亮的巨大柔光箱则产生极柔的阴影。
          这就是为什么阴天的户外光（巨大的云层 = 巨大的光源面积）几乎看不到阴影，
          而晴天正午的太阳（相对于被摄物极小的光源）会产生刀刻般清晰的影子。</p>
        </div>

        <h3 className="lesson-subsection-title">1.3 光如何揭示形体</h3>
        <p className="lesson-paragraph">
          在纯粹的线描中，我们用轮廓线来暗示物体的形状。但在自然世界中，
          我们感知到的三维体积感几乎完全来自光影——<b>光影是形体的视觉证据</b>。
          一个白色的球体放在白色的背景前，如果照明完全均匀（纯漫射光），
          球体与背景将融为一体，失去一切立体感。只有当光从某个方向照射时，
          球体表面出现的亮面、灰面、暗面、反光和投影才让我们"看到"它是一个球。
        </p>
        <p className="lesson-paragraph">
          这就是为什么学习光影对<b>所有视觉艺术</b>都至关重要——无论你是写实油画家、
          概念设计师、3D建模师还是舞台灯光师，塑造光影的能力直接决定了
          你作品中形体的说服力和空间的深度感。
        </p>

        <blockquote className="lesson-quote">
          <p>「不是物体本身让我们看到它，而是光照射到物体上反射进我们眼睛的方式。」</p>
          <div className="lesson-quote-source">—— 约翰·拉斯金 (John Ruskin)，《现代画家》</div>
        </blockquote>

        {/* ============================================================
            SECTION 2: 光源类型
            ============================================================ */}
        <h2 className="lesson-section-title">二、光源类型</h2>

        <h3 className="lesson-subsection-title">2.1 自然光</h3>
        <p className="lesson-paragraph">
          <span className="term">自然光<span className="term-en">Natural Light</span></span>是画家最古老也最丰富的光源。
          它的色温、方向、强度随时间、天气和季节不断变化，为画面赋予独特的氛围。
        </p>

        <h4 className="lesson-h4">☀️ 正午阳光</h4>
        <p className="lesson-paragraph">
          正午的太阳几乎从正上方照射，产生短而硬的投影。色温接近中性白（约5500K），
          明暗对比强烈。这种光线虽然在生活中很常见，但在绘画和摄影中往往不被推荐——
          因为它使面部产生不美观的"浣熊眼"式阴影，且缺乏戏剧性。
        </p>

        <h4 className="lesson-h4">🌅 黄金时刻</h4>
        <p className="lesson-paragraph">
          <span className="term">黄金时刻<span className="term-en">Golden Hour</span></span>指日出后和日落前约一小时的时段。
          此时阳光以极低的角度穿过大气层，短波光（蓝光）被大量散射，
          剩余的光线呈现温暖的金黄至橙红色（约2500–3500K）。
          投影被极度拉长，形成戏剧性的长影。印象派画家莫奈对这个时段的光线痴迷不已——
          他的《干草堆》系列就是在不同时刻的自然光下反复描绘同一主题。
        </p>

        <h4 className="lesson-h4">☁️ 阴天漫射光</h4>
        <p className="lesson-paragraph">
          阴天时整个天空成为一个巨大的柔光箱，光线极度漫射。阴影几乎消失，
          色彩的饱和度反而显得更高（因为没有强烈高光的"洗白"效果）。
          这种光线非常适合画静物和人像细节，也是很多写生画家偏爱的户外光线条件。
        </p>

        <h4 className="lesson-h4">🌙 月光</h4>
        <p className="lesson-paragraph">
          月光本质上是太阳光经月球表面反射后到达地球的光线，色温偏冷（约4100K），
          但由于极其微弱，人眼的视杆细胞主导视觉，几乎感受不到色彩，
          只能看到蓝灰色的单色世界。画家在表现月光场景时，通常使用蓝灰色调的极低对比度画面，
          并以极少数暖黄色点缀（如窗内烛光）来暗示夜晚的氛围。
        </p>

        <h3 className="lesson-subsection-title">2.2 人工光</h3>
        <p className="lesson-paragraph">
          <span className="term">人工光<span className="term-en">Artificial Light</span></span>包括蜡烛、油灯、白炽灯、
          荧光灯、LED等。与自然光相比，人工光的最大优势是<b>可控性</b>——
          画家可以精确控制光源的位置、方向、强度和色温。
        </p>

        <h4 className="lesson-h4">🕯️ 烛光</h4>
        <p className="lesson-paragraph">
          烛光是最古典的人工光源之一。它的色温极暖（约1800K），光线衰减迅速
          （遵循<em>平方反比定律</em>——距离翻倍，亮度降至四分之一），
          因此只能照亮近处的极小区域，画面大部分沉入黑暗。
          法国画家<b>乔治·德·拉·图尔</b>（Georges de La Tour）是表现烛光场景的大师，
          他笔下的人物被温暖的烛光包裹，明暗交界极为清晰，充满神秘的宗教感。
        </p>

        <h4 className="lesson-h4">💡 聚光灯与环境光</h4>
        <p className="lesson-paragraph">
          聚光灯（Spotlight）是一种指向性很强的光源，能产生清晰的光锥和强烈的明暗分离。
          环境光（Ambient Light）则指空间中弥漫的、无明确方向的光线，通常由多次反射形成。
          在实际绘画中，我们经常将二者结合——以一个主光源（聚光灯角色）塑造形体，
          同时用环境光填充暗部细节，避免暗面漆黑一片。
        </p>

        <h3 className="lesson-subsection-title">2.3 光源方向</h3>
        <p className="lesson-paragraph">
          光照方向对画面的情绪表达有决定性的影响。以下是最常见的几种照明角度：
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>照明方向</th>
                <th>英文名</th>
                <th>特征描述</th>
                <th>情绪 / 效果</th>
                <th>典型应用</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>正面光</b></td>
                <td>Front Light</td>
                <td>光从观者方向照射，阴影落在物体背后</td>
                <td>平坦、安全、明亮</td>
                <td>证件照、时尚摄影的"大平光"</td>
              </tr>
              <tr>
                <td><b>侧面光</b></td>
                <td>Side Light</td>
                <td>光从物体侧面照射，一半亮一半暗</td>
                <td>戏剧性、塑造力强、显质感</td>
                <td>经典肖像、素描习作</td>
              </tr>
              <tr>
                <td><b>伦勃朗光</b></td>
                <td>Rembrandt Light</td>
                <td>45° 侧上方照射，暗侧面颊形成三角形亮斑</td>
                <td>庄重、古典、深沉</td>
                <td>古典油画肖像、高级人像摄影</td>
              </tr>
              <tr>
                <td><b>逆光 / 轮廓光</b></td>
                <td>Back / Rim Light</td>
                <td>光从物体背后照射，形成发光轮廓</td>
                <td>神圣、浪漫、剪影效果</td>
                <td>风光摄影逆光、宗教画光晕</td>
              </tr>
              <tr>
                <td><b>顶光</b></td>
                <td>Top Light</td>
                <td>光从正上方照射，眼窝和鼻下产生深影</td>
                <td>神秘、不安、审讯感</td>
                <td>戏剧舞台、表现主义</td>
              </tr>
              <tr>
                <td><b>底光</b></td>
                <td>Under Light</td>
                <td>光从下方照射，反转正常阴影关系</td>
                <td>恐怖、怪异、超自然</td>
                <td>恐怖片、篝火场景</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">2.4 伦勃朗光——经典的45°照明</h3>
        <p className="lesson-paragraph">
          <span className="term">伦勃朗光<span className="term-en">Rembrandt Lighting</span></span>
          得名于荷兰黄金时代大师伦勃朗·凡·莱因（Rembrandt van Rijn），
          他在无数肖像画和自画像中使用了这种照明方式。其核心特征是：
          光线从被摄者面部约<b>45°侧上方</b>射入，使远离光源的面颊上出现一个
          <b>倒三角形的光斑</b>（由鼻影下方的缝隙透出）。
        </p>
        <p className="lesson-paragraph">
          这种照明之所以成为经典，是因为它在平面上创造了极佳的<b>三维体积感</b>——
          面部的亮面、灰面和暗面比例恰当，既有足够的戏剧性，又不至于让暗面完全看不见细节。
          至今，它仍是肖像摄影和人像油画中最常被推荐的基础照明方式之一。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fb%2Fbd%2FRembrandt_van_Rijn_-_Self-Portrait_-_Google_Art_Project.jpg"
            alt="伦勃朗自画像展示经典的伦勃朗光照明"
          />
          <div className="artwork-caption">
            <div className="artwork-title">自画像 (Self-Portrait)</div>
            <div className="artwork-meta">伦勃朗·凡·莱因 · 约1660年 · 布面油画 · 肯伍德庄园</div>
            <div className="artwork-description">
              注意暗面面颊上由鼻影下方透出的三角形亮斑——这正是"伦勃朗光"的标志性特征。
              光线从画面左上方约45°角射入，将面部分为清晰的亮面与暗面，
              暗面中可以看到微妙的反射光，保留了丰富的细节层次。
            </div>
          </div>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 实践提示</div>
          <p>设置伦勃朗光很简单：将一盏台灯放在模特面部约45°侧上方位置，
          调整角度直到暗面面颊出现三角形光斑。三角形的底边不应超过鼻子的宽度，
          高度不应超过眼睛到嘴巴的距离。这是判断角度是否正确的经验法则。</p>
        </div>

        {/* ============================================================
            SECTION 3: 明暗五调子
            ============================================================ */}
        <h2 className="lesson-section-title">三、明暗五调子</h2>

        <p className="lesson-paragraph">
          <span className="term">明暗五调子<span className="term-en">The Five Values</span></span>
          是中国美术教育体系中描述物体在光照下明暗关系的核心概念。
          它将物体受光后呈现的明暗变化归纳为五个基本层次，
          是理解和表现<b>一切形体</b>的基础。无论你画的是石膏球体还是人的面部，
          这五个调子始终存在。
        </p>

        <h3 className="lesson-subsection-title">3.1 五调子详解</h3>

        <h4 className="lesson-h4">① 亮面 (Highlight / Light)</h4>
        <p className="lesson-paragraph">
          <span className="term">亮面<span className="term-en">Highlight</span></span>是物体表面正对光源、
          反射最多光线的区域。在光滑的表面上（如玻璃球、金属器具），
          高光会集中为一个极亮的点或小区域，称为<b>高光点</b>（Specular Highlight）；
          在粗糙的表面上（如粗陶、棉布），高光区域更大但更柔和，
          逐渐过渡为中间调。
        </p>
        <p className="lesson-paragraph">
          高光的位置取决于<b>光源方向</b>和<b>观察角度</b>的关系（反射定律：入射角等于反射角）。
          当观者移动位置时，高光也会随之移动——这是判断高光与亮面区别的关键。
          高光是"跟着眼睛走"的，而亮面是"跟着光走"的。
        </p>

        <h4 className="lesson-h4">② 灰面 (Halftone / Mid-tone)</h4>
        <p className="lesson-paragraph">
          <span className="term">灰面<span className="term-en">Halftone</span></span>是亮面与暗面之间的过渡地带，
          也叫<b>中间调</b>。它是物体<b>固有色</b>表现得最准确的区域——
          因为它既没有受到高光的"洗白"，也没有被阴影"压暗"。
          在写生中，如果你想判断一个物体"本来是什么颜色"，就看它的灰面。
        </p>
        <p className="lesson-paragraph">
          灰面的过渡是否自然，决定了画面中<b>体积感</b>的品质。初学者常犯的错误是
          只画"黑"和"白"，而忽略了灰面的丰富层次——结果画面非常生硬，
          像是在纸板上贴了黑色和白色胶带，而不是一个圆润的三维形体。
        </p>

        <h4 className="lesson-h4">③ 明暗交界线 (Core Shadow / Terminator)</h4>
        <p className="lesson-paragraph">
          <span className="term">明暗交界线<span className="term-en">Core Shadow / Terminator</span></span>
          是五调子中最关键、也最容易被误解的概念。它不是一条"线"，
          而是一个<b>狭长的暗带</b>，标志着物体表面从受光面向背光面的转折。
        </p>
        <p className="lesson-paragraph">
          <b>这里是物体表面最暗的区域——比投影还暗</b>。为什么？因为明暗交界线处的表面
          既接收不到光源的直射光（它已经转向背光方向），又接收不到反射光
          （反射光从下方或周围环境反弹回来，只能照亮完全背光的区域）。
          它处于一个"光的死角"。
        </p>

        <div className="lesson-warning-box">
          <p><b>⚠️ 常见误区：</b>很多初学者认为"投影是最暗的"——这是错误的。
          投影虽然也很暗，但它通常能接收到来自天空或周围环境的少量漫射光。
          而明暗交界线处的表面因其几何位置的特殊性，是真正的"最暗区域"。
          在画球体或圆柱体时，请务必让明暗交界线成为最暗的一笔。</p>
        </div>

        <h4 className="lesson-h4">④ 反光 (Reflected Light)</h4>
        <p className="lesson-paragraph">
          <span className="term">反光<span className="term-en">Reflected Light</span></span>是暗面中靠近底部
          或靠近反射环境的区域出现的相对较亮的调子。它来自光线照射到桌面、墙壁
          或其他物体后反弹回来的二次反射光。反光使暗面不至于漆黑一片，
          并且微妙地揭示了暗面的形体转折和色彩。
        </p>

        <div className="lesson-info-box">
          <p><b>反光的"度"：</b>初学者最常犯的错误之一是<b>把反光画得太亮</b>，
          甚至亮过灰面。请记住这条铁律：<b>反光再亮，也不能亮过灰面的最暗处</b>。
          如果反光比灰面还亮，形体就会"鼓"出来——原本的暗面看起来像是另一个受光面，
          整个体积感立刻崩塌。在明度关系上，反光属于暗面系统的一部分。</p>
        </div>

        <h4 className="lesson-h4">⑤ 投影 (Cast Shadow)</h4>
        <p className="lesson-paragraph">
          <span className="term">投影<span className="term-en">Cast Shadow</span></span>是物体阻挡光线后
          在周围表面上形成的阴影。与物体"自身"的阴影（暗面和明暗交界线）不同，
          投影的形状由<b>物体的轮廓</b>和<b>承接阴影的表面形状</b>共同决定。
        </p>
        <p className="lesson-paragraph">
          投影有两个重要的视觉特征：第一，<b>近实远虚</b>——靠近物体底部（接触点）的投影
          最暗、边缘最清晰，随着远离物体，投影逐渐变淡、边缘变模糊。
          第二，投影的色彩并非纯黑——它带有<b>光源互补色</b>的倾向
          （暖光下的投影偏冷，冷光下的投影偏暖），这一点在后面的"固有色与环境色"部分将详细讨论。
        </p>

        <h3 className="lesson-subsection-title">3.2 球体上的五调子</h3>
        <p className="lesson-paragraph">
          球体是研究明暗五调子的最佳对象，因为它的表面是连续曲面，
          五个调子之间的过渡是最平滑、最标准的。想象一个白色石膏球体，
          放在灰色桌面上，一盏灯从左上方45°照射：
        </p>

        <ol className="lesson-list">
          <li><b>亮面</b>位于球体左上方——正对光源的区域，其中最亮处有一个小小的高光点。</li>
          <li><b>灰面</b>从亮面向右侧和下方渐变延伸，明度逐渐降低，色调最接近球体本色。</li>
          <li><b>明暗交界线</b>是一条从球体上方弯曲至下方的弧形暗带——它不在球体的边缘，
          而在球体最大轮廓线略偏内侧的位置。它是整个球体上最暗的区域。</li>
          <li><b>反光</b>出现在球体右下方和底部——来自桌面和环境反射回来的光线。
          它比明暗交界线亮，但一定比灰面暗。</li>
          <li><b>投影</b>落在桌面上，向右后方延伸。靠近球体底部的投影最暗最实，
          远端逐渐淡化消散。</li>
        </ol>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 明度排序记忆口诀</div>
          <p>五调子从亮到暗的排序为：<b>高光 → 亮面 → 灰面 → 反光 → 投影 → 明暗交界线</b>。
          注意反光的位置——它在暗面之中，但比投影和明暗交界线稍亮。
          记住：明暗交界线最暗，反光不得亮过灰面。</p>
        </div>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/five_values_sphere.png"
            alt="球体明暗五调子示意"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">
            <div className="artwork-title">球体的五大明暗层次</div>
            <div className="artwork-meta">Five Tonal Values on a Sphere</div>
            <div className="artwork-description">
              从亮面（Highlight）到灰面（Halftone）、明暗交界线（Core Shadow）、
              反光（Reflected Light）、投影（Cast Shadow）——五个层次构成了
              一切立体形态的明暗基础。注意明暗交界线是最暗的区域，反光不得亮过灰面。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.3 调子之间的过渡</h3>
        <p className="lesson-paragraph">
          五调子之间的过渡方式取决于物体的<b>几何形状</b>：
        </p>
        <ul className="lesson-list">
          <li><b>球体 / 圆柱体</b>：各调子之间的过渡极为平滑渐进，没有突然的明暗跳跃。</li>
          <li><b>正方体 / 棱柱体</b>：相邻面之间在棱边处发生<b>突然的</b>明暗变化——
          每个平面内部的调子相对均匀，但面与面之间会出现清晰的明暗分界。</li>
          <li><b>复合形体</b>（如人体面部）：既有平面转折的硬边过渡（如鼻梁、颧骨），
          也有曲面的柔和过渡（如面颊、额头），两种类型交织出现。</li>
        </ul>
        <p className="lesson-paragraph">
          理解这一点极为重要：当你画一个圆形的物体时，
          所有的明暗边缘都应该是<b>柔和的</b>（soft edge）；
          当你画一个有棱角的物体时，面与面之间的明暗边缘应该是<b>锐利的</b>（hard edge）。
          <b>边缘的硬度</b>传达了物体的几何特征——这甚至比调子的深浅更加重要。
        </p>

        {/* ============================================================
            SECTION 4: 固有色与环境色
            ============================================================ */}
        <h2 className="lesson-section-title">四、固有色与环境色</h2>

        <h3 className="lesson-subsection-title">4.1 固有色的概念</h3>
        <p className="lesson-paragraph">
          <span className="term">固有色<span className="term-en">Local Color</span></span>是指物体在
          标准白色光照下呈现的"本来"颜色——苹果是红的，叶子是绿的，天空是蓝的。
          然而在真实的视觉体验中，我们几乎从来看不到"纯粹"的固有色——
          因为光线的色温、强度和方向时刻在改变我们感知到的色彩。
        </p>

        <h3 className="lesson-subsection-title">4.2 光色如何改变物体颜色</h3>
        <p className="lesson-paragraph">
          一个简单的例子：在<b>暖色灯泡</b>（色温约3000K）下，白色的衬衫看起来偏黄；
          在<b>冷色日光灯</b>下，同一件衬衫看起来偏蓝白。这不是幻觉——
          物体呈现的颜色 = 光源颜色 × 物体表面的反射特性。
          如果光源缺少某种波长的光，物体就无法反射那种波长，
          其颜色就会发生偏移。
        </p>
        <p className="lesson-paragraph">
          在绘画中，这意味着你永远不能只依赖"固有色"来调色——
          你必须考虑<b>光源的色温</b>对整个画面色彩的影响。
        </p>

        <h3 className="lesson-subsection-title">4.3 冷暖交替规律</h3>
        <p className="lesson-paragraph">
          这是色彩与光影中最重要的规律之一：
        </p>
        <div className="lesson-info-box">
          <p><b>暖光 → 暖亮面，冷阴影</b>：当光源为暖色（如落日、烛光、钨丝灯）时，
          物体受光面带有暖色倾向（偏黄、偏橙），而阴影区域则偏向冷色（偏蓝、偏紫）。</p>
          <p><b>冷光 → 冷亮面，暖阴影</b>：当光源为冷色（如北面天光、荧光灯）时，
          受光面偏冷（偏蓝），而阴影则偏暖（偏橙褐）。</p>
          <p>这种<b>冷暖交替</b>的现象在受光面与背光面的交界处最为明显。
          它是色彩光影中创造空间感和真实感的关键——即使在同一个物体上，
          亮面和暗面的色温也是相反的。</p>
        </div>

        <h3 className="lesson-subsection-title">4.4 色温在形体上的渐变</h3>
        <p className="lesson-paragraph">
          在写实绘画中，色温的变化不是突然的开关切换，而是沿着形体表面<b>连续渐变</b>的。
          以暖光照射下的人脸为例：高光区最暖（带黄橙色），灰面逐渐趋向中性，
          明暗交界线处开始出现冷色调（微带紫红），到反光区又会根据环境色
          （如绿色衣领的反射）产生新的色彩。
        </p>
        <p className="lesson-paragraph">
          优秀的色彩画家能在一个物体上表现出<b>从暖到冷再到环境色</b>的复杂色温变化，
          而不仅仅是"涂上固有色然后加黑变暗"。这种能力需要大量的观察和练习来培养。
        </p>

        <h3 className="lesson-subsection-title">4.5 印象派的革命性观察</h3>
        <p className="lesson-paragraph">
          在印象派之前，学院派画家的暗部处理方式通常很简单：
          在固有色中加入黑色或棕色来表示阴影。这种方法产生了沉闷、缺乏空气感的画面。
          <b>印象派画家的革命性贡献</b>之一就是发现并强调了<b>阴影中的色彩</b>——
          尤其是户外阳光下的阴影并非灰色或棕色，而是充满了紫色、蓝色和靛色。
        </p>

        <blockquote className="lesson-quote">
          <p>「阴影不是黑色的。没有一个阴影是没有颜色的。它们总是有颜色。
          自然界中只有色彩和光，黑色和白色不是色彩。」</p>
          <div className="lesson-quote-source">—— 皮耶尔-奥古斯特·雷诺阿 (Pierre-Auguste Renoir)</div>
        </blockquote>

        <p className="lesson-paragraph">
          莫奈在他的《干草堆》系列中展示了同一个主题在不同光线下呈现的截然不同的色彩——
          金色阳光下的紫蓝色阴影、落日余晖中的玫瑰色阴影、雪地中的淡蓝色阴影。
          这些作品证明了<b>"阴影中没有黑色"</b>的原则，深刻改变了此后所有画家对色彩的理解。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F6%2F60%2FClaude_Monet_-_Meules_%25281890%2529.jpg"
            alt="莫奈《干草堆》系列展示不同光线下的色彩变化"
          />
          <div className="artwork-caption">
            <div className="artwork-title">干草堆（日落）(Meules / Haystacks)</div>
            <div className="artwork-meta">克劳德·莫奈 · 1890年 · 布面油画 · 私人收藏</div>
            <div className="artwork-description">
              注意干草堆受光面的金橙色与阴影面的紫蓝色形成鲜明的冷暖对比。
              这不是莫奈的"想象"——而是他在特定时刻的真实观察。
              投影同样不是黑色或灰色，而是带有丰富的蓝紫色调。
            </div>
          </div>
        </div>

        {/* ============================================================
            SECTION 5: 黑白灰关系
            ============================================================ */}
        <h2 className="lesson-section-title">五、黑白灰关系（Value Structure）</h2>

        <h3 className="lesson-subsection-title">5.1 什么是"价值"</h3>
        <p className="lesson-paragraph">
          在绘画中，<span className="term">明度<span className="term-en">Value</span></span>（也译作"价值"或"黑白灰"）
          指的是色彩的明暗程度——从纯白到纯黑之间的灰度等级。
          它是独立于色相和饱和度的维度，却往往是<b>三者中最重要的一个</b>。
        </p>

        <blockquote className="lesson-quote">
          <p>「Value does the work, color gets the credit.」</p>
          <p>（明度在做功，色彩在领赏。）</p>
          <div className="lesson-quote-source">—— 画家常引用的格言</div>
        </blockquote>

        <p className="lesson-paragraph">
          这句格言道出了一个深刻的真理：一幅画如果<b>明度关系</b>正确，
          即使色彩有所偏差，画面仍然"看起来对"；反过来，如果明度关系混乱，
          即使使用了最精准的色彩，画面也会显得不协调。
          这就是为什么把彩色画面转为灰度后仍然"好看"的作品，才是真正立得住的作品。
        </p>

        <h3 className="lesson-subsection-title">5.2 眯眼观察法</h3>
        <p className="lesson-paragraph">
          <span className="term">眯眼观察<span className="term-en">Squinting</span></span>是画家判断明度关系
          的经典方法。当你半闭双眼时，视觉细节被过滤掉，只剩下最基本的明暗色块。
          这使你能更清晰地看到场景中的<b>大明度关系</b>——哪些区域是亮的，
          哪些是暗的，哪些是中间调。
        </p>
        <p className="lesson-paragraph">
          在写生或创作时，<b>定期眯眼审视</b>你的画面和参考对象，
          比较二者的大明度关系是否一致。这比逐个比较色彩准确得多，
          也是专业画家在作画过程中最常做的动作之一。
        </p>

        <h3 className="lesson-subsection-title">5.3 明度计划与"Notan"</h3>
        <p className="lesson-paragraph">
          <span className="term">Notan<span className="term-en">濃淡 / ノタン</span></span>
          是一个源自日语的概念，意为"浓淡"——明与暗的和谐配置。
          在西方绘画教育中，Notan 被用来指代一种<b>简化的明度设计</b>——
          通常只用黑白两个值（或黑白灰三个值）来概括一个画面的核心构图。
        </p>

        <h4 className="lesson-h4">三值练习 (Three-Value Study)</h4>
        <p className="lesson-paragraph">
          三值练习是训练明度感知的最佳入门方式。将场景简化为三个明度层级：
        </p>
        <ol className="lesson-list">
          <li><b>亮（Light）</b>——画面中最亮的区域，通常是天空、光源和受光的亮面。</li>
          <li><b>中（Mid）</b>——大多数物体的固有色调，占画面最大比例。</li>
          <li><b>暗（Dark）</b>——最暗的阴影、投影和深色物体。</li>
        </ol>

        <h4 className="lesson-h4">五值与全色域明度阶</h4>
        <p className="lesson-paragraph">
          在三值的基础上，可以细分为<b>五值</b>（加入亮灰和暗灰）或更精细的
          <b>九值明度阶</b>（从纯白到纯黑分为9级）。传统学院训练中，
          学生需要能在纸上精确地画出至少9个可辨别的灰度级别。
          这种训练极大地提升了对微妙明度差异的感知能力。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>明度级别</th>
                <th>色阶描述</th>
                <th>典型对应物</th>
                <th>绘画中的角色</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>1 (最亮)</b></td>
                <td>纯白</td>
                <td>纸面白、雪地、高光点</td>
                <td>视觉焦点、光源所在</td>
              </tr>
              <tr>
                <td><b>2–3</b></td>
                <td>浅灰</td>
                <td>天空、浅色衣物、受光面</td>
                <td>亮面与灰面的上半段</td>
              </tr>
              <tr>
                <td><b>4–5</b></td>
                <td>中灰</td>
                <td>大多数物体的中间调</td>
                <td>最大面积的基调区域</td>
              </tr>
              <tr>
                <td><b>6–7</b></td>
                <td>深灰</td>
                <td>暗色物体、阴影面</td>
                <td>暗面、投影的中间段</td>
              </tr>
              <tr>
                <td><b>8–9 (最暗)</b></td>
                <td>接近纯黑</td>
                <td>深色布料、明暗交界线、深投影</td>
                <td>最强对比、"锚点"</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">5.4 为什么明度比色彩更重要</h3>
        <p className="lesson-paragraph">
          我们的视觉系统对<b>明度差异</b>的敏感度远高于对<b>色彩差异</b>的敏感度。
          在进化的角度看，这是因为在低光环境下辨别形体（黑白灰）对生存至关重要，
          而辨色能力则是次要的"奢侈品"。
        </p>
        <p className="lesson-paragraph">
          这就解释了为什么一幅黑白素描可以完美地传达形体、空间和光影，
          而一幅色彩很漂亮但明度混乱的画却让人感觉"哪里不对"。
          <b>明度是画面结构的骨架</b>——它决定了可读性（我们能否看清物体）、
          空间感（物体的前后关系）和焦点（哪里吸引眼球）。色彩则是在这个骨架上的"肌肤"。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 快速检查法</div>
          <p>在数字绘画中，你可以随时将画面转为灰度来检查明度关系。
          在传统绘画中，你可以透过一片红色醋酸纸（Red Acetate Filter）
          观看画面——红色滤镜会大幅降低色彩的干扰，帮助你看清明度。
          此外，用手机拍照后调成黑白也是一种快速有效的方法。</p>
        </div>

        {/* ============================================================
            SECTION 6: 明暗法的历史
            ============================================================ */}
        <h2 className="lesson-section-title">六、明暗法的历史（Chiaroscuro）</h2>

        <p className="lesson-paragraph">
          <span className="term">明暗法<span className="term-en">Chiaroscuro</span></span>
          一词来自意大利语，由"chiaro"（明亮）和"oscuro"（黑暗）组合而成，
          字面意思就是"明与暗"。作为一种绘画技法和美学理念，
          它指的是通过<b>光与影的强烈对比</b>来塑造形体和创造戏剧性效果。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/chiaroscuro_lighting.png"
            alt="明暗对照法"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">明暗对照法 (Chiaroscuro)：利用强烈的明暗对比（如典型的伦勃朗光）来塑造体积感与戏剧张力</div>
        </div>

        <h3 className="lesson-subsection-title">6.1 古代的光影表现</h3>
        <p className="lesson-paragraph">
          光影表现的历史可以追溯到古希腊。公元前5世纪的画家
          <b>阿波罗多洛斯</b>（Apollodorus）被古人称为"影子画家"（Skiagraphos），
          据说他是第一个系统使用渐变明暗来表现立体感的画家。
          虽然他的作品无一存世，但古希腊瓶画和庞贝壁画中可以看到
          早期光影处理的痕迹——用深浅不同的色彩来暗示衣褶的凹凸。
        </p>

        <h3 className="lesson-subsection-title">6.2 文艺复兴的"Sfumato"</h3>
        <p className="lesson-paragraph">
          文艺复兴时期，光影表现迎来了划时代的飞跃。达·芬奇发展了
          <span className="term">晕涂法<span className="term-en">Sfumato</span></span>——
          一种极其精细的明暗过渡技法，使轮廓线消失在烟雾般的柔和渐变中。
          《蒙娜丽莎》的面部就是 Sfumato 的巅峰之作——嘴角和眼角的阴影
          模糊而不确定，创造了那个著名的"神秘微笑"。
        </p>
        <p className="lesson-paragraph">
          达·芬奇在他的绘画笔记中详细分析了光影原理——物体上的阴影如何随形体曲率变化，
          投影如何随光源距离而改变。他可能是历史上第一个以科学方法系统研究光影的画家。
        </p>

        <h3 className="lesson-subsection-title">6.3 暗色主义——卡拉瓦乔的革命</h3>
        <p className="lesson-paragraph">
          如果说达·芬奇是光影的科学家，那么<b>卡拉瓦乔</b>（Michelangelo Merisi da Caravaggio）
          就是光影的戏剧导演。他发展了一种被后人称为
          <span className="term">暗色主义<span className="term-en">Tenebrism</span></span>的极端风格——
          画面大部分沉入漆黑的暗夜中，只有来自画面外的一束强光照亮主要人物，
          形成刀切般锐利的明暗对比。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F4%2F48%2FThe_Calling_of_Saint_Matthew-Caravaggo_%25281599-1600%2529.jpg"
            alt="卡拉瓦乔《圣马太蒙召》展示暗色主义光影"
          />
          <div className="artwork-caption">
            <div className="artwork-title">圣马太蒙召 (The Calling of Saint Matthew)</div>
            <div className="artwork-meta">卡拉瓦乔 · 1599–1600年 · 布面油画 · 322×340cm · 罗马圣王路易堂</div>
            <div className="artwork-description">
              一束来自画面右上方的光线斜穿过昏暗的房间，精确地照亮了基督的手和马太的面孔。
              光线本身几乎成为画面的"主角"——它不仅照亮了人物，更赋予了这个宗教故事
              强烈的叙事张力。注意光线穿过画面的对角方向，以及深暗背景与明亮人物之间
              极端的明度对比。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          卡拉瓦乔的影响是深远的。他的暗色主义风格启发了一代"卡拉瓦乔主义者"
          （Caravaggisti），包括意大利的真蒂莱斯基（Artemisia Gentileschi）、
          荷兰的亨特霍斯特（Gerrit van Honthorst），以及法国的乔治·德·拉·图尔。
        </p>

        <h3 className="lesson-subsection-title">6.4 乔治·德·拉·图尔——烛光大师</h3>
        <p className="lesson-paragraph">
          <b>乔治·德·拉·图尔</b>（Georges de La Tour，1593–1652）是法国巴洛克时期
          最杰出的光影画家之一。与卡拉瓦乔从画面外射入的"戏剧聚光灯"不同，
          德·拉·图尔偏爱将光源——通常是一支蜡烛——<b>直接放在画面之中</b>。
          烛光从画面内部向外辐射，人物的面庞和双手被温暖的光线照亮，
          其余部分则沉入深沉的暗色。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F6%2F63%2FGeorges_de_La_Tour_-_The_Penitent_Magdalen_-_Google_Art_Project.jpg"
            alt="乔治·德·拉·图尔《忏悔的抹大拉》烛光场景"
          />
          <div className="artwork-caption">
            <div className="artwork-title">忏悔的抹大拉 (The Penitent Magdalen)</div>
            <div className="artwork-meta">乔治·德·拉·图尔 · 约1640年 · 布面油画 · 大都会艺术博物馆</div>
            <div className="artwork-description">
              烛光从画面中央向四周扩散，遵循平方反比定律——最靠近蜡烛的头骨和手部最亮，
              面部次之，衣裙的下部则逐渐融入黑暗。注意画家如何用单一光源
              就创造出了深沉的冥想氛围和强烈的精神表达力。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">6.5 伦勃朗的金色光辉</h3>
        <p className="lesson-paragraph">
          <b>伦勃朗·凡·莱因</b>（Rembrandt van Rijn，1606–1669）将明暗法推向了
          最诗意也最深邃的境界。他的光影既不像卡拉瓦乔那样尖锐刺目，
          也不像德·拉·图尔那样集中于烛光——伦勃朗的光线仿佛从内部发出，
          赋予人物一种温暖的<b>金色光辉</b>。他的暗部极其丰富，
          在透明的棕色和琥珀色薄层下隐藏着无数微妙的细节。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F5%2F5a%2FThe_Night_Watch_-_HD.jpg"
            alt="伦勃朗《夜巡》展示戏剧性群像光影"
          />
          <div className="artwork-caption">
            <div className="artwork-title">夜巡 (The Night Watch)</div>
            <div className="artwork-meta">伦勃朗·凡·莱因 · 1642年 · 布面油画 · 363×437cm · 荷兰国立博物馆</div>
            <div className="artwork-description">
              这幅巨作的真正名称是《弗朗斯·班宁·科克上尉和威廉·凡·鲁伊滕伯格中尉的民兵连》。
              光线从画面左上方射入，戏剧性地照亮了中央的两位军官和他们身后的旗手，
              周围的民兵则处于不同程度的明暗之中。注意小女孩身上的亮光——
              伦勃朗在一片暗调中用这个明亮的"小音符"创造了画面的节奏感。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">6.6 维米尔——窗光的诗意</h3>
        <p className="lesson-paragraph">
          如果说伦勃朗表现的是光的戏剧性，那么<b>约翰内斯·维米尔</b>
          （Johannes Vermeer，1632–1675）表现的是光的<b>安静与诗意</b>。
          维米尔几乎所有的室内场景都使用同一种光源——来自画面左侧的<b>窗光</b>。
          这种柔和的侧面漫射光均匀地照亮了室内空间，
          在人物的面庞和衣物上留下细腻的明暗过渡。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F2%2F20%2FJohannes_Vermeer_-_Het_melkmeisje_-_Google_Art_Project.jpg"
            alt="维米尔《倒牛奶的女仆》展示窗光照明"
          />
          <div className="artwork-caption">
            <div className="artwork-title">倒牛奶的女仆 (The Milkmaid)</div>
            <div className="artwork-meta">约翰内斯·维米尔 · 约1658年 · 布面油画 · 45.5×41cm · 荷兰国立博物馆</div>
            <div className="artwork-description">
              窗光从画面左上方柔和地照入，在女仆的面颊和前臂上形成温暖的亮面，
              袖口和围裙下方则过渡为柔和的阴影。注意墙面上从亮到暗的渐变——
              这是真实窗光的自然衰减。维米尔对面包和牛奶上的小高光点的描绘极为精妙，
              暗示了它们各自不同的材质。
            </div>
          </div>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 学习建议</div>
          <p>将你的画桌安排在一扇朝北的窗户旁（北面光线最稳定，不会有直射阳光的干扰），
          就能获得类似维米尔画中的柔和窗光。这是最经典也最适合初学者的写生照明方式。</p>
        </div>

        {/* ============================================================
            SECTION 7: 光影在不同画种中的处理
            ============================================================ */}
        <h2 className="lesson-section-title">七、光影在不同画种中的处理</h2>

        <h3 className="lesson-subsection-title">7.1 素描中的光影技法</h3>
        <p className="lesson-paragraph">
          在<b>素描</b>中，画家通过不同的笔触组织方式来表现明暗。
          主要有以下几种经典技法：
        </p>
        <ul className="lesson-list">
          <li>
            <b>排线法 (Hatching)</b>：用一组平行的线条铺设调子。
            线条的密度决定明度——线条越密越暗，越疏越亮。
            线条的方向通常沿着形体的结构线走，帮助暗示三维形体。
          </li>
          <li>
            <b>交叉排线 (Cross-Hatching)</b>：在第一层排线上叠加第二层甚至第三层不同方向的线条。
            层数越多，调子越深。这是创造丰富中间调的有力手段。
          </li>
          <li>
            <b>点彩法 (Stippling)</b>：用密集的点来建立调子。点的密度越高，区域越暗。
            这种技法极其耗时，但能产生独特的肌理效果，尤其适合表现皮肤和石材质感。
          </li>
          <li>
            <b>揉擦法 (Blending / Stumping)</b>：用纸擦笔、手指或棉花将铅笔粉末揉擦均匀，
            创造出光滑连续的调子过渡。这在表现柔和的球形体（如人脸、水果）时非常有效，
            但要注意不要过度揉擦导致画面"肉"且失去力度。
          </li>
        </ul>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 技法选择建议</div>
          <p>初学者建议从排线法入手，它既能训练手的控制力，又能培养对线条方向与形体关系的敏感度。
          在掌握排线后再尝试交叉排线，最后尝试揉擦法。避免一上来就用揉擦——
          很多初学者因为揉擦"看起来容易"而过早依赖它，结果反而不利于线条控制力的培养。</p>
        </div>

        <h3 className="lesson-subsection-title">7.2 水彩中的光影</h3>
        <p className="lesson-paragraph">
          <b>水彩</b>的光影处理有一条独特的核心原则：
          <span className="term">留白即高光<span className="term-en">Preserve the White</span></span>。
          由于水彩颜料是半透明的，纸面的白色就是画面中最亮的光。
          一旦涂上了颜色，就再也无法回到纸面的白——
          所以水彩画家必须在作画之前就<b>规划好哪些区域需要保留为白色</b>。
        </p>
        <p className="lesson-paragraph">
          水彩的明暗通常通过<b>叠加层次</b>来构建——先铺淡色大关系，
          然后逐层加深暗部，每一层都是在前一层干燥后叠加的（湿上干技法）。
          也可以用湿上湿技法让色彩在湿润的纸面上自然融合，产生柔和的明暗过渡。
        </p>

        <h3 className="lesson-subsection-title">7.3 油画中的光影</h3>
        <p className="lesson-paragraph">
          <b>油画</b>的光影处理有两大传统路径：
        </p>
        <h4 className="lesson-h4">间接画法 (Indirect / Layered Painting)</h4>
        <p className="lesson-paragraph">
          古典大师（如卡拉瓦乔、伦勃朗、维米尔）多使用<b>间接画法</b>——
          先在棕色或灰色底色上用单色调建立完整的明暗关系（即
          <span className="term">单色底稿<span className="term-en">Grisaille / Dead Coloring</span></span>），
          然后在其上叠加透明和半透明的色彩层（Glazing），
          让底层的明暗透过色彩层显现。这种方法的优势是明暗关系极其稳固——
          因为明暗是在色彩之前独立解决的。
        </p>
        <h4 className="lesson-h4">直接画法 (Alla Prima / Direct Painting)</h4>
        <p className="lesson-paragraph">
          印象派以降，很多画家采用<b>直接画法</b>——在一次绘画过程中
          同时处理明暗和色彩。每一笔都携带正确的明度、色相和饱和度，
          "一笔到位"。这种方法更快、更鲜活，但对画家的综合判断力要求更高——
          你需要同时正确判断一个色块的明暗和色彩，没有"先画黑白再上色"的安全网。
        </p>

        <h3 className="lesson-subsection-title">7.4 中国画中的光影</h3>
        <p className="lesson-paragraph">
          与西方绘画对光影的深度依赖不同，<b>中国传统绘画</b>几乎不描绘光影。
          中国画家用<b>墨色的浓淡</b>（焦、浓、重、淡、清）来表现物象的层次和质感，
          但这种明暗变化并不来自特定的光源方向——它更多是一种
          <b>概念性的明暗</b>，用于区分前后关系和结构转折。
        </p>
        <p className="lesson-paragraph">
          这种差异根源于中西方不同的绘画哲学：西方绘画追求对视觉真实的模拟
          （"画你所看到的"），光影是最重要的视觉证据之一；
          中国画追求的是对物象<b>神韵</b>和<b>气韵</b>的表达（"画你所感受到的"），
          光影作为外在条件的偶然产物，被认为不是物体本质的一部分，因此被有意忽略。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>西方绘画的光影</th>
                <th>中国画的明暗</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>光源</b></td>
                <td>有明确的光源方向和位置</td>
                <td>无特定光源，非光照逻辑</td>
              </tr>
              <tr>
                <td><b>阴影</b></td>
                <td>严格遵循物理投影规律</td>
                <td>极少描绘投影</td>
              </tr>
              <tr>
                <td><b>明暗目的</b></td>
                <td>塑造三维体积感和空间深度</td>
                <td>表达墨韵层次、区分结构</td>
              </tr>
              <tr>
                <td><b>哲学基础</b></td>
                <td>视觉模拟——再现眼睛所见</td>
                <td>意象表达——传达心灵所感</td>
              </tr>
              <tr>
                <td><b>经典色阶</b></td>
                <td>九级明度阶（白→灰→黑）</td>
                <td>墨分五色（焦、浓、重、淡、清）</td>
              </tr>
              <tr>
                <td><b>空间表现</b></td>
                <td>透视法 + 光影 + 大气透视</td>
                <td>留白、虚实、浓淡远近</td>
              </tr>
            </tbody>
          </table>
        </div>

        <blockquote className="lesson-quote">
          <p>「墨分五色，以淡为宗。」</p>
          <div className="lesson-quote-source">—— 清·笪重光《画筌》</div>
        </blockquote>

        {/* ============================================================
            SECTION 8: 实用建议
            ============================================================ */}
        <h2 className="lesson-section-title">八、实用建议与练习</h2>

        <h3 className="lesson-subsection-title">8.1 设置静物写生的照明</h3>
        <p className="lesson-paragraph">
          控制好光线是画好静物的第一步。以下是设置理想照明环境的建议：
        </p>
        <ol className="lesson-list">
          <li>
            <b>使用单一主光源</b>——一盏夹式台灯或可调角度的射灯就足够了。
            单一光源产生清晰统一的明暗关系，是初学者最好的选择。
            多光源会导致多组投影相互干扰，明暗关系变得复杂难读。
          </li>
          <li>
            <b>侧面45°照明</b>——将光源放在静物的侧上方约45°位置（即前面介绍的伦勃朗光角度）。
            这个角度能产生最丰富的明暗层次——五调子都能清晰地表现出来。
          </li>
          <li>
            <b>遮挡环境光</b>——拉上窗帘，关闭其他灯光，尽量让唯一的主光源主导照明。
            环境光太多会"填平"阴影，降低明暗对比。
          </li>
          <li>
            <b>使用深色背景</b>——深色或中灰色的背景布有助于突出亮面物体的形体，
            同时避免背景反射光干扰暗部的观察。
          </li>
        </ol>

        <h3 className="lesson-subsection-title">8.2 使用明度检视工具</h3>
        <p className="lesson-paragraph">
          <span className="term">明度检视工具<span className="term-en">Value Finder / Value Checker</span></span>
          是一种带有灰度阶梯孔洞的卡片。你通过不同灰度的小孔观察画面或实物的某个区域，
          当小孔的灰度与目标区域的明度匹配时，孔洞的边缘"消失"在背景中——
          这说明你找到了正确的明度值。
        </p>
        <p className="lesson-paragraph">
          如果没有专业工具，你也可以自制：在一张灰色卡纸上打一个小孔，
          将卡纸贴在要判断的区域旁边，比较卡纸的灰度与目标的明度是否一致。
          准备三到五张不同灰度的卡纸即可覆盖大部分需求。
        </p>

        <h3 className="lesson-subsection-title">8.3 推荐练习</h3>

        <h4 className="lesson-h4">练习一：球体素描</h4>
        <p className="lesson-paragraph">
          找一个白色的球体（乒乓球、石膏球、甚至一个鸡蛋），
          放在桌上用一盏台灯照射。仔细观察并用铅笔画出五调子。
          重点注意：明暗交界线的位置和宽度、反光的亮度（不得超过灰面）、
          投影的边缘渐变。先不急着画细节——把大的明暗关系画对。
        </p>

        <h4 className="lesson-h4">练习二：三种光照下的同一物体</h4>
        <p className="lesson-paragraph">
          选择一个简单的物体（如苹果或咖啡杯），分别在以下三种光线下画它：
        </p>
        <ol className="lesson-list">
          <li><b>侧光</b>（台灯从左侧照射）—— 标准的五调子练习</li>
          <li><b>逆光</b>（台灯放在物体背后）—— 注意轮廓光和正面大面积的暗</li>
          <li><b>顶光</b>（台灯从正上方照射）—— 注意不寻常的阴影位置</li>
        </ol>
        <p className="lesson-paragraph">
          比较三张画，观察同一个物体在不同光线下是如何呈现出完全不同的"性格"的。
          这个练习能深刻理解<b>"光线是形体的塑造者"</b>。
        </p>

        <h4 className="lesson-h4">练习三：Notan 速写</h4>
        <p className="lesson-paragraph">
          找一张你喜欢的大师画作（建议从伦勃朗或卡拉瓦乔的作品开始），
          用黑色马克笔在小纸上（5cm × 5cm）快速画出它的<b>二值 Notan</b>——
          只分黑和白两个值。用 2-3 分钟完成。然后再做一个三值版本（加一个灰色马克笔）。
          这个练习训练你快速捕捉画面明度结构的能力，对构图也大有裨益。
        </p>

        <h4 className="lesson-h4">练习四：大师临摹 (光影专项)</h4>
        <p className="lesson-paragraph">
          选择本章提及的任何一幅大师作品，用铅笔或炭笔做一个<b>灰度临摹</b>——
          不考虑色彩，只关注明暗关系。尝试精确复制画面中的明度对比、
          明暗交界线的位置、投影的形状和深浅。
          这种"翻译"练习是最有效的学习方式之一——你在临摹的过程中
          会深刻理解大师是如何组织光影的。
        </p>

        <div className="lesson-info-box">
          <p><b>核心要点回顾：</b></p>
          <p>1. 光沿直线传播，阴影的硬度由光源面积决定。</p>
          <p>2. 明暗五调子：亮面、灰面、明暗交界线、反光、投影。<b>明暗交界线最暗</b>。</p>
          <p>3. 反光再亮不超过灰面——这是铁律。</p>
          <p>4. 暖光产生冷阴影，冷光产生暖阴影——冷暖交替规律。</p>
          <p>5. 明度做功，色彩领赏——先掌握黑白灰，再追求色彩。</p>
          <p>6. 善用眯眼观察法检查大明度关系。</p>
          <p>7. 从单一光源开始练习，避免多光源干扰。</p>
        </div>

        <blockquote className="lesson-quote">
          <p>「学会看光。观察它如何触碰一切。注意阴影。它有自己的美。」</p>
          <div className="lesson-quote-source">—— 曼奈·雷 (Man Ray)</div>
        </blockquote>

      </div>
    </div>
  );
};
