import React from 'react';
import { ArtworkImage } from './ArtworkImage';

export const MaterialTechniqueLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">材料与技法鉴别</h1>
        <div className="lesson-title-en">Materials &amp; Technique Identification — The Connoisseur's Eye</div>

        <p className="lesson-paragraph">
          当我们站在一幅画前，最直觉的反应往往是"好看"或"不好看"。但一位受过训练的观者会追问更深层的问题：
          <b>这幅画是用什么材料画的？画家运用了怎样的技法？这些技法属于哪个时代和流派？</b>
          这些问题构成了<span className="term">鉴赏学<span className="term-en">Connoisseurship</span></span>的核心——
          一种通过观察物质痕迹来理解艺术作品的能力。材料与技法鉴别不是冷冰冰的技术分析，
          而是通往艺术家创作过程最亲密的通道：透过颜料的厚薄、笔触的走向、画布的纹理，
          我们仿佛能看见数百年前那只手在画面上移动的姿态。
        </p>

        <blockquote className="lesson-quote">
          <p>绘画的秘密在于材料之中。了解画家使用什么材料，就是了解他思考的方式。</p>
          <div className="lesson-quote-source">—— 马克斯·德尔纳 (Max Doerner)，《绘画材料及其在艺术中的运用》</div>
        </blockquote>

        {/* ==================== 1. 为什么要懂材料与技法 ==================== */}
        <h2 className="lesson-section-title">一、为什么要懂材料与技法 (Why Materials &amp; Techniques Matter)</h2>

        <p className="lesson-paragraph">
          对许多观众而言，绘画是一种"结果"——他们看到的是完成的图像。但对鉴赏者而言，
          绘画同时也是一种<b>"过程的遗迹"</b>。每一层颜料、每一道笔触、每一处画面的开裂，
          都在讲述着一个关于<b>材料选择、技法决策和时间流逝</b>的故事。
          理解材料与技法，至少有以下四个维度的意义：
        </p>

        <h3 className="lesson-subsection-title">1.1 深化审美体验</h3>
        <p className="lesson-paragraph">
          当你知道伦勃朗在暗部使用极薄的透明<span className="term">罩染<span className="term-en">Glazing</span></span>，
          而在亮部堆砌厚重的<span className="term">堆塑<span className="term-en">Impasto</span></span>时，
          你对光暗对比的感受会从模糊的"好看"升级为精确的理解——你知道那种深邃的暗色之所以如此透明，
          是因为光线穿过了多层稀薄的颜料层；而亮部之所以如此耀眼，是因为厚重的颜料真的在物理意义上
          <b>凸出于画面</b>，捕捉了展厅中的光线。这种理解让审美体验从平面走向立体。
        </p>

        <h3 className="lesson-subsection-title">1.2 断代与归属</h3>
        <p className="lesson-paragraph">
          材料与技法是艺术史断代的重要依据。例如，如果一幅号称15世纪的画作使用了
          <b>钛白</b>（Titanium White），那它一定是伪作——因为钛白颜料直到1921年才商业化生产。
          同样，如果一幅"古典"油画的画布是机器织造的均匀棉布，而非手工亚麻布，
          那么它的年代也值得怀疑。材料分析是<span className="term">真伪鉴别<span className="term-en">Authentication</span></span>的基石。
        </p>

        <h3 className="lesson-subsection-title">1.3 理解创作过程</h3>
        <p className="lesson-paragraph">
          不同的材料塑造了不同的创作节奏。水彩画家必须<b>快速决策</b>，因为水彩干燥后难以修改；
          油画家则可以在画布上反复推敲，甚至在数天后继续修改。丙烯画家享有快干的便利，
          但也失去了油画缓慢混合的优雅。当你理解这些限制和可能性时，
          你就能更好地欣赏画家在特定材料约束下所展现的<b>智慧与创造力</b>。
        </p>

        <h3 className="lesson-subsection-title">1.4 艺术鉴赏的"侦探工作"</h3>
        <p className="lesson-paragraph">
          材料与技法鉴别本质上是一种<b>视觉侦探术</b>。你在画面上寻找线索——画布的纹理是否透过颜料层显现？
          笔触是流畅连贯还是斑驳干涩？颜料表面是光滑如镜还是粗糙如石？
          这些物质层面的观察，加上历史知识和比较经验，能帮助你解读一幅作品的"物质传记"。
          正如侦探阅读犯罪现场，鉴赏者阅读画面的物质痕迹。
        </p>

        <div className="lesson-info-box">
          <b>鉴赏学的核心信条：</b>艺术作品不仅是一个图像，更是一个<b>物质对象</b>。
          它由特定的材料在特定的时间以特定的技术制成。忽略物质层面，就等于只读了这本书的一半。
        </div>

        {/* ==================== 2. 基底与载体 ==================== */}
        <h2 className="lesson-section-title">二、基底与载体 (Supports &amp; Grounds)</h2>

        <p className="lesson-paragraph">
          在讨论绘画之前，首先要了解画家把颜料画在<b>什么东西上面</b>。这个承载绘画的物质基础叫做
          <span className="term">基底<span className="term-en">Support</span></span>，也称为"载体"。
          基底的选择直接影响绘画的外观、耐久性和技法可能性。
        </p>

        <h3 className="lesson-subsection-title">2.1 画布 (Canvas)</h3>
        <p className="lesson-paragraph">
          画布是16世纪以来西方绑画最主要的基底。它通常由<b>亚麻</b>（Linen）或<b>棉</b>（Cotton）织成，
          绷在木制内框（Stretcher Bar）上。两种纤维各有特点：
        </p>
        <ul className="lesson-list">
          <li>
            <b>亚麻画布</b>（Linen Canvas）：纤维细长而坚韧，织纹不规则，呈现自然的肌理变化。
            亚麻布强度高、吸油性好、不易变形，是专业画家的首选。
            在许多古典油画中，你可以在颜料薄涂的区域看到亚麻布<b>不规则的交叉纹理</b>。
          </li>
          <li>
            <b>棉布画布</b>（Cotton Canvas）：纤维较短，织纹均匀规则。棉布价格低廉，
            但强度和耐久性不如亚麻。现代学生级画布多为棉布。辨识特征是纹理过于均匀、规则。
          </li>
        </ul>

        <div className="lesson-tip-box">
          <span className="tip-label">观察技巧</span>
          在博物馆中观察油画时，从侧面斜视画面——你常常能看到画布的织纹透过颜料层显现出来，
          尤其是在颜料较薄的区域。亚麻布的不规则纹路和棉布的均匀网格有明显区别，
          这有助于判断画作的年代和质量等级。
        </div>

        <h3 className="lesson-subsection-title">2.2 木板 (Wood Panel)</h3>
        <p className="lesson-paragraph">
          在画布普及之前，<span className="term">木板<span className="term-en">Panel</span></span>是西方绑画最主要的基底，
          从中世纪到文艺复兴早期的几乎所有重要作品都画在木板上。常用的木材包括橡木（北欧）、
          杨木（意大利）和椴木。木板提供了极为平滑坚硬的表面，特别适合精细的蛋彩画和早期油画。
          凡·艾克的《阿尔诺芬尼夫妇像》、波提切利的《维纳斯的诞生》都画在木板上。
        </p>
        <p className="lesson-paragraph">
          木板至今仍在东正教<span className="term">圣像画<span className="term-en">Icon Painting</span></span>中使用。
          鉴别木板画的线索包括：画面极为平滑（没有画布纹理）、背面可见木纹、
          老旧的木板画常出现沿木纹方向的<b>翘曲和开裂</b>。
        </p>

        <h3 className="lesson-subsection-title">2.3 纸 (Paper)</h3>
        <p className="lesson-paragraph">
          纸张是水彩、素描、粉彩和版画的主要载体，但不同文化中的纸张差异巨大：
        </p>
        <ul className="lesson-list">
          <li>
            <b>西方水彩纸</b>：以棉浆或木浆制成，分为冷压（Cold Pressed，有纹理）、
            热压（Hot Pressed，光滑）和粗纹（Rough）三种。克重通常在185g/m²到640g/m²之间。
            厚重的水彩纸可以承受大量水分而不变形。
          </li>
          <li>
            <b>中国宣纸</b>（Xuan Paper）：以青檀树皮和稻草为原料，手工制成。
            分为<b>生宣</b>（吸水性极强，适合写意画）和<b>熟宣</b>（经矾处理，不渗透，适合工笔画）。
            宣纸的柔软和吸水特性决定了中国画独特的"一笔成形"美学——落笔即不可更改。
          </li>
          <li>
            <b>日本和纸</b>（Washi）：以楮树（Kozo）、三椏（Mitsumata）等植物纤维手工制成，
            质地柔韧，纤维长而细密。和纸被广泛用于日本画（Nihonga）和木版画（Ukiyo-e）。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">2.4 绢 (Silk)</h3>
        <p className="lesson-paragraph">
          <span className="term">绢本<span className="term-en">Silk Painting</span></span>是中国传统绑画的重要载体，
          尤其在唐宋时期的宫廷绑画中占据主导地位。绢面光滑细密，适合精细的工笔表现，
          但随时间流逝容易氧化变黄变脆。鉴别绢本绘画的线索：画面有一种均匀的光泽和细密的丝织纹理，
          颜色因绢的老化而呈现温暖的米黄色调。日本画中也常使用绢。
        </p>

        <h3 className="lesson-subsection-title">2.5 墙壁——壁画 (Wall — Fresco)</h3>
        <p className="lesson-paragraph">
          <span className="term">壁画<span className="term-en">Fresco</span></span>是将颜料直接涂在墙壁灰泥上的绘画形式，
          其历史可以追溯到古希腊和古罗马。壁画有两种主要技法：
        </p>
        <ul className="lesson-list">
          <li>
            <b>湿壁画</b>（<span className="term">Buon Fresco<span className="term-en">True Fresco</span></span>）：
            在湿润的新鲜石灰灰泥上作画。颜料与灰泥中的碳酸钙发生化学反应，
            使色彩成为墙壁结构的一部分。这种方法极为耐久，但画家必须在灰泥干燥前完成作画——
            每次只能画一小块区域（称为"乔纳塔"<em>Giornata</em>，即一天的工作量）。
            米开朗基罗的西斯廷天顶画就是湿壁画的巅峰之作。
          </li>
          <li>
            <b>干壁画</b>（<span className="term">Secco<span className="term-en">Dry Fresco</span></span>）：
            在已干燥的灰泥上用胶质或蛋彩颜料作画。这种方法更灵活但不够耐久，
            颜料容易从墙面剥落。达·芬奇的《最后的晚餐》使用了一种实验性的干壁画技法，
            这也是它严重退化的原因之一。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">2.6 其他特殊基底</h3>
        <p className="lesson-paragraph">
          除了上述主要基底，历史上还有许多不寻常的绘画载体：<b>铜板</b>在17世纪荷兰小幅精细画中常见，
          提供极为光滑的表面；<b>象牙</b>是18—19世纪微型肖像画的载体；<b>羊皮纸</b>（Parchment/Vellum）
          用于中世纪抄本彩饰；现代艺术家甚至使用<b>铝板、玻璃、塑料</b>等工业材料。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>基底类型</th>
                <th>主要材质</th>
                <th>表面特征</th>
                <th>常见媒介</th>
                <th>典型使用时期/文化</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>画布 Canvas</td>
                <td>亚麻 / 棉</td>
                <td>织纹纹理，有弹性</td>
                <td>油画、丙烯</td>
                <td>16世纪至今（西方）</td>
              </tr>
              <tr>
                <td>木板 Panel</td>
                <td>橡木 / 杨木 / 椴木</td>
                <td>光滑坚硬，无织纹</td>
                <td>蛋彩、油画</td>
                <td>中世纪—文艺复兴</td>
              </tr>
              <tr>
                <td>纸 Paper</td>
                <td>棉浆 / 木浆 / 青檀皮</td>
                <td>多种纹理可选</td>
                <td>水彩、素描、版画、水墨</td>
                <td>各时期均有</td>
              </tr>
              <tr>
                <td>宣纸 Xuan Paper</td>
                <td>青檀皮 + 稻草</td>
                <td>极薄，高吸水性</td>
                <td>水墨、国画</td>
                <td>中国传统</td>
              </tr>
              <tr>
                <td>绢 Silk</td>
                <td>蚕丝</td>
                <td>光滑细密，有光泽</td>
                <td>工笔画、日本画</td>
                <td>中国唐宋、日本</td>
              </tr>
              <tr>
                <td>墙壁 Wall</td>
                <td>石灰灰泥</td>
                <td>粗糙，吸水</td>
                <td>壁画（Fresco）</td>
                <td>古代—文艺复兴</td>
              </tr>
              <tr>
                <td>铜板 Copper</td>
                <td>铜</td>
                <td>极光滑，无纹理</td>
                <td>油画（小幅）</td>
                <td>17世纪荷兰</td>
              </tr>
              <tr>
                <td>象牙 Ivory</td>
                <td>象牙薄片</td>
                <td>半透明，温润</td>
                <td>微型肖像画</td>
                <td>18—19世纪欧洲</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 3. 绘画媒介识别 ==================== */}
        <h2 className="lesson-section-title">三、绘画媒介识别 (Identifying Painting Media)</h2>

        <p className="lesson-paragraph">
          站在一幅画前，如何判断它使用了什么<span className="term">媒介<span className="term-en">Medium</span></span>？
          这是鉴赏者最基本的技能之一。不同的绘画媒介在外观、表面质感和肌理上有明显的区别，
          经过训练的眼睛可以在几秒钟内做出初步判断。下面逐一介绍各主要媒介的视觉辨识特征。
        </p>

        <h3 className="lesson-subsection-title">3.1 油画 (Oil Painting)</h3>
        <p className="lesson-paragraph">
          <span className="term">油画<span className="term-en">Oil Painting</span></span>是西方绑画五百年来的核心媒介。
          辨识要点：颜料可厚可薄，表面通常有一层<b>光泽或半光泽</b>（来自干燥的油和罩光漆）；
          色彩深沉饱和，暗部尤其有<b>透明的深度感</b>；厚涂区域可见立体的笔触和颜料堆积（Impasto）；
          画面整体有一种"油润"的质感。老旧的油画表面常有细密的
          <span className="term">龟裂纹<span className="term-en">Craquelure</span></span>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fb%2Fb4%2FRembrandt_-_The_Jewish_Bride_%2528detail%2529.jpg"
            alt="犹太新娘（局部）"
          />
          <div className="artwork-caption">
            <div className="artwork-title">犹太新娘（局部） (The Jewish Bride, detail)</div>
            <div className="artwork-meta">伦勃朗 · 约1665—1669 · 布面油画 · 阿姆斯特丹国立博物馆</div>
            <div className="artwork-description">
              伦勃朗晚期杰作中油画媒介的极致表现：衣袖的金色区域使用了极厚的堆塑技法（Impasto），
              颜料几乎被用画刀"雕刻"到画布上，在侧光下可以清晰看到颜料的三维起伏。
              而暗部则使用透明的薄涂罩染，形成了从物质层面就截然不同的光暗对比。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.2 水彩 (Watercolor)</h3>
        <p className="lesson-paragraph">
          <span className="term">水彩<span className="term-en">Watercolor</span></span>最显著的特征是<b>透明</b>——
          纸张的白色透过颜料层显现出来，成为画面最明亮的部分（而不是白色颜料）。
          辨识要点：画面轻盈通透，没有厚重的颜料堆积；色彩之间常有自然的水痕边缘（Hard Edge）
          和柔和的晕染过渡；纸张的纹理可能透过薄涂区域显露；画面完全<b>没有光泽</b>（哑光表面）；
          通常尺幅较小。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F4%2F4e%2FTurner_-_The_Blue_Rigi%252C_Sunrise.jpg"
            alt="蓝色瑞吉山，日出"
          />
          <div className="artwork-caption">
            <div className="artwork-title">蓝色瑞吉山，日出 (The Blue Rigi, Sunrise)</div>
            <div className="artwork-meta">J.M.W. 透纳 · 1842 · 纸本水彩 · 泰特美术馆</div>
            <div className="artwork-description">
              透纳是水彩画的巅峰大师。在这幅作品中，他利用水彩的透明性创造了令人惊叹的大气效果——
              湖面的倒影、天空的渐变、远山的朦胧，都依赖纸张白色透过薄薄颜料层产生的内在光感。
              注意画面中没有任何厚重的颜料堆积，所有的光亮都来自纸张本身。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.3 丙烯 (Acrylic)</h3>
        <p className="lesson-paragraph">
          <span className="term">丙烯<span className="term-en">Acrylic</span></span>是20世纪中叶发明的合成媒介，
          干燥后形成一层<b>塑料质感</b>的薄膜。辨识要点：丙烯可以模仿油画的厚涂效果，
          也可以模仿水彩的稀薄效果，但仔细观察有其独特的特征——表面干燥后有一种略带<b>塑料感的均匀光泽</b>，
          不同于油画那种"油润"的光泽；颜料干燥后略微变暗（比湿涂时暗约5—10%）；
          厚涂区域的笔触边缘往往比油画更"硬"、更锋利，因为丙烯快速定型而不会像油画那样缓慢流平。
        </p>

        <h3 className="lesson-subsection-title">3.4 坦培拉 (Tempera)</h3>
        <p className="lesson-paragraph">
          <span className="term">坦培拉<span className="term-en">Tempera / Egg Tempera</span></span>是文艺复兴前西方的主流媒介，
          以蛋黄为结合剂。辨识要点：表面完全<b>哑光</b>，没有任何光泽；色彩明亮但缺乏油画那种深沉的透明感；
          因为坦培拉干燥极快且不可混合，画家通常用细密的<b>交叉排线</b>（Cross-hatching）来实现色调过渡——
          用放大镜观察，可以看到色彩是由无数细小的笔触"编织"而成，而非平滑混合的；
          画面通常在木板上，有极为精细的金箔装饰。
        </p>

        <h3 className="lesson-subsection-title">3.5 粉彩 (Pastel)</h3>
        <p className="lesson-paragraph">
          <span className="term">粉彩<span className="term-en">Pastel</span></span>是将纯色粉末以极少量结合剂制成的棒状颜料，
          直接在纸上涂画。辨识要点：色彩异常鲜艳（因为几乎是纯色素）；表面有一种<b>粉质的、天鹅绒般的</b>
          柔软质感；颜料颗粒没有被液体结合剂"锁死"，在侧光下可以看到粉末微微突起的表面；
          粉彩作品极为脆弱，通常装在玻璃画框中保护；笔触痕迹与蜡笔类似但更为细腻。
        </p>

        <h3 className="lesson-subsection-title">3.6 水墨 (Ink Wash)</h3>
        <p className="lesson-paragraph">
          <span className="term">水墨<span className="term-en">Ink Wash / Sumi-e</span></span>是中国和日本绘画的核心媒介。
          辨识要点：色彩以<b>黑、灰为主</b>，通过水分控制产生从浓墨到淡墨的丰富层次变化
          （"墨分五色"——焦、浓、重、淡、清）；笔触带有明显的<b>书法性</b>，线条的粗细、
          干湿、快慢变化丰富；画在宣纸或绢上，墨迹渗透纸张后有自然的晕散效果；
          构图常留有大面积<b>留白</b>。
        </p>

        <h3 className="lesson-subsection-title">3.7 壁画 (Fresco)</h3>
        <p className="lesson-paragraph">
          壁画的辨识相对简单——它画在<b>墙壁</b>上。但壁画也有其独特的视觉特征：
          表面完全<b>哑光</b>（颜料融入灰泥，没有任何光泽）；色彩较素描或油画更"淡雅"，
          因为灰泥稀释了颜色的浓度；经过数百年后常有局部<b>脱落和褪色</b>；
          在近距离观察时，有时可以看到不同工作日之间的<b>乔纳塔接缝</b>（Giornata lines）。
        </p>

        <h3 className="lesson-subsection-title">3.8 版画 (Printmaking)</h3>
        <p className="lesson-paragraph">
          <span className="term">版画<span className="term-en">Print</span></span>不是直接绑画，
          而是通过印版转印到纸上的间接绘画形式。辨识不同版画类型需要观察印痕特征：
        </p>
        <ul className="lesson-list">
          <li>
            <b>木版画</b>（<span className="term">Woodcut<span className="term-en">凸版</span></span>）：
            线条边缘略有毛刺感，大面积黑色区域可能不均匀；可看到木纹痕迹。
          </li>
          <li>
            <b>铜版画</b>（<span className="term">Engraving / Etching<span className="term-en">凹版</span></span>）：
            线条精细锐利，纸面上可能有压痕（Plate Mark）；蚀刻版画的线条比雕刻版画更自由流畅。
          </li>
          <li>
            <b>石版画</b>（<span className="term">Lithography<span className="term-en">平版</span></span>）：
            可以产生类似铅笔或水彩的柔和效果，没有凸版或凹版的压痕特征。
          </li>
          <li>
            <b>丝网版画</b>（<span className="term">Screen Print<span className="term-en">孔版</span></span>）：
            色彩均匀平坦，边缘锐利，常有鲜艳的工业色彩。安迪·沃霍尔的标志性作品即为丝网版画。
          </li>
        </ul>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>媒介</th>
                <th>外观特征</th>
                <th>表面光泽</th>
                <th>肌理/厚度</th>
                <th>典型基底</th>
                <th>主要时期</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>油画 Oil</td>
                <td>色彩深沉饱和</td>
                <td>光泽 / 半光泽</td>
                <td>可厚可薄，堆塑可能</td>
                <td>画布 / 木板</td>
                <td>15世纪至今</td>
              </tr>
              <tr>
                <td>水彩 Watercolor</td>
                <td>透明轻盈</td>
                <td>完全哑光</td>
                <td>极薄，无堆积</td>
                <td>水彩纸</td>
                <td>18世纪至今</td>
              </tr>
              <tr>
                <td>丙烯 Acrylic</td>
                <td>可厚可薄，略带塑料感</td>
                <td>塑料质光泽</td>
                <td>可厚可薄</td>
                <td>画布 / 纸 / 各类</td>
                <td>1950年代至今</td>
              </tr>
              <tr>
                <td>坦培拉 Tempera</td>
                <td>明亮但平整</td>
                <td>完全哑光</td>
                <td>薄涂，交叉排线</td>
                <td>木板</td>
                <td>中世纪—15世纪</td>
              </tr>
              <tr>
                <td>粉彩 Pastel</td>
                <td>色彩鲜艳柔和</td>
                <td>天鹅绒般粉质</td>
                <td>粉末质，脆弱</td>
                <td>特种纸</td>
                <td>18世纪至今</td>
              </tr>
              <tr>
                <td>水墨 Ink</td>
                <td>黑灰层次丰富</td>
                <td>哑光至微光</td>
                <td>极薄，渗透纸面</td>
                <td>宣纸 / 绢</td>
                <td>中国/日本传统</td>
              </tr>
              <tr>
                <td>壁画 Fresco</td>
                <td>淡雅，融入墙面</td>
                <td>完全哑光</td>
                <td>与灰泥融为一体</td>
                <td>墙壁灰泥</td>
                <td>古代—文艺复兴</td>
              </tr>
              <tr>
                <td>版画 Print</td>
                <td>因类型而异</td>
                <td>纸面自然质感</td>
                <td>薄层墨/颜料</td>
                <td>纸</td>
                <td>各时期</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 4. 笔触与手法识别 ==================== */}
        <h2 className="lesson-section-title">四、笔触与手法识别 (Identifying Brushwork &amp; Techniques)</h2>

        <p className="lesson-paragraph">
          如果说媒介是绘画的"语言"，那么<span className="term">笔触<span className="term-en">Brushwork</span></span>
          就是画家的"笔迹"——它是最能揭示个人风格、时代特征和创作状态的视觉线索。
          同一种媒介（比如油画），不同的笔触手法可以产生截然不同的效果。
        </p>

        <h3 className="lesson-subsection-title">4.1 可见笔触与隐匿笔触</h3>
        <p className="lesson-paragraph">
          绘画史上最根本的笔触分野是：<b>笔触是否可见</b>。在古典学院派传统中（如安格尔、布格罗），
          完美的绘画应该呈现"天衣无缝"的表面——所有笔触都被仔细抹平，画面光滑如镜面，
          仿佛不是人手绘制。这种方法叫<span className="term">隐匿笔触<span className="term-en">Invisible Brushwork / Licked Surface</span></span>。
          而从印象派开始，画家有意让笔触保持可见，将笔触本身作为一种表现手段——
          我们称之为<span className="term">可见笔触<span className="term-en">Visible Brushwork</span></span>。
          梵高的漩涡般的厚重笔触就是最极端的例子。
        </p>

        <h3 className="lesson-subsection-title">4.2 堆塑 vs 罩染 vs 磨擦</h3>

        <h4 className="lesson-h4">堆塑 (Impasto)</h4>
        <p className="lesson-paragraph">
          <span className="term">堆塑<span className="term-en">Impasto</span></span>是将颜料以极厚的方式涂到画面上，
          使其形成立体的三维肌理。在侧光下，堆塑区域会投射出阴影。
          伦勃朗的肖像画亮部、梵高的《星夜》、弗兰克·奥尔巴赫的作品都是堆塑的经典案例。
          辨识特征：颜料明显凸出于画面，有立体感；可以看到笔刷或画刀的痕迹。
        </p>

        <h4 className="lesson-h4">罩染 (Glazing)</h4>
        <p className="lesson-paragraph">
          <span className="term">罩染<span className="term-en">Glazing</span></span>是将极稀薄的透明或半透明颜料
          薄薄地涂在已干燥的底层颜料上，如同给画面"蒙上一层彩色玻璃"。光线穿过上层的透明层，
          被底层反射后返回，产生一种<b>从内部发光</b>的深邃色彩效果。
          文艺复兴和巴洛克大师（凡·艾克、提香、维米尔）大量使用罩染。
          辨识特征：色彩深沉透明，暗部有"底光"感；表面光滑没有明显笔触。
        </p>

        <h4 className="lesson-h4">磨擦 (Scumbling)</h4>
        <p className="lesson-paragraph">
          <span className="term">磨擦<span className="term-en">Scumbling</span></span>与罩染相反——
          将<b>不透明</b>或半透明的浅色颜料以干涩的方式轻轻擦过深色底层，
          使底层颜色透过上层的不完整覆盖而隐约可见。这种方法创造出一种朦胧、柔和、
          "雾里看花"的效果。透纳的大气效果和莫奈晚期的水面反射常使用磨擦技法。
          辨识特征：表面有一种"薄纱覆盖"的效果，浅色颜料不均匀地覆盖在深色底层上。
        </p>

        <h3 className="lesson-subsection-title">4.3 湿入湿 vs 干笔</h3>
        <p className="lesson-paragraph">
          <span className="term">湿入湿<span className="term-en">Wet-in-Wet / Alla Prima</span></span>是在第一层颜料
          尚未干燥时直接在其上添加新的颜料，使两层颜料在画面上直接混合。
          这种方法产生柔和的色彩过渡和模糊的边缘，但也增加了"搅浑"的风险。
          印象派画家大量使用湿入湿技法，以捕捉瞬间的光色效果。
          辨识特征：色彩边界柔和、自然融合，笔触之间没有硬边。
        </p>
        <p className="lesson-paragraph">
          <span className="term">干笔<span className="term-en">Dry Brush</span></span>则是用含颜料很少、
          几乎干燥的笔刷在粗糙表面上快速掠过，只有表面凸起的部分着色，
          留下许多微小的空白。这种方法产生一种粗糙、斑驳、有呼吸感的效果。
          辨识特征：笔触痕迹断断续续，底层颜色透过许多细小的空隙显露。
        </p>

        <h3 className="lesson-subsection-title">4.4 画刀痕迹 (Palette Knife)</h3>
        <p className="lesson-paragraph">
          <span className="term">画刀<span className="term-en">Palette Knife</span></span>可以代替画笔直接在画面上涂抹、
          刮擦或堆积颜料。画刀痕迹与画笔痕迹有明显不同：画刀创造的是<b>平滑的面</b>而非线性的笔触；
          边缘通常更锋利、更几何化；可以产生平坦而均匀的色块，也可以将颜料刮薄以露出底层。
          库尔贝、尼古拉·德·斯塔尔和当代许多表现主义画家偏爱画刀。
        </p>

        <h3 className="lesson-subsection-title">4.5 点彩 (Stippling &amp; Pointillism)</h3>
        <p className="lesson-paragraph">
          <span className="term">点彩<span className="term-en">Pointillism</span></span>是将颜料以细小的圆点形式
          并置在画面上，利用观者眼睛的<b>视觉混合</b>（Optical Mixing）来产生色彩效果。
          这是新印象派画家乔治·修拉（Georges Seurat）在1880年代发展的系统性技法。
          辨识特征：近距离观察时画面由无数细小的色点组成；远距离观看时色点融合为流畅的色彩。
        </p>

        <h3 className="lesson-subsection-title">4.6 中国画笔法</h3>
        <p className="lesson-paragraph">
          中国画笔法有一套完整的术语体系，与西方绘画的笔触概念既有交集又有独特之处：
        </p>
        <ul className="lesson-list">
          <li>
            <b>中锋</b>（Center Tip）：笔尖在笔画中央运行，产生圆润饱满、粗细均匀的线条，
            是中国书画最基本的用笔方式。
          </li>
          <li>
            <b>侧锋</b>（Side Brush）：笔杆倾斜，笔腹侧面接触纸面，产生宽扁、粗细变化丰富的笔痕，
            常用于画石头、树干等需要厚重质感的对象。
          </li>
          <li>
            <b>皴法</b>（<span className="term">Cun Fa<span className="term-en">Texture Strokes</span></span>）：
            专门用于描绘山石纹理的一套程式化笔法。不同的皴法对应不同的地质形态——
            <b>披麻皴</b>（Long Hemp-fiber Strokes）表现土质山丘的柔和纹理；
            <b>斧劈皴</b>（Axe-cut Strokes）表现坚硬岩石的棱角分明；
            <b>雨点皴</b>（Raindrop Strokes）表现密集的碎石肌理。
            辨识皴法类型是鉴赏中国山水画的关键能力。
          </li>
        </ul>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fc%2Fc2%2FGuo_Xi_-_Early_Spring_%2528large%2529.jpg"
            alt="早春图"
          />
          <div className="artwork-caption">
            <div className="artwork-title">早春图 (Early Spring)</div>
            <div className="artwork-meta">郭熙 · 1072 · 绢本水墨 · 台北故宫博物院</div>
            <div className="artwork-description">
              郭熙的代表作展示了"卷云皴"的典型特征——山石轮廓呈现出如卷曲云朵般的圆润形态，
              笔触以弧线运动为主，配合淡墨渲染，营造出春天山峦雾气氤氲的朦胧意境。
              注意山石的纹理如何通过皴法的系统运用来表现不同的岩石质感。
            </div>
          </div>
        </div>

        <div className="lesson-info-box">
          <b>笔触即个性：</b>每位成熟画家都有独特的笔触"签名"。伦勃朗的笔触厚重而富有建筑感，
          莫奈的笔触轻盈而跳跃，梵高的笔触旋转而充满能量，塞尚的笔触方正如砖块。
          经验丰富的鉴赏者仅凭笔触特征就能辨认出画家的身份——这种能力是从无数次近距离观察中积累而来的。
        </div>

        {/* ==================== 5. 技法流派鉴别 ==================== */}
        <h2 className="lesson-section-title">五、技法流派鉴别 (Techniques by Period &amp; School)</h2>

        <p className="lesson-paragraph">
          不同的历史时期和绘画流派发展了各自标志性的技法体系。了解这些技法特征，
          不仅有助于欣赏作品的美学内涵，更是<b>判断作品年代和流派归属</b>的重要依据。
        </p>

        <h3 className="lesson-subsection-title">5.1 文艺复兴 (Renaissance)</h3>
        <p className="lesson-paragraph">
          文艺复兴时期（14—16世纪）发展了一系列革命性的技法：
        </p>
        <ul className="lesson-list">
          <li>
            <b>晕涂法</b>（<span className="term">Sfumato<span className="term-en">烟雾般的柔化</span></span>）：
            达·芬奇的标志性技法，通过反复叠加极薄的半透明颜料层，消除可见的轮廓线和笔触痕迹，
            创造出如烟雾般柔和的过渡。《蒙娜丽莎》的嘴角和眼角区域是Sfumato的教科书范例。
          </li>
          <li>
            <b>明暗对照法</b>（<span className="term">Chiaroscuro<span className="term-en">光暗对比</span></span>）：
            系统地运用强烈的光暗对比来塑造立体感和戏剧性。卡拉瓦乔将这一技法发展到极致，
            创造了一种被称为"暗色主义"（Tenebrism）的极端形式。
          </li>
          <li>
            <b>线性透视法</b>（<span className="term">Linear Perspective<span className="term-en">线性透视</span></span>）：
            布鲁内莱斯基和阿尔贝蒂发展的数学化透视体系，使画面呈现出精确的三维空间深度。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">5.2 巴洛克 (Baroque)</h3>
        <p className="lesson-paragraph">
          巴洛克时期（17世纪）在文艺复兴技法基础上进一步强化了戏剧性和动态感：
        </p>
        <ul className="lesson-list">
          <li>
            <b>暗色主义</b>（<span className="term">Tenebrism<span className="term-en">极端明暗法</span></span>）：
            将画面大部分区域沉入深沉的黑暗中，只让少量强光照亮关键部分。
            卡拉瓦乔、拉图尔、伦勃朗是代表。辨识特征：画面整体很暗，强光如舞台聚光灯般集中。
          </li>
          <li>
            <b>动态构图</b>：大量使用对角线、旋转运动和戏剧性的肢体语言，
            创造出充满能量和运动感的画面。鲁本斯的作品是动态巴洛克构图的典范。
          </li>
          <li>
            <b>厚涂与薄涂并用</b>：伦勃朗发展了亮部堆塑、暗部薄涂的二元技法体系，
            在物质层面上也创造了光暗对比——亮处厚重粗糙，暗处光滑透明。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">5.3 印象派 (Impressionism)</h3>
        <p className="lesson-paragraph">
          印象派（1860—1890年代）在技法上实现了一场真正的革命：
        </p>
        <ul className="lesson-list">
          <li>
            <b>色彩并置</b>（<span className="term">Broken Color<span className="term-en">碎色法</span></span>）：
            不在调色板上预先混色，而是将纯色的小笔触并置在画布上，
            让观者的眼睛在远距离自行"混合"色彩。这种方法保持了色彩的鲜活和振动感。
          </li>
          <li>
            <b>可见笔触</b>：有意保留粗犷、快速的笔触痕迹，笔触本身成为画面表达的一部分。
          </li>
          <li>
            <b>外光写生</b>（<span className="term">Plein Air<span className="term-en">户外写生</span></span>）：
            在自然光线下直接写生，捕捉瞬间的光色变化。管装颜料的发明使户外写生成为可能。
          </li>
          <li>
            <b>放弃黑色</b>：印象派画家观察到自然中几乎不存在纯黑色，
            阴影是由互补色混合产生的深色调。因此他们大多放弃了黑色颜料。
          </li>
        </ul>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Faa%2FClaude_Monet_-_Water_Lilies_-_1906%252C_Ryerson.jpg"
            alt="睡莲"
          />
          <div className="artwork-caption">
            <div className="artwork-title">睡莲 (Water Lilies)</div>
            <div className="artwork-meta">克劳德·莫奈 · 1906 · 布面油画 · 芝加哥艺术博物院</div>
            <div className="artwork-description">
              莫奈的睡莲系列完美展示了印象派技法的核心特征：色彩并置的碎色笔触、
              可见的快速笔触痕迹、光与色的动态捕捉。注意水面上的反射不是平滑的混合，
              而是由无数小笔触并置而成，在远处融合为闪烁的光影效果。
              画面中阴影区域使用了紫色和蓝色，而非传统的黑色。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">5.4 中国文人画 (Chinese Literati Painting)</h3>
        <p className="lesson-paragraph">
          中国<span className="term">文人画<span className="term-en">Literati Painting</span></span>
          （又称士人画）发展了一套与西方截然不同的技法美学：
        </p>
        <ul className="lesson-list">
          <li>
            <b>干笔为上</b>：文人画家偏爱干涩的笔触，认为干笔更能体现"骨力"和"苍劲"，
            而过于湿润的笔触则被视为"甜俗"。元代黄公望、倪瓒的作品是干笔美学的典范。
          </li>
          <li>
            <b>少设色或不设色</b>：文人画家推崇"水墨为上"的理念，认为墨色本身已包含万千变化，
            过多的颜色反而降低了画面的"格调"。即使设色，也以淡雅的浅绛（赭石加花青）为主。
          </li>
          <li>
            <b>书法性用笔</b>：文人画强调"书画同源"，绘画的笔法应具有书法的节奏、力度和变化。
            一幅好的文人画，其笔迹本身就像一幅精彩的书法。
          </li>
          <li>
            <b>题跋与印章</b>：文人画通常包含诗文题跋和印章，这些文字元素不仅是画面的构成部分，
            也提供了鉴别作品的重要线索。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">5.5 如何通过技法判断年代</h3>
        <p className="lesson-paragraph">
          综合运用以上知识，你可以根据技法特征对一幅画的年代做出初步推断。
          以下是一些关键的"技法年代标记"：
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>时期/流派</th>
                <th>标志性技法</th>
                <th>如何识别</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>中世纪（5—14世纪）</td>
                <td>蛋彩 + 金箔，程式化形象</td>
                <td>哑光表面、金色背景、缺乏透视和阴影</td>
              </tr>
              <tr>
                <td>文艺复兴（14—16世纪）</td>
                <td>Sfumato、Chiaroscuro、线性透视</td>
                <td>精确的解剖和透视、柔和的光暗过渡、隐匿笔触</td>
              </tr>
              <tr>
                <td>巴洛克（17世纪）</td>
                <td>Tenebrism、动态构图、厚薄对比</td>
                <td>强烈的光暗对比、戏剧性构图、对角线主导</td>
              </tr>
              <tr>
                <td>洛可可（18世纪）</td>
                <td>轻快笔触、粉色调、装饰性</td>
                <td>甜美的色彩、优雅的姿态、薄涂轻盈的质感</td>
              </tr>
              <tr>
                <td>印象派（1860—1890s）</td>
                <td>碎色法、外光写生、可见笔触</td>
                <td>色彩并置的小笔触、光影变幻、无黑色阴影</td>
              </tr>
              <tr>
                <td>后印象派（1880—1900s）</td>
                <td>色彩主观化、结构性笔触</td>
                <td>塞尚的"砖块"笔触、梵高的漩涡笔触、高更的平面色块</td>
              </tr>
              <tr>
                <td>表现主义（20世纪初）</td>
                <td>变形、强烈色彩、粗犷笔触</td>
                <td>情感化的变形、非自然色彩、厚涂和刮痕</td>
              </tr>
              <tr>
                <td>宋代院体画</td>
                <td>工笔、渲染、写实</td>
                <td>精细的线条、层层渲染的色彩、高度写实的自然描绘</td>
              </tr>
              <tr>
                <td>元代文人画</td>
                <td>干笔、疏淡、书法用笔</td>
                <td>干涩的笔触、大量留白、水墨为主、诗书画印一体</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 6. 保护与修复 ==================== */}
        <h2 className="lesson-section-title">六、保护与修复 (Conservation &amp; Restoration)</h2>

        <p className="lesson-paragraph">
          绘画是脆弱的物质对象。无论画家使用了多么优质的材料，时间、环境和人为因素都会对作品造成不可避免的损害。
          <span className="term">文物保护<span className="term-en">Conservation</span></span>是一门融合了艺术史、
          化学、物理和手工技艺的交叉学科，致力于延缓作品的劣化过程并在必要时进行修复。
        </p>

        <h3 className="lesson-subsection-title">6.1 绘画为什么会劣化</h3>
        <p className="lesson-paragraph">
          影响绘画耐久性的主要因素包括：
        </p>
        <ul className="lesson-list">
          <li>
            <b>光线</b>：紫外线是颜料褪色的主要原因。水彩和粉彩对光线最为敏感，
            油画的耐光性较好但仍会缓慢褪色。博物馆因此严格控制展厅的照明强度（通常不超过150勒克斯）。
          </li>
          <li>
            <b>湿度</b>：湿度变化导致基底材料（画布、木板、纸张）的反复膨胀和收缩，
            进而导致颜料层开裂和剥落。木板画对湿度变化尤其敏感。
          </li>
          <li>
            <b>污染</b>：空气中的硫化物和灰尘会在画面上形成暗色沉积，
            改变作品原有的色彩关系。工业时代的城市空气对绘画伤害尤其严重。
          </li>
          <li>
            <b>罩光漆老化</b>：油画表面的保护性<span className="term">罩光漆<span className="term-en">Varnish</span></span>
            随时间推移会氧化变黄，使画面整体偏向暖黄色调，严重时形成一层浓重的"黄雾"。
            这也是为什么许多旧油画看起来比它们原来更暗更黄的原因。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">6.2 龟裂纹的秘密 (Craquelure)</h3>
        <p className="lesson-paragraph">
          <span className="term">龟裂纹<span className="term-en">Craquelure</span></span>是老旧绘画表面自然形成的
          细密裂缝网络。这些裂纹不仅是岁月的标记，更是鉴别真伪的重要依据，
          因为龟裂纹的形态与绘画的年代、材料和制作方法密切相关：
        </p>
        <ul className="lesson-list">
          <li>
            <b>意大利文艺复兴画</b>（杨木板）：龟裂纹通常呈不规则的网状，裂纹较细密。
          </li>
          <li>
            <b>荷兰17世纪画</b>（橡木板或画布）：龟裂纹倾向于沿水平和垂直方向排列，
            与木纹或画布纹理平行。
          </li>
          <li>
            <b>布面油画</b>：龟裂纹往往与画布的编织方向相关，呈较大的方格状。
          </li>
          <li>
            <b>人为伪造的龟裂</b>：伪造者有时用加热、涂碱或弯曲画布来制造假龟裂纹，
            但人为龟裂通常过于均匀、缺乏自然的随机性，且裂纹不会像真正的老化龟裂那样深入底层。
          </li>
        </ul>

        <div className="lesson-warning-box">
          <b>注意：</b>龟裂纹是自然老化的结果，不应被视为"缺陷"。相反，自然的龟裂纹是绘画年代的
          重要佐证。过于"完美"、没有任何龟裂的号称古画，反而更值得怀疑。
        </div>

        <h3 className="lesson-subsection-title">6.3 科技检测：看到画面之下</h3>
        <p className="lesson-paragraph">
          现代科技为绘画鉴别提供了强大的工具，让我们能够"看到"肉眼不可见的信息：
        </p>
        <ul className="lesson-list">
          <li>
            <b>X射线照相</b>（X-Radiography）：X射线可以穿透颜料层，揭示画面底层的图像。
            含铅白等重金属的颜料会在X射线片上呈现为亮色。
            X射线常能发现画家的底层构图、修改痕迹，甚至发现被覆盖的另一幅画。
          </li>
          <li>
            <b>红外反射成像</b>（Infrared Reflectography）：红外线可以穿透大部分颜料层，
            揭示画家在白色底料上用碳素材料（如木炭或铅笔）绑制的
            <span className="term">底稿<span className="term-en">Underdrawing</span></span>。
            这对研究画家的创作过程极为重要。
          </li>
          <li>
            <b>紫外荧光</b>（UV Fluorescence）：紫外线照射下，不同年代的罩光漆和颜料
            会发出不同颜色的荧光，帮助识别后期修复和添加的部分。
          </li>
          <li>
            <b>颜料分析</b>（Pigment Analysis）：通过取微小样本进行化学分析，
            精确确定所使用的颜料成分。某些颜料有明确的发明年代，
            因此如果在号称文艺复兴时期的画中发现了19世纪才发明的颜料，
            就可以确定其为伪作或存在后期修补。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">6.4 后悔笔迹 (Pentimenti)</h3>
        <p className="lesson-paragraph">
          <span className="term">后悔笔迹<span className="term-en">Pentimenti</span></span>（单数形式：Pentimento，
          意大利语意为"后悔"）是指画家在创作过程中修改构图后，
          被覆盖的原始图像随时间推移逐渐透过上层颜料显现出来的现象。
          这是因为油画颜料随着老化会变得越来越透明。
        </p>
        <p className="lesson-paragraph">
          后悔笔迹是鉴赏中极有价值的线索——它证明了画面是经过深思熟虑的创作过程，
          而不是机械复制的产物。例如，在委拉斯开兹的某些肖像画中，
          可以隐约看到人物手臂原来的位置与最终的位置不同；
          在伦勃朗的一些作品中，X射线揭示了他曾大幅修改人物的姿态和构图。
          <b>后悔笔迹的存在强烈暗示作品是原作而非复制品</b>，因为复制者通常只复制最终的画面，
          不会保留原作者的修改过程。
        </p>

        <h3 className="lesson-subsection-title">6.5 著名修复争议：西斯廷天顶画清洗</h3>
        <p className="lesson-paragraph">
          1980年至1994年间对米开朗基罗<b>西斯廷天顶画</b>（Sistine Chapel Ceiling）进行的清洗修复，
          是艺术保护史上最具争议的事件之一。修复团队去除了天顶画表面积累了数百年的灰尘、蜡烛烟灰和
          老化的动物胶，揭示出令人震惊的明亮色彩——此前学界普遍认为米开朗基罗是一位偏爱暗沉色调的画家。
        </p>
        <p className="lesson-paragraph">
          清洗后的天顶画以其<b>鲜艳的粉色、绿色、紫色和橙色</b>震惊了世界。
          支持者认为这还原了米开朗基罗的本来面貌；批评者（包括某些著名艺术史家）
          则担忧清洗过度移除了米开朗基罗最后添加的微妙暗色罩染层（<em>a secco</em>修饰），
          导致画面过于鲜艳而失去了原有的深度。这场争论至今没有定论，
          但它深刻地提醒我们：<b>修复本身就是一种阐释行为</b>，永远无法完全"还原"原作。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fac%2FCreaci%25C3%25B3n_de_Ad%25C3%25A1m.jpg"
            alt="创造亚当"
          />
          <div className="artwork-caption">
            <div className="artwork-title">创造亚当 (The Creation of Adam)</div>
            <div className="artwork-meta">米开朗基罗 · 约1512 · 壁画 (Buon Fresco) · 梵蒂冈西斯廷礼拜堂</div>
            <div className="artwork-description">
              西斯廷天顶画最著名的一幕。经过1980—1994年的清洗修复后，
              画面呈现出比此前认知中更为鲜艳的色彩。注意壁画独特的哑光表面——
              颜料完全融入了灰泥之中，没有任何油画般的光泽。仔细观察可以发现
              不同工作日之间的"乔纳塔"接缝线。
            </div>
          </div>
        </div>

        {/* ==================== 7. 真伪鉴别入门 ==================== */}
        <h2 className="lesson-section-title">七、真伪鉴别入门 (Introduction to Authentication)</h2>

        <p className="lesson-paragraph">
          鉴定一幅画的真伪是鉴赏学中最高层次的挑战，也是最充满悬念的领域。
          它需要综合运用<b>历史研究、风格分析、科学检测和直觉判断</b>四个维度的能力。
          以下是真伪鉴别的主要方法论框架。
        </p>

        <h3 className="lesson-subsection-title">7.1 来源追溯 (Provenance)</h3>
        <p className="lesson-paragraph">
          <span className="term">来源<span className="term-en">Provenance</span></span>是指一幅作品从创作到现在的
          完整收藏传承链。一件来源清晰的作品——能够追溯到画家本人或其直接购买者——
          真伪的可信度远高于来源不明的作品。来源研究包括查阅拍卖记录、展览目录、
          收藏家通信、遗产清单等文献资料。然而，来源文件本身也可能被伪造。
        </p>

        <h3 className="lesson-subsection-title">7.2 风格分析：莫雷利方法</h3>
        <p className="lesson-paragraph">
          19世纪意大利鉴赏家<b>乔瓦尼·莫雷利</b>（Giovanni Morelli）提出了一种革命性的鉴定方法：
          不要关注画作中最显眼的部分（如面部表情、构图布局），因为这些是伪造者最容易模仿的；
          相反，应该关注画家在<b>无意识中处理的细节</b>——耳朵的形状、手指的画法、
          衣褶的处理方式、指甲的轮廓等。
        </p>
        <p className="lesson-paragraph">
          莫雷利认为，每位画家在处理这些"不重要的"细节时会形成固定的习惯，
          就像一个人的笔迹中有无法掩饰的个人特征。伪造者会精心模仿大师的整体风格，
          但在这些微小细节上往往暴露出自己的"手迹"。这种方法后来被称为
          <span className="term">莫雷利方法<span className="term-en">Morellian Method</span></span>，
          至今仍是风格鉴定的重要工具。
        </p>

        <div className="lesson-tip-box">
          <span className="tip-label">鉴定练习</span>
          在博物馆中选择一位画家的多幅作品，近距离观察他们画耳朵、手指和眼睛的方式——
          你会发现每位画家都有自己独特的"公式"。这种观察能力是鉴赏力的核心组成部分，
          但它需要长时间的积累和大量的作品比较。
        </div>

        <h3 className="lesson-subsection-title">7.3 科学鉴定</h3>
        <p className="lesson-paragraph">
          现代科学分析为真伪鉴别提供了客观证据：
        </p>
        <ul className="lesson-list">
          <li>
            <b>颜料年代测定</b>：确定颜料的化学成分是否与声称的年代一致。
            例如，锌白（1834年后）、镉黄（1840年代后）、钴蓝（1802年后）
            等颜料有明确的发明年代。
          </li>
          <li>
            <b>画布/木板分析</b>：测定木材或纤维的年代（通过树木年轮学或碳14测年），
            分析画布的编织方式是否与声称的时代吻合。
          </li>
          <li>
            <b>X射线和红外检测</b>：揭示底层图像、修改痕迹和制作过程的信息。
            原作通常包含丰富的底层构图和修改痕迹，而复制品往往缺少这些底层信息。
          </li>
          <li>
            <b>放射性碳定年</b>（Carbon-14 Dating）：可以确定有机材料（画布、木板、颜料结合剂）
            的大致年代，但精度有限（误差可达数十年）。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">7.4 著名伪造案例：范·梅格伦的假维米尔</h3>
        <p className="lesson-paragraph">
          <b>汉·范·梅格伦</b>（Han van Meegeren, 1889—1947）是艺术史上最著名的伪造者之一。
          作为一位技术精湛但不受评论界待见的荷兰画家，他决心通过伪造维米尔的作品来报复那些
          "看不出真假"的专家。他花费数年时间研究17世纪的绘画材料和技法，
          使用老画布、手工研磨的历史颜料，甚至发明了一种烘烤酚醛树脂来模拟
          油画颜料数百年老化后的硬度。
        </p>
        <p className="lesson-paragraph">
          1937年，范·梅格伦的伪作《以马忤斯的晚餐》（The Supper at Emmaus）
          通过了当时最权威的维米尔专家<b>亚伯拉罕·布雷迪乌斯</b>（Abraham Bredius）的鉴定，
          被誉为"维米尔最伟大的杰作"，以极高价格被博物馆收购。
          此后他又伪造了多幅"维米尔"和"德·霍赫"，在二战期间赚取了巨额财富。
        </p>
        <p className="lesson-paragraph">
          范·梅格伦的暴露颇具戏剧性：二战后，他因将一幅"维米尔"卖给纳粹头目赫尔曼·戈林
          而被以"通敌罪"起诉。为了自证清白，他在法庭上公开声称那些画都是自己画的——
          起初没人相信。他不得不在监狱中当众<b>再画一幅"维米尔"</b>来证明自己的伪造能力。
          最终他被改判为"伪造罪"，成为荷兰民间颇受欢迎的"英雄"——毕竟他"骗"了纳粹。
        </p>

        <blockquote className="lesson-quote">
          <p>昨天这幅画还是维米尔；今天它还是同一幅画，但已不再是杰作了。怎么可能呢？</p>
          <div className="lesson-quote-source">—— 丹尼斯·达顿 (Denis Dutton)，论范·梅格伦案引发的美学悖论</div>
        </blockquote>

        <h3 className="lesson-subsection-title">7.5 鉴别的局限</h3>
        <p className="lesson-paragraph">
          必须诚实地指出，<b>真伪鉴别永远不是绝对确定的</b>。即使综合运用来源研究、风格分析和科学检测，
          某些案例仍然存在争议。原因包括：一位画家可能在不同阶段风格变化极大；
          工作室助手可能参与了大师的部分创作；某些伪造者的技术精湛到现有检测手段无法识破。
          鉴定是一个<b>概率判断</b>，而非二元结论。最负责任的鉴定表述不是"这是真的"或"这是假的"，
          而是"根据现有证据，这幅作品在多大程度上与已确认的某画家真迹一致"。
        </p>

        <div className="lesson-info-box">
          <b>鉴定的伦理维度：</b>一幅画的真伪判断可能涉及数百万美元的价值差异，
          因此鉴定工作承载着巨大的经济和法律责任。独立的学术鉴定、
          博物馆内部研究和商业鉴定之间存在不同的利益关系和动机。
          作为观者，对任何"权威鉴定"都应保持审慎而不轻信的态度。
        </div>

        {/* ==================== 8. 实用观察指南 ==================== */}
        <h2 className="lesson-section-title">八、实用观察指南 (Practical Observation Guide)</h2>

        <p className="lesson-paragraph">
          掌握了以上知识之后，如何将它们转化为实际的观察能力？
          以下是一套系统的实用指南，帮助你在博物馆、画廊或任何观看绘画的场合
          进行有效的材料与技法鉴别练习。
        </p>

        <h3 className="lesson-subsection-title">8.1 博物馆观察清单</h3>
        <p className="lesson-paragraph">
          每次参观博物馆时，选择三到五幅画作进行深度观察。对每幅画，依次检查以下项目：
        </p>
        <ol className="lesson-list">
          <li>
            <b>基底判断</b>：画在什么上面？观察边缘——画布有织纹吗？木板有木纹吗？
            纸张吗？墙壁吗？基底的质感是否透过颜料层显现？
          </li>
          <li>
            <b>媒介识别</b>：表面是光泽、半光泽还是哑光？颜料有堆积的厚度吗？
            能看到画布/纸张透过颜料层吗？颜料看起来像油润的油画、粉质的粉彩，
            还是透明的水彩？
          </li>
          <li>
            <b>笔触分析</b>：笔触可见还是隐匿？是画笔还是画刀留下的痕迹？
            笔触的大小、方向和力度是否有规律？暗部和亮部的笔触处理方式是否不同？
          </li>
          <li>
            <b>技法特征</b>：是否能识别出罩染、堆塑、磨擦、湿入湿等特定技法？
            有没有使用特殊手法如点彩或刮擦？
          </li>
          <li>
            <b>老化痕迹</b>：有龟裂纹吗？纹理的形态如何？
            颜色是否可能因罩光漆老化而变黄？有没有可见的修复痕迹？
          </li>
          <li>
            <b>标签信息</b>：阅读作品旁的标签——它标注了什么媒介（oil on canvas, 
            tempera on panel, ink on silk等）？你的判断与标签是否一致？
          </li>
        </ol>

        <h3 className="lesson-subsection-title">8.2 面对任何一幅画时的关键问题</h3>
        <p className="lesson-paragraph">
          养成在脑中默念以下问题的习惯——久而久之，它们会变成你观看绘画时的自动思维模式：
        </p>
        <ul className="lesson-list">
          <li>这幅画是画在什么材料上的？画布？木板？纸？绢？</li>
          <li>使用的是什么绘画媒介？颜料的质感和光泽暗示了什么？</li>
          <li>笔触是什么样的？它们告诉我什么关于画家的性格和工作方式？</li>
          <li>这种技法属于哪个时期和传统？它与同时代的其他作品有什么异同？</li>
          <li>这幅画经历了怎样的时间磨损？哪些部分可能被修复过？</li>
          <li>如果我是一个不知道画家名字的鉴定者，仅凭画面信息我能得出什么结论？</li>
        </ul>

        <h3 className="lesson-subsection-title">8.3 建立你的"视觉词汇量"</h3>
        <p className="lesson-paragraph">
          材料与技法鉴别是一种<b>经验性的能力</b>——它无法仅通过阅读来掌握，
          必须通过反复的实际观察来训练。就像学习一门外语需要积累词汇量一样，
          鉴赏者需要建立自己的<b>"视觉词汇量"</b>——在记忆中存储尽可能多的真实作品的物质特征。
        </p>
        <p className="lesson-paragraph">
          以下是一些有效的训练方法：
        </p>
        <ul className="lesson-list">
          <li>
            <b>博物馆反复访问</b>：对同一批作品进行多次观察。每次去关注不同的方面——
            第一次看笔触，第二次看色彩，第三次看表面光泽和肌理。
            反复观察同一幅画，你会惊讶地发现每次都能看到新的细节。
          </li>
          <li>
            <b>比较观察</b>：在博物馆中将不同媒介的作品进行对比——
            站在一幅油画前，然后走到水彩画前，再到粉彩画前。
            通过直接比较，媒介之间的差异会变得一目了然。
          </li>
          <li>
            <b>亲手尝试</b>：即使你不是画家，亲手使用一次油画、水彩、粉彩和丙烯颜料，
            也会极大地提升你对这些媒介特征的理解。当你自己体验过水彩如何在纸上晕散、
            油画颜料如何在画布上堆积时，你的观察力会提升一个量级。
          </li>
          <li>
            <b>高清图像研究</b>：利用博物馆网站提供的高清放大图像（如谷歌艺术与文化平台），
            在电脑屏幕上仔细研究画面的细节——放大到笔触级别，观察颜料的肌理和层次。
          </li>
        </ul>

        <div className="lesson-tip-box">
          <span className="tip-label">进阶练习</span>
          在不看标签的情况下，尝试对博物馆中的每幅画做出以下判断：基底材料、绘画媒介、
          大致年代。然后翻看标签验证你的判断。开始时准确率可能很低，
          但经过数十次练习后，你会发现自己的判断力显著提升。这就是鉴赏学的"肌肉记忆"。
        </div>

        <h3 className="lesson-subsection-title">8.4 推荐深入阅读</h3>
        <p className="lesson-paragraph">
          如果你希望在材料与技法鉴别领域继续深入，以下是几部经典参考著作：
        </p>
        <ul className="lesson-list">
          <li>
            <b>马克斯·德尔纳《绘画材料及其在艺术中的运用》</b>（Max Doerner, <em>The Materials of the Artist</em>）——
            自1921年初版以来不断再版的经典教材，系统讲解各种绘画材料的化学性质和使用方法。
          </li>
          <li>
            <b>拉尔夫·迈耶《艺术家手册》</b>（Ralph Mayer, <em>The Artist's Handbook of Materials and Techniques</em>）——
            英语世界最权威的绘画材料百科全书，涵盖从颜料化学到画框制作的方方面面。
          </li>
          <li>
            <b>大卫·博姆福德等《艺术的制作》</b>（David Bomford et al., <em>Art in the Making</em> 系列）——
            伦敦国家美术馆出版的系列专著，结合科学分析深入解读名作的制作过程。
          </li>
          <li>
            <b>于非闇《中国画颜色的研究》</b>——对中国传统绘画颜料体系最系统的研究著作，
            详细考证了各种矿物颜料和植物颜料的来源、制法和使用历史。
          </li>
          <li>
            <b>乔纳森·基茨《伪造者的咒语》</b>（Jonathon Keats, <em>Forged</em>）——
            以生动的叙事手法讲述历史上重大的艺术伪造案例，兼具可读性和学术深度。
          </li>
        </ul>

        <blockquote className="lesson-quote">
          <p>要真正看见一幅画，你必须同时用两只眼睛看它：一只看它说了什么，另一只看它是怎么说的。</p>
          <div className="lesson-quote-source">—— 恩斯特·贡布里希 (Ernst Gombrich)</div>
        </blockquote>

        <div className="lesson-info-box">
          <b>本章总结：</b>材料与技法鉴别是连接<b>物质世界</b>与<b>审美世界</b>的桥梁。
          当你学会阅读一幅画的物质特征——它的基底、媒介、笔触、老化痕迹——你就获得了一种
          更深层的观看方式。你不再仅仅是在欣赏一个图像，而是在与一个跨越时空的物质对象对话。
          每一道龟裂纹是时间的刻痕，每一层罩染是画家深思熟虑的选择，
          每一处后悔笔迹是创作过程的鲜活证据。这种阅读物质的能力，
          正是将普通观众转变为真正鉴赏者的关键一步。
        </div>

      </div>
    </div>
  );
};

export default MaterialTechniqueLesson;
