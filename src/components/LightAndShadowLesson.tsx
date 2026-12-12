import React from 'react';
import { ArtworkImage } from './ArtworkImage';
import { LightStudy, ToneComparison } from '../studies/light/LightStudy';

export const LightAndShadowLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <h1 className="lesson-title">光影与明暗</h1>
      <div className="lesson-title-en">Light & Shadow — The Foundation of Form</div>

      <div className="lesson-content">
        <p className="lesson-paragraph">
          在桌上放一只白球。纸上已经有了一个圆，下一笔画在哪里，才能让人看出球落在桌上？
          先看球和桌布相接的地方。再从这里往外看，一边是沿曲面转过去的暗部，一边是伸向桌面的投影。
          把这两块形状画准，球还没有细画，就有了重量。
        </p>
        <LightStudy />
        <p className="lesson-paragraph">
          写生台模拟一盏远处的圆形光源。俯视小图下方是画者所在的一侧，灯位从正前方向左右各转半周。
          <b>仰角</b>从水平算起，90° 是顶光。<b>张角</b>指从球心看去光源占的角度，增加它，等于换上看起来更大的灯。
          这里简化了布面反光和半影，便于逐项比较。二值、三值是按画面明暗分组，画纸上的取舍还可以不同。
        </p>

        <h2 className="lesson-section-title">一、光的物理基础</h2>

        <h3 className="lesson-subsection-title">1.1 从灯到影，画两条切线</h3>
        <p className="lesson-paragraph">
          在均匀的空气中，可以把光的路径近似画成直线。给球和桌面画一张侧视小稿，在高于球顶的地方点出一盏小灯。
          从灯向球作两条切线，各自延长到桌面。这两个落点圈定了该截面里主光被球遮挡的范围。
          把灯抬高再画，看看影长怎样变化。
        </p>

        <h3 className="lesson-subsection-title">1.2 光源大小和投影边缘</h3>
        <p className="lesson-paragraph">
          换成一扇窗，再从窗的两端各画一遍切线。桌面有的地方看得见整扇窗，有的只能看见一部分，
          还有的完全被球遮住。只能看见一部分光源的区域叫<b>半影</b>。半影越宽，影子的边缘就越柔和。
        </p>
        <div className="lesson-info-box">
          <p>把铅笔靠近窗边的白纸，再慢慢抬离纸面。灯光没有变，笔影却由实转虚。
          判断边缘软硬，要一起看<b>光源的相对大小</b>和<b>物体到承影面的距离</b>。</p>
        </div>

        <h3 className="lesson-subsection-title">1.3 光如何揭示形体</h3>
        <p className="lesson-paragraph">
          同一盏远灯下，两块相同的白卡纸，一块正对灯，一块斜着放。斜放的纸面通常较暗。
          如果把白纸卷成圆筒，纸面朝向一点点改变，明暗也随之渐变。
          画球时，试把铅笔排线想成一排窄窄的纸片，沿球面一点点转开。
        </p>

        <h2 className="lesson-section-title">二、光源类型</h2>

        <h3 className="lesson-subsection-title">2.1 自然光</h3>
        <p className="lesson-paragraph">
          <span className="term">自然光<span className="term-en">Natural Light</span></span>是画家最古老也最丰富的光源。
          它的色温、方向、强度随时间、天气和季节不断变化，为画面赋予独特的氛围。
        </p>

        <h4 className="lesson-h4">正午阳光</h4>
        <p className="lesson-paragraph">
          晴天里，太阳在当地的正午前后升得最高，但未必在头顶。看看墙根的投影，比清晨短了多少？
          画人像时，眉骨和鼻子下方的阴影能帮助你判断光线的高度。
        </p>

        <h4 className="lesson-h4">黄金时刻</h4>
        <p className="lesson-paragraph">
          日出后和日落前，低斜的阳光往往偏暖，长影扫过地面。用两张小纸画同一棵树，
          一张只记树冠的亮面，一张只记树影。天色变化快，先把最容易消失的光影关系定下来。
        </p>

        <h4 className="lesson-h4">阴天漫射光</h4>
        <p className="lesson-paragraph">
          云层把阳光散开，像一盏覆盖天空的大灯。地上的投影常常难以辨清。
          但物体相接的缝隙里，能照进来的天光很少，那里仍可能有一道很深的暗色。
        </p>

        <h4 className="lesson-h4">月光</h4>
        <p className="lesson-paragraph">
          月光是月面反射的阳光。光线昏暗时，颜色较难分辨。
          试用几种接近的灰色画一片夜景，给窗内的灯火留一小点暖色。也可以不用蓝色，单凭明度表现夜色。
        </p>

        <h3 className="lesson-subsection-title">2.2 人工光</h3>
        <p className="lesson-paragraph">
          <span className="term">人工光<span className="term-en">Artificial Light</span></span>包括蜡烛、油灯、白炽灯、
          荧光灯、LED等。与自然光相比，人工光的最大优势是<b>可控性</b>——
          画家可以精确控制光源的位置、方向、强度和色温。
        </p>

        <h4 className="lesson-h4">烛光</h4>
        <p className="lesson-paragraph">
          小小的烛焰可以近似看成点光源。若纸面始终正对它，距离加倍，纸面上来自烛焰的直接照度
          约为原来的四分之一。画烛光下的静物时，先比较两只离灯远近不同的白杯，别把亮面画得一样亮。
        </p>

        <h4 className="lesson-h4">聚光灯与环境光</h4>
        <p className="lesson-paragraph">
          聚光灯（Spotlight）是一种指向性很强的光源，能产生清晰的光锥和强烈的明暗分离。
          环境光（Ambient Light）则指空间中弥漫的、无明确方向的光线，通常由多次反射形成。
          在实际绘画中，我们经常将二者结合——以一个主光源（聚光灯角色）塑造形体，
          同时用环境光填充暗部细节，避免暗面漆黑一片。
        </p>

        <h3 className="lesson-subsection-title">2.3 光源方向</h3>
        <p className="lesson-paragraph">
          先观察阴影落在哪里，再谈情绪。表中列出一些常见联想，同一种光线在不同画里也能传达不同的情绪。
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
                <td>光从侧面照射，便于分辨形体转折</td>
                <td>戏剧性、塑造力强、显质感</td>
                <td>经典肖像、素描习作</td>
              </tr>
              <tr>
                <td><b>伦勃朗光</b></td>
                <td>Rembrandt Light</td>
                <td>侧上方照射，暗侧面颊留下一小块三角形亮斑</td>
                <td>庄重、古典、深沉</td>
                <td>古典油画肖像、高级人像摄影</td>
              </tr>
              <tr>
                <td><b>逆光 / 轮廓光</b></td>
                <td>Back / Rim Light</td>
                <td>光从背后照射，边缘可能出现一圈亮光</td>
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

        <h3 className="lesson-subsection-title">2.4 伦勃朗光与面颊上的三角形</h3>
        <p className="lesson-paragraph">
          画肖像时，让灯从人物侧上方斜照。先在约 45° 的位置试一试，再让人物略微转头。
          当鼻子的投影碰到脸颊的暗部，有时会在背光一侧的眼下围出一小块三角形亮面。
          这种布光常称为<span className="term">伦勃朗光<span className="term-en">Rembrandt Lighting</span></span>。
          三角形的形状会随鼻梁、颧骨和头部朝向而变。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://collectionapi.metmuseum.org/api/collection/v1/iiif/437397/1843832/main-image"
            alt="伦勃朗戴着深色帽子的自画像" loading="lazy"
          />
          <div className="artwork-caption">
            <div className="artwork-title">自画像 (Self-Portrait)</div>
            <div className="artwork-meta">伦勃朗 · 1660 年 · 布面油画 · <a href="https://www.metmuseum.org/art/collection/search/437397" target="_blank" rel="noreferrer">大都会艺术博物馆</a></div>
            <div className="artwork-description">
              沿帽檐、眉骨、鼻梁依次往下看，找出哪一处是形体自身转暗，哪一处是别的形体投下的影子。
              再看暗侧眼下，和刚才摆灯时看到的形状有什么不同？
            </div>
          </div>
        </div>

        <h2 className="lesson-section-title">三、明暗五调子</h2>

        <p className="lesson-paragraph">
          画室中常把白色石膏在单一主光下的明暗归纳为<b>五调子</b>。
          它们帮我们辨认光照中的不同现象。五个名称可以指向连续渐变中的不同区域，
          也可能有几处明度相近，在画纸上合成一块。
        </p>

        <h3 className="lesson-subsection-title">3.1 五调子详解</h3>
        <h4 className="lesson-h4">① 亮面 (Light)</h4>
        <p className="lesson-paragraph">
          朝向光源、受光较多的一片是<b>亮面</b>。在白瓷上，往往还会看到灯或窗映出的一小块强光，
          这叫<b>高光</b>（Specular Highlight）。换到另一个观察位置，高光会在表面移动。
          石膏质地粗糙，即使没有醒目的高光，也能画出宽阔的亮面。
        </p>
        <h4 className="lesson-h4">② 灰面 (Halftone)</h4>
        <p className="lesson-paragraph">
          从最亮处沿球面往外看，有一段仍受直射光、却逐渐转暗的区域，这里称为<b>灰面</b>。
          用笔从暗的一端向亮处渐渐提起，让过渡跟着球面转，亮处留纸白。
        </p>
        <h4 className="lesson-h4">③ 明暗交界 (Terminator)</h4>
        <p className="lesson-paragraph">
          对一个很小的主光源，光线与球面相切处区分了受光面和背光面。把写生台切到“交界”，
          看看这道弧随灯转到什么地方。若光源很大，转折会铺开成一段过渡。
        </p>
        <p className="lesson-paragraph">
          桌面反光照亮了部分背光面，交界附近有时就显出一道较深的<b>暗带</b>（Core Shadow）。
          暗带的宽窄和位置要从明度比较中找。照着几何分界描一条黑线，反倒容易把球画扁。
        </p>
        <h4 className="lesson-h4">④ 反光 (Reflected Light)</h4>
        <p className="lesson-paragraph">
          桌面、墙壁和附近的物体把光反射到球上，使背光面也有了明暗起伏。
          试着换上黑色桌布，留意球体下半部哪一块跟着变暗。再换回白布，反光就容易辨认了。
        </p>
        <div className="lesson-info-box">
          <p>单灯写生时，常把反光收在暗部的大色块里，保持受光和背光两组的区别。
          明亮的反光板靠得很近时，反光也可能亮过部分灰面。先比较实物，再决定纸上要保留多少差异。</p>
        </div>
        <h4 className="lesson-h4">⑤ 投影 (Cast Shadow)</h4>
        <p className="lesson-paragraph">
          沿球面转暗的部分属于球本身，球遮住主光后落在桌布上的暗形叫<b>投影</b>。
          画投影先找它从哪里生根，再看远端的方向、轮廓和虚实。接触处常因周围的光也难以照入而很深。
          将接触处、投影中段和球面暗带并排比较，再落下最重的一笔。
        </p>

        <h3 className="lesson-subsection-title">3.2 球体上的五调子</h3>
        <ToneComparison />
        <p className="lesson-paragraph">
          回到<a href="#light-and-shadow/study">写生台</a>，按“复位”。灯在左前方，仰角 45°。
          从桌面接触处开始，在纸边记下三件事。
        </p>
        <ol className="lesson-list">
          <li>投影向右后方伸展。轻轻圈出它与球相接的形状，比较投影的长度和球的直径。</li>
          <li>球的左上部受光。沿亮面穿过灰面，找到转入暗部的弧势。用“交界”核对，然后关掉辅助线。</li>
          <li>把反光与暗带并排画成两小块灰，再补一块投影的灰。换黑布后，三块中哪块变化最大？</li>
        </ol>

        <h3 className="lesson-subsection-title">3.3 调子之间的过渡</h3>
        <p className="lesson-paragraph">
          球和圆柱的面朝向连续改变，调子往往过渡柔和。立方体在棱边突然转折，相邻两面容易分出清楚的界限。
          但是圆球也会投下边缘很实的影子，两块平面也可能因为受光相近而几乎合成一块。
          看边缘之前，先辨认正在画的是形体的转折，还是遮光留下的投影。
        </p>

        <h2 className="lesson-section-title">四、固有色与环境色</h2>

        <h3 className="lesson-subsection-title">4.1 固有色的概念</h3>
        <p className="lesson-paragraph">
          说一只苹果是红色的，说的是它在比较中性的光下呈现的<span className="term">固有色<span className="term-en">Local Color</span></span>。
          可是把这只苹果画上纸，很少有一块红能从头用到尾。试把亮面、灰面和暗面各调一笔，排在白纸上比较。
        </p>

        <h3 className="lesson-subsection-title">4.2 光色如何改变物体颜色</h3>
        <p className="lesson-paragraph">
          把一块白布放在窗前，再从旁边打上一盏暖灯。光源发出的光和布面能反射的光共同影响我们看到的颜色。
          眼睛逐渐适应后，你仍会觉得布是白的。把窗光下的一截和灯光下的一截沿折痕并起来看，冷暖的差异就明显了。
        </p>

        <h3 className="lesson-subsection-title">4.3 暖光下的影子一定冷吗？</h3>
        <p className="lesson-paragraph">
          晴日傍晚，斜阳照到墙上，阴影里仍有蓝天的光，容易出现<b>暖光冷影</b>。
          回到室内，暖灯照亮一块红桌布，反射到白杯暗部的光也可能偏暖。
          要找影子的颜色，先看主光被挡住以后，还有哪些光能照到那里。
        </p>
        <div className="lesson-tip-box">
          <div className="tip-label">纸上试色</div>
          <p>把一张红纸靠近白杯背光的一侧，再换成绿纸。主灯和杯子都不动。
          每换一次纸，画一小块杯壁上的反光。哪一次颜色变化明显，哪一次主要改变了明度？</p>
        </div>

        <h3 className="lesson-subsection-title">4.4 随形体转折看冷暖</h3>
        <p className="lesson-paragraph">
          白杯转向窗户时，窗光的分量增加。转向桌布时，桌布反来的色彩逐渐显出。
          若杯面上有釉，还能看到一块轮廓清楚的窗影。画这块高光前，先调出它下面的杯身颜色。
        </p>

        <h3 className="lesson-subsection-title">4.5 印象派画家怎样看影色</h3>
        <p className="lesson-paragraph">
          莫奈多次画同一组麦垛，把受光和背光的差别留在一笔笔并置的颜色里。
          对照<a href="https://publications.artic.edu/node/135598" target="_blank" rel="noreferrer">芝加哥艺术博物馆的《麦垛》组画</a>，
          先遮住天空，凭投影和反光猜天气，揭开后再看。试着挑出两幅最接近的构图，分别调一笔影色。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://uploads6.wikiart.org/00261/images/claude-monet/1385065444-grainstack-1891-01.jpg!Large.jpg"
            alt="莫奈《麦垛》系列中的一幅" loading="lazy"
          />
          <div className="artwork-caption">
            <div className="artwork-title">麦垛 (Meules)</div>
            <div className="artwork-meta">克劳德·莫奈 · 1890—1891 年间的组画 · 布面油画</div>
            <div className="artwork-description">沿着草垛的侧面，看一笔冷色怎样靠在暖色旁边。退远些，两色之间的边界还在吗？</div>
          </div>
        </div>

        <h2 className="lesson-section-title">五、黑白灰关系（Value Structure）</h2>

        <h3 className="lesson-subsection-title">5.1 画面里的明度</h3>
        <p className="lesson-paragraph">
          <span className="term">明度<span className="term-en">Value</span></span>指颜色看起来有多亮或多暗。
          把一只黑碗放到灯下，一只白碗放到阴影里。比较黑碗的亮面和白碗的暗面，哪一个更接近中灰？
          <b>受光、背光描述光照，亮、暗则要放在整幅画里比较。</b>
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
          比较二者的大明度关系是否一致。睁开眼睛，再回到颜色和局部。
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
          取白纸和两支深浅不同的铅笔。先看<a href="#light-and-shadow/study">写生台</a>的原调，自行划分三组。完成后再按“三值”对照。
        </p>
        <ol className="lesson-list">
          <li><b>亮（Light）</b>——画面中最亮的区域，通常是天空、光源和受光的亮面。</li>
          <li><b>中（Mid）</b>——把比暗群亮、比亮群沉的部分归成一组。</li>
          <li><b>暗（Dark）</b>——最暗的阴影、投影和深色物体。</li>
        </ol>

        <h4 className="lesson-h4">五值与九级明度阶</h4>
        <p className="lesson-paragraph">
          在三值的基础上，可以细分为<b>五值</b>（加入亮灰和暗灰）或更精细的
          <b>九值明度阶</b>（从纯白到纯黑分为9级）。每多分一级，就要问自己这个变化表现了什么。
          <b>五值</b>是五级深浅，<b>五调子</b>描述受光、转折、反光和投影等现象，两者没有固定的对应顺序。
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
                <td>衔接亮群与暗群</td>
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
                <td>深色布料、物体接触处、深投影</td>
                <td>局部重音</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">5.4 什么时候需要去掉颜色？</h3>
        <p className="lesson-paragraph">
          想知道人物能否从背景里显出来，先把画拍成黑白小图，看轮廓在哪些地方仍然清楚。
          若两种颜色的明度相近，去色后它们很可能合在一起。回看原画，这条边也许靠色相、冷暖或笔触来维持。
          灰度图帮我们看清明暗承担了多少工作，其他造型手段仍要回到原画里判断。
        </p>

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
          <div className="artwork-caption">肖像明暗示意图。先比较鼻梁和眼窝，再看下颌怎样向颈部投影。</div>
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
          投影如何随光源距离而改变。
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
            src="/images/downloads/1280px-The_Calling_of_Saint_Matthew-Caravaggo__1599-1600_.jpg"
            alt="卡拉瓦乔《圣马太蒙召》中的斜光与人物手势" loading="lazy"
          />
          <div className="artwork-caption">
            <div className="artwork-title">圣马太蒙召 (The Calling of Saint Matthew)</div>
            <div className="artwork-meta">卡拉瓦乔 · 1599–1600年 · 布面油画 · 322×340cm · 罗马圣王路易堂</div>
            <div className="artwork-description">
              从画面右上方沿光带的下缘向左看，再沿人物伸出的手指向左看。
              光线和手势把目光送到了同一个地方吗？用纸遮掉上半幅画，看看余下的人物还有怎样的联系。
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
            src="https://collectionapi.metmuseum.org/api/collection/v1/iiif/436839/2186892/main-image"
            alt="乔治·德·拉·图尔《忏悔的抹大拉》中的烛焰和镜像" loading="lazy"
          />
          <div className="artwork-caption">
            <div className="artwork-title">忏悔的抹大拉 (The Penitent Magdalen)</div>
            <div className="artwork-meta">乔治·德·拉·图尔 · 约 1640 年 · 布面油画 · <a href="https://www.metmuseum.org/art/collection/search/436839" target="_blank" rel="noreferrer">大都会艺术博物馆</a></div>
            <div className="artwork-description">
              画里有几支蜡烛？找出镜框，再分辨烛焰和镜中的倒影。沿着人物的侧脸往下看，
              画家只留下多宽的一道亮边，就让人看清了低头沉思的姿态？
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
            src="/images/downloads/1280px-The_Night_Watch_-_HD.jpg"
            alt="伦勃朗《夜巡》中的浅色人物与深色人群" loading="lazy"
          />
          <div className="artwork-caption">
            <div className="artwork-title">夜巡 (The Night Watch)</div>
            <div className="artwork-meta">伦勃朗·凡·莱因 · 1642年 · 布面油画 · 363×437cm · 荷兰国立博物馆</div>
            <div className="artwork-description">
              眯眼看前景的浅色衣服，再找左边女孩身上的亮光。试着遮住女孩，画面的重心变了没有？
              到<a href="#how-to-read/study">第十八章</a>用同一幅画比较原色与明度分组。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">6.6 维米尔——窗光的诗意</h3>
        <p className="lesson-paragraph">
          如果说伦勃朗表现的是光的戏剧性，那么<b>约翰内斯·维米尔</b>
          （Johannes Vermeer，1632–1675）表现的是光的<b>安静与诗意</b>。
          维米尔许多室内画都让<b>窗光</b>从画面左侧照进来。这种侧光穿过室内空间，
          在人物的面庞和衣物上留下细腻的明暗过渡。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/studies/milkmaid.webp"
            alt="维米尔《倒牛奶的女仆》中的窗光" loading="lazy"
          />
          <div className="artwork-caption">
            <div className="artwork-title">倒牛奶的女仆 (The Milkmaid)</div>
            <div className="artwork-meta">约翰内斯·维米尔 · 约 1660 年 · 布面油画 · 45.5 × 41 cm · <a href="https://www.rijksmuseum.nl/en/collection/object/The-Milkmaid--42dd0e658c2979aec8e144d2357c55c0" target="_blank" rel="noreferrer">荷兰国立博物馆</a></div>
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
          <p>找一扇在写生这段时间内没有阳光直射的窗。把杯子靠窗放，再往屋里挪半米，看反光和投影边缘怎样改变。</p>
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
          某些染色力强的颜料难以完全洗净，动笔前就要<b>规划好哪些区域需要保留为白色</b>。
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
          练习<b>间接画法</b>时，可以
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
          山石的向背，可以用皴笔的疏密、积墨的厚薄和纸面的留白来区分。
          读一幅山水，先看墨色怎样交代山脊的起伏、前后的距离，再看看能否从树影、屋檐或水面辨出光的来向。
          有的画刻意经营晨昏，有的画让几座远近不同的山各自显出清楚的结构。
        </p>
        <div className="lesson-tip-box">
          <div className="tip-label">一石两画</div>
          <p>拣一块有棱角的石头。第一张稿用铅笔分出受光、背光和投影。第二张稿省去投影，
          只用短线的方向与疏密表现两块石面怎样相接。比一比，哪里仍有体积感，哪里需要补一层淡墨？</p>
        </div>

        <h2 className="lesson-section-title">八、实用建议与练习</h2>

        <h3 className="lesson-subsection-title">8.1 设置静物写生的照明</h3>
        <p className="lesson-paragraph">
          控制好光线是画好静物的第一步。以下是设置理想照明环境的建议：
        </p>
        <ol className="lesson-list">
          <li>
            <b>使用单一主光源</b>——一盏夹式台灯或可调角度的射灯就足够了。
            一个方向明确的主光便于分辨受光与背光。
            多光源会导致多组投影相互干扰，明暗关系变得复杂难读。
          </li>
          <li>
            <b>侧面45°照明</b>——将光源放在静物的侧上方约45°位置。
            如果投影被物体完全挡住，就把灯往侧面挪一些。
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
          先分出两大组，再找暗带、反光和接触处的深浅。走到两米外看，球还稳稳落在桌上吗？
          拿这张画与<a href="#drawing/study">第八章的石膏球排线示范</a>比较，看看哪一层可以画得更轻。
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
          <p><b>收笔之前，退后几步</b></p>
          <p>从投影能判断主光来向吗？球面的转折有没有被一条硬线截断？</p>
          <p>把画缩小到手掌那么大，反光还在暗部里吗？如果有一块亮得跳出来，回到实物上重新比较。</p>
          <p>最后遮住投影看一眼。再把它露出来，感受这一块暗形在画面里做了什么。</p>
        </div>

      </div>
    </div>
  );
};
