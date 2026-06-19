import React from 'react';
import { ArtworkImage } from './ArtworkImage';

export const OilPaintingLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">油画与丙烯</h1>
        <div className="lesson-title-en">Oil &amp; Acrylic — The King of Western Painting Media</div>

        <p className="lesson-paragraph">
          油画是西方绘画五百年来最核心的媒介。从15世纪尼德兰画家凡·艾克兄弟完善油画技法开始，
          油画以其<b>无与伦比的色彩深度、丰富的肌理表现力和极高的可塑性</b>，逐步取代了蛋彩画
          （<span className="term">坦培拉<span className="term-en">Tempera</span></span>），
          成为文艺复兴、巴洛克、印象派乃至现代艺术的主要载体。而20世纪中叶诞生的
          <span className="term">丙烯<span className="term-en">Acrylic</span></span>颜料，
          则以快干、耐久、用途广泛的特性，成为当代艺术家的另一把利器。本章将深入探讨油画与丙烯的材料体系、
          核心技法和审美特质，帮助你从理解媒介本身开始，走进西方绘画最辉煌的传统。
        </p>

        <blockquote className="lesson-quote">
          <p>绘画是一种诗，只不过是被看见而非被听到的；诗是一种绘画，只不过是被听到而非被看见的。</p>
          <div className="lesson-quote-source">—— 列奥纳多·达·芬奇 (Leonardo da Vinci)</div>
        </blockquote>

        {/* ==================== 1. 油画的历史与地位 ==================== */}
        <h2 className="lesson-section-title">一、油画的历史与地位 (History &amp; Significance of Oil Painting)</h2>

        <h3 className="lesson-subsection-title">1.1 凡·艾克兄弟与油画技法的完善</h3>
        <p className="lesson-paragraph">
          虽然以油脂调和颜料的做法可以追溯至中世纪甚至更早，但真正将油画提升为一种成熟、系统的绘画媒介的，
          是15世纪尼德兰画家<b>扬·凡·艾克</b>（Jan van Eyck，约1390—1441）及其兄<b>休伯特·凡·艾克</b>
          （Hubert van Eyck）。凡·艾克并非"发明"了油画，而是<b>完善了油画的配方与技法</b>——他发现了
          将干性油（尤其是亚麻仁油）与树脂混合后，可以创造出透明度极高的
          <span className="term">罩染层<span className="term-en">Glaze</span></span>，
          使颜色层层叠加后产生前所未有的深度和光泽。
        </p>
        <p className="lesson-paragraph">
          凡·艾克的杰作《根特祭坛画》（Ghent Altarpiece, 1432）和《阿尔诺芬尼夫妇像》
          （Arnolfini Portrait, 1434）展现了油画媒介的惊人潜力：珠宝般闪烁的色彩、
          精细到令人叹为观止的细节、以及在当时任何其他媒介都无法匹敌的<b>光的真实感</b>。
          这些作品的问世，直接促使意大利画家——包括安东内罗·达·梅西纳（Antonello da Messina）——
          将油画技法带到了威尼斯，从此改变了整个文艺复兴的绘画面貌。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F3%2F33%2FVan_Eyck_-_Arnolfini_Portrait.jpg"
            alt="阿尔诺芬尼夫妇像"
          />
          <div className="artwork-caption">
            <div className="artwork-title">阿尔诺芬尼夫妇像 (The Arnolfini Portrait)</div>
            <div className="artwork-meta">扬·凡·艾克 · 1434 · 木板油画 · 伦敦国家美术馆</div>
            <div className="artwork-description">
              这幅画被视为油画媒介的里程碑式作品。注意画面中镜子的反射、织物的质感、黄铜吊灯的金属光泽——
              凡·艾克通过反复叠加透明罩染层，实现了蛋彩画无法企及的材质真实感。
              画中每一个物体都仿佛散发着自身的光芒。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">1.2 为何油画成为西方绘画的主导媒介</h3>
        <p className="lesson-paragraph">
          油画之所以在短短一个世纪内便取代了蛋彩画，并统治西方绘画长达五百年，
          根本原因在于它提供了其他媒介无法比拟的<b>四大核心优势</b>：
        </p>
        <ol className="lesson-list">
          <li>
            <b>缓慢干燥</b>（Slow Drying）：油画颜料以天为单位缓慢氧化干燥（数天甚至数周），
            画家有充裕的时间进行<b>精细过渡和反复修改</b>。相比之下，蛋彩画在数分钟内便会干透，
            限制了色彩混合的可能性。
          </li>
          <li>
            <b>出色的可混合性</b>（Blendability）：油性颜料在画布上可以实现极为平滑的色调过渡，
            使肌肤的渐变、天空的渐变、阴影的柔和边缘等效果成为可能。这种"湿融湿"的能力
            是油画最迷人的品质之一。
          </li>
          <li>
            <b>罩染能力</b>（Glazing Capability）：稀释的油画颜料可以形成透明或半透明的薄层，
            光线穿过上层颜料、被下层反射后返回观者眼中，产生一种<b>从内部发光</b>的效果，
            这是直接混色无法达到的色彩深度。
          </li>
          <li>
            <b>色彩丰富度</b>（Richness）：油性结合剂赋予颜料饱和、深沉、温暖的色调品质，
            尤其在深色调和暖色调中表现优异。干燥后的油画保持着近乎与湿态一致的色彩浓度，
            不像水彩那样干后会显著变淡。
          </li>
        </ol>

        <div className="lesson-info-box">
          <p>
            <b>关键概念：从蛋彩到油画再到丙烯</b>
          </p>
          <p>
            西方绘画媒介的三次重大转变形成了清晰的历史脉络：
            <b>蛋彩画</b>（13—15世纪主流）以蛋黄为结合剂，干得快、色彩清丽但难以混合；
            <b>油画</b>（15世纪至今）以干性油为结合剂，开启了色彩深度和光影表现的新纪元；
            <b>丙烯画</b>（1950年代至今）以合成聚合物乳液为结合剂，快干、耐久、可水洗，
            为当代艺术家提供了灵活的替代方案。
          </p>
        </div>

        <h3 className="lesson-subsection-title">1.3 绘画媒介历史演变时间线</h3>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>时期</th>
                <th>主导媒介</th>
                <th>结合剂</th>
                <th>关键特征</th>
                <th>代表画家</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>古代—13世纪</td>
                <td>湿壁画 / 蜡画</td>
                <td>石灰 / 蜂蜡</td>
                <td>耐久但限于墙面</td>
                <td>庞贝壁画、法尤姆肖像</td>
              </tr>
              <tr>
                <td>13—15世纪</td>
                <td>蛋彩画 (Tempera)</td>
                <td>蛋黄</td>
                <td>快干、色调清丽、不易混色</td>
                <td>乔托、波提切利</td>
              </tr>
              <tr>
                <td>15世纪至今</td>
                <td>油画 (Oil)</td>
                <td>亚麻仁油等干性油</td>
                <td>慢干、可混合、可罩染</td>
                <td>凡·艾克、提香、伦勃朗</td>
              </tr>
              <tr>
                <td>1950年代至今</td>
                <td>丙烯画 (Acrylic)</td>
                <td>丙烯酸聚合物乳液</td>
                <td>快干、耐水、用途广泛</td>
                <td>罗斯科、霍克尼、里希特</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 2. 材料体系 ==================== */}
        <h2 className="lesson-section-title">二、材料体系 (Materials System)</h2>

        <h3 className="lesson-subsection-title">2.1 颜料与结合剂</h3>
        <p className="lesson-paragraph">
          油画颜料由两部分组成：<span className="term">颜料<span className="term-en">Pigment</span></span>
          （粉末状的色料）和<span className="term">结合剂<span className="term-en">Binder</span></span>
          （将颜料粘合在一起的液体介质）。颜料决定颜色，结合剂决定颜料的工作性质和干燥方式。
        </p>
        <p className="lesson-paragraph">
          油画最常用的结合剂是<b>干性油</b>（Drying Oils），它们通过与空气中的氧气反应
          （<span className="term">氧化聚合<span className="term-en">Oxidative Polymerization</span></span>）
          而固化，而非像水彩那样蒸发水分：
        </p>
        <ul className="lesson-list">
          <li>
            <b>亚麻仁油</b>（Linseed Oil）：最常用的油画结合剂。干燥速度适中，成膜坚韧耐久，
            但会略微泛黄，因此在浅色和白色中需谨慎使用。
          </li>
          <li>
            <b>核桃油</b>（Walnut Oil）：泛黄倾向比亚麻仁油小，干燥较慢，
            适合浅色调和需要长时间工作的画家。文艺复兴时期达·芬奇偏爱此油。
          </li>
          <li>
            <b>罂粟油</b>（Poppy Oil）：几乎不泛黄，颜色最清澈，但成膜柔软、干燥最慢，
            且长期耐久性不如亚麻仁油。常用于白色和浅色颜料的研磨。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">2.2 调色媒介与溶剂</h3>
        <p className="lesson-paragraph">
          除了管装颜料本身所含的油脂，画家还会使用各种
          <span className="term">调色媒介<span className="term-en">Medium</span></span>来调整颜料的稠度、
          干燥速度和光泽度：
        </p>
        <ul className="lesson-list">
          <li>
            <b>松节油 / 矿物精</b>（Turpentine / Mineral Spirits）：溶剂，用于稀释颜料、
            清洗画笔。能使颜料变稀变淡，干燥后溶剂完全蒸发，留下"瘦"的颜料层。
            注意：松节油有刺激性气味，需良好通风。
          </li>
          <li>
            <b>亚麻仁油</b>（Linseed Oil，作为媒介使用）：添加更多油使颜料更流动、更透明，
            增加光泽。适用于罩染和后期层次。
          </li>
          <li>
            <b>力金</b>（Liquin）：Winsor &amp; Newton 品牌的醇酸树脂媒介，可将油画干燥时间缩短至一天左右，
            增加透明度和流动性，是当代画家最常用的速干媒介之一。
          </li>
          <li>
            <b>聚合亚麻仁油</b>（Stand Oil）：经加热聚合处理的亚麻仁油，粘稠如蜂蜜，
            干后成膜极为光滑坚韧，不留笔触痕迹，是制作罩染媒介的理想成分。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">2.3 "肥盖瘦"法则</h3>
        <p className="lesson-paragraph">
          <span className="term">肥盖瘦<span className="term-en">Fat over Lean</span></span>是油画中
          最重要的技术法则之一，也是确保作品长期稳定不开裂的关键。其原理是：
        </p>
        <div className="lesson-info-box">
          <p>
            <b>"肥盖瘦"法则</b>：在多层绘画中，<b>每一层的含油量应该等于或高于下面一层</b>。
            底层使用较多溶剂、较少油脂（"瘦"），上层使用较多油脂（"肥"）。
          </p>
          <p>
            原因：含油量少的"瘦"层干燥更快且收缩更大，如果将瘦层画在已干燥的肥层之上，
            瘦层的收缩张力会导致其从下方光滑的肥层表面剥离或开裂。遵循肥盖瘦法则，
            每一层都能牢固附着于前一层，确保几百年后画面依然完好。
          </p>
        </div>
        <p className="lesson-paragraph">
          实际操作中，最简单的做法是：<b>底层薄涂时多加溶剂，逐层减少溶剂并增加油脂或媒介</b>。
          例如底层可以用纯松节油稀释颜料薄擦，中间层用一份油对两份溶剂，
          最终罩染层则可以使用大量油脂或聚合亚麻仁油，形成浓厚光亮的表面。
        </p>

        <h3 className="lesson-subsection-title">2.4 画布：亚麻与棉布</h3>
        <p className="lesson-paragraph">
          油画最经典的支撑体是绷在木框上的
          <span className="term">画布<span className="term-en">Canvas</span></span>。
          画布的材质、纹理和底料处理直接影响绘画的手感与最终效果：
        </p>
        <ul className="lesson-list">
          <li>
            <b>亚麻布</b>（Linen）：公认最优质的油画布。纤维强韧、纹理细密而有变化、
            伸缩极小，能保持画面长期平整。价格较高，是专业画家的首选。
          </li>
          <li>
            <b>棉布</b>（Cotton）：价格亲民，纹理均匀规则，但纤维不如亚麻坚韧，
            更容易受潮伸缩。学生级和日常练习完全适用，但重要作品建议使用亚麻布。
          </li>
          <li>
            <b>底料处理</b>（Priming）：画布在使用前需涂上
            <span className="term">底料<span className="term-en">Gesso</span></span>——
            传统上使用兔皮胶加白垩粉，现代多使用丙烯底料。底料的作用是隔绝油脂对布纤维的侵蚀，
            并提供适合颜料附着的白色表面。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">2.5 画笔与画刀</h3>
        <p className="lesson-paragraph">
          油画笔的选择极大地影响笔触质感和绘画效率：
        </p>
        <ul className="lesson-list">
          <li>
            <b>猪鬃笔</b>（Hog Bristle）：硬挺有弹性，能承载大量颜料，是油画最传统的画笔。
            笔触明显，适合厚涂和大面积铺色。平头、圆头和扇形笔各有用途。
          </li>
          <li>
            <b>合成纤维笔</b>（Synthetic）：软硬适中，适合细节刻画和平滑混合。
            尼龙和聚酯纤维笔维护简单、价格合理，是初学者的好选择。
          </li>
          <li>
            <b>貂毛笔</b>（Sable）：极为柔软，笔触痕迹最小，适合精细描绘和罩染。
            价格昂贵，通常只用于特殊效果和最终细节。
          </li>
          <li>
            <b>画刀</b>（Palette Knife / Painting Knife）：金属刀片，可以大块铲起颜料直接抹涂在画布上，
            制造强烈的<span className="term">肌理<span className="term-en">Texture</span></span>效果。
            也用于调色板上混合颜料。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">2.6 健康与安全</h3>
        <div className="lesson-warning-box">
          <p>
            <b>⚠ 油画安全须知</b>
          </p>
          <p>
            松节油和矿物精等溶剂有毒且易燃，长期吸入蒸气可能损害神经系统和肝脏。
            请务必在<b>通风良好</b>的环境中使用，或改用低毒替代品如 Gamsol（无臭矿物精）、
            Zest-it（柑橘基溶剂）。某些颜料（如铅白、镉色）含有毒重金属，
            避免皮肤直接接触，切勿用嘴修整笔尖。使用后的溶剂擦布有自燃风险，
            应泡水后密封处理。
          </p>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 无溶剂油画</div>
          <p>
            如果你对溶剂气味敏感或在家庭环境中作画，可以尝试"无溶剂油画"工作流：
            使用核桃油代替松节油清洗画笔，使用 Liquin 或核桃醇酸媒介调色，
            用纸巾擦拭画笔而非浸泡溶剂。许多当代画家已完全放弃传统溶剂，
            画面效果并无明显差异。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.7 入门调色板基础色</h3>
        <p className="lesson-paragraph">
          一套精简而全面的入门调色板无需过多颜色——以下是经过验证的<b>有限调色板</b>
          （Limited Palette），可以混合出几乎所有你需要的色彩：
        </p>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>颜色名</th>
                <th>英文名</th>
                <th>属性</th>
                <th>用途</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>钛白</td>
                <td>Titanium White</td>
                <td>不透明、遮盖力强</td>
                <td>提亮、混合浅色调</td>
              </tr>
              <tr>
                <td>象牙黑</td>
                <td>Ivory Black</td>
                <td>半透明、偏冷</td>
                <td>暗色调、混色偏冷灰</td>
              </tr>
              <tr>
                <td>镉黄（中）</td>
                <td>Cadmium Yellow Medium</td>
                <td>不透明、暖黄</td>
                <td>阳光、暖色调基础</td>
              </tr>
              <tr>
                <td>黄赭石</td>
                <td>Yellow Ochre</td>
                <td>不透明、自然暖</td>
                <td>肤色、大地色系</td>
              </tr>
              <tr>
                <td>镉红</td>
                <td>Cadmium Red</td>
                <td>不透明、暖红</td>
                <td>暖色调基础、混橙色</td>
              </tr>
              <tr>
                <td>茜草红</td>
                <td>Alizarin Crimson</td>
                <td>透明、冷红</td>
                <td>罩染、混紫色和深红</td>
              </tr>
              <tr>
                <td>群青</td>
                <td>Ultramarine Blue</td>
                <td>透明、暖蓝</td>
                <td>天空、阴影、混紫绿</td>
              </tr>
              <tr>
                <td>熟褐</td>
                <td>Burnt Umber</td>
                <td>透明、深暖棕</td>
                <td>底层速干、暗色、混灰</td>
              </tr>
              <tr>
                <td>生褐</td>
                <td>Raw Umber</td>
                <td>透明、偏冷棕</td>
                <td>底层绘制、中性暗色</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 3. 直接画法 ==================== */}
        <h2 className="lesson-section-title">三、直接画法 (Alla Prima / Direct Painting)</h2>

        <p className="lesson-paragraph">
          <span className="term">直接画法<span className="term-en">Alla Prima</span></span>，
          意大利语意为"一次完成"（at first attempt），是指在颜料仍然湿润的情况下，
          一次作画完成整幅作品，不等待层间干燥。这种画法要求画家具备<b>果断的判断力、
          准确的调色能力和大胆的笔触控制</b>。
        </p>

        <h3 className="lesson-subsection-title">3.1 直接画法的核心特征</h3>
        <p className="lesson-paragraph">
          与需要数周乃至数月的间接画法不同，直接画法通常在<b>一次作画期</b>（single session，
          通常2—8小时）内完成。画面的魅力在于：
        </p>
        <ul className="lesson-list">
          <li>
            <b>笔触的鲜活性</b>：每一笔都保留了画家运笔时的力度、速度和情绪，
            没有被后续层次掩盖或磨平。
          </li>
          <li>
            <b>色彩的即时混合</b>：颜色在调色板上或直接在画布上混合，
            保持了一种"未完全混匀"的生动感，色彩斑驳交织，远看时光学混合产生独特的震颤效果。
          </li>
          <li>
            <b>决断与果敢</b>：没有"回头修改"的机会（湿画面上的修改只会变成泥巴色），
            迫使画家在下笔前做出明确的色彩和形状判断。
          </li>
          <li>
            <b>画面统一性</b>：由于所有颜料在同一湿态下工作，色块之间自然柔和过渡，
            画面整体感强。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">3.2 调色板混合与画布混合</h3>
        <p className="lesson-paragraph">
          直接画法中的调色有两种策略：<b>调色板预混</b>和<b>画布上直接混合</b>。
          前者是在调色板上精确调出所需色彩后再涂上画布，优点是控制精确；
          后者是在画布上将两种或多种颜色并置或交叠，让笔触的交互产生光学混合效果，
          优点是色彩更生动、更有活力。大多数直接画法画家会两种策略灵活并用——
          大的色块在板上调好基础色，然后在画布上进行微调和过渡。
        </p>

        <h3 className="lesson-subsection-title">3.3 印象派与直接画法</h3>
        <p className="lesson-paragraph">
          直接画法在19世纪下半叶的<b>印象派运动</b>中获得了前所未有的重视。
          莫奈、雷诺阿、毕沙罗等画家走出画室，在户外
          （<span className="term">外光写生<span className="term-en">Plein Air</span></span>）
          直接面对自然光线作画。自然光瞬息万变，不允许画家反复涂改——
          他们必须快速捕捉光影的瞬间状态。这种工作方式使直接画法从一种"速写技巧"
          上升为一种完整的美学理念：<b>过程即结果，笔触本身就是表达</b>。
        </p>

        <h3 className="lesson-subsection-title">3.4 直接画法大师：萨金特与索罗拉</h3>
        <p className="lesson-paragraph">
          <b>约翰·辛格·萨金特</b>（John Singer Sargent, 1856—1925）是直接画法最伟大的实践者之一。
          他以惊人的速度和精准度，常常一笔便画出一个准确的色块形状——画布上看似随意的笔触，
          退后几步看竟是完美的缎面光泽或手指的转折。萨金特的座右铭概括了直接画法的精髓：
        </p>
        <blockquote className="lesson-quote">
          <p>每画一笔，都当作是最后一笔。</p>
          <div className="lesson-quote-source">—— 约翰·辛格·萨金特 (John Singer Sargent)</div>
        </blockquote>

        <p className="lesson-paragraph">
          <b>华金·索罗拉</b>（Joaquín Sorolla, 1863—1923）则是西班牙最杰出的外光写生画家。
          他笔下地中海的阳光、海滩上奔跑的孩子、白衣在风中飘动的女人，
          都以一种令人目眩的色彩饱和度和果断笔触呈现。索罗拉能用少量的笔触
          就暗示出复杂的形体和光影关系，其"看似潇洒实则精准"的风格是直接画法的巅峰。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F5%2F5c%2FJoaqu%25C3%25ADn_Sorolla_y_Bastida_-_Strolling_along_the_Seashore_-_Google_Art_Project.jpg"
            alt="索罗拉 海边漫步"
          />
          <div className="artwork-caption">
            <div className="artwork-title">海边漫步 (Strolling along the Seashore)</div>
            <div className="artwork-meta">华金·索罗拉 · 1909 · 布面油画 · 索罗拉博物馆，马德里</div>
            <div className="artwork-description">
              索罗拉捕捉地中海午后强光的能力无人能及。注意白色裙子上紫色和蓝色的阴影——
              这些不是"白色加灰"的简单暗部，而是受周围环境光影响的丰富色彩判断，
              以果断的单笔完成，毫不犹豫。
            </div>
          </div>
        </div>

        {/* ==================== 4. 间接画法 ==================== */}
        <h2 className="lesson-section-title">四、间接画法 (Indirect / Layered Painting)</h2>

        <p className="lesson-paragraph">
          <span className="term">间接画法<span className="term-en">Indirect Painting</span></span>
          是与直接画法相对的传统技法体系。它的核心思想是将绘画过程分解为<b>多个独立的层次</b>，
          每一层解决一个特定的问题（素描→明暗→色彩→光泽），各层之间需要充分干燥后再叠加。
          这种方法源自早期尼德兰画派和意大利文艺复兴，被提香、维米尔、伦勃朗等大师发展至极致。
        </p>

        <h3 className="lesson-subsection-title">4.1 底层：灰色画法、绿底法与着色底</h3>
        <h4 className="lesson-h4">灰色画法 (Grisaille)</h4>
        <p className="lesson-paragraph">
          <span className="term">灰色画法<span className="term-en">Grisaille</span></span>是指
          仅使用灰色调（通常是黑白加中间灰）完成整幅画的明暗关系。画家先用单色解决所有的
          形体塑造、光影分布和构图问题，然后在这个"灰色雕塑"上叠加彩色罩染层。
          这种方法的优势在于将<b>明度问题和色彩问题分开处理</b>，大大降低了同时判断的难度。
        </p>

        <h4 className="lesson-h4">绿底法 (Verdaccio)</h4>
        <p className="lesson-paragraph">
          <span className="term">绿底法<span className="term-en">Verdaccio</span></span>是
          意大利文艺复兴画家（尤其是早期佛罗伦萨画派）偏爱的底层技法。使用绿灰色调
          （土绿、黄赭石加黑色混合）画出肖像的底层。当上方叠加暖色肤色后，
          底层冷绿色透过半透明颜料微微显现，产生一种真实肌肤的<b>冷暖交织</b>效果。
        </p>

        <h4 className="lesson-h4">着色底 (Imprimatura)</h4>
        <p className="lesson-paragraph">
          <span className="term">着色底<span className="term-en">Imprimatura</span></span>是指
          在白色底料上薄涂一层统一的中间色调——通常是暖褐色（如熟褐加松节油）或暖灰色。
          这层薄色消除了纯白画布的刺眼感，提供了一个<b>中间明度的出发点</b>，
          使画家可以同时向亮部（加白）和暗部（加深色）两个方向推进。
        </p>

        <h3 className="lesson-subsection-title">4.2 死色层 (Dead Layer / Dead Coloring)</h3>
        <p className="lesson-paragraph">
          在底层干透之后，画家用<b>不透明颜料</b>建立起画面的基本色彩和明暗结构。
          这一层被称为<span className="term">死色层<span className="term-en">Dead Layer</span></span>，
          因为它的色彩通常比最终效果更"灰"、更"死"——饱和度被有意降低，
          留待后续的透明罩染层来"激活"。死色层的任务是确立<b>形体的三维结构</b>和基本色调分布。
        </p>

        <h3 className="lesson-subsection-title">4.3 罩染 (Glazing)</h3>
        <p className="lesson-paragraph">
          <span className="term">罩染<span className="term-en">Glazing</span></span>是间接画法
          最具魔力的步骤：将透明颜料大量稀释后，薄薄地覆盖在已干的下层之上。
          光线穿过透明的颜料层，被下方的不透明底层反射，再次穿过颜料层返回观者眼中——
          这种<b>"内发光"</b>效果产生的色彩深度和纯度，是任何直接在调色板上混合颜料都无法达到的。
        </p>
        <p className="lesson-paragraph">
          例如：在灰色底层上罩一层透明的茜草红，得到的深红色比直接将茜草红和白色、
          灰色混合的结果要<b>更加深沉、透亮、宝石般耀眼</b>。这就是为什么凡·艾克画中的宝石、
          提香画中的丝绒、维米尔画中的蓝色头巾看起来如此不可思议——它们都是多层罩染的杰作。
        </p>

        <h3 className="lesson-subsection-title">4.4 薄雾法 (Scumbling)</h3>
        <p className="lesson-paragraph">
          <span className="term">薄雾法<span className="term-en">Scumbling</span></span>是罩染的
          "反面操作"：用<b>不透明或半透明的浅色</b>薄薄地刷涂在深色表面之上，
          使下层深色透过上层的薄涂隐约显现。这会产生一种朦胧、柔和、
          有大气感的效果——就像透过薄雾看远山。伦勃朗和提香都大量运用薄雾法
          来创造背景的空间深度和皮肤的微妙冷暖变化。
        </p>

        <h3 className="lesson-subsection-title">4.5 间接画法的完整工作流程</h3>
        <ol className="lesson-list">
          <li><b>着色底</b>：全画布薄涂暖褐色底调 → 干燥（1—2天）</li>
          <li><b>素描稿</b>：用熟褐或炭笔画出构图和主要形体 → 固定</li>
          <li><b>单色底层</b>：用灰色画法或绿底法建立完整的明暗关系 → 干燥（2—5天）</li>
          <li><b>死色层</b>：不透明颜料建立基本色彩 → 干燥（3—7天）</li>
          <li><b>第一遍罩染</b>：透明颜料叠加色彩深度 → 干燥（2—5天）</li>
          <li><b>修正与细化</b>：局部修正形体和色调 → 干燥</li>
          <li><b>最终罩染与高光</b>：最后的色彩微调和亮部提白 → 完成</li>
        </ol>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 等待干燥的智慧</div>
          <p>
            间接画法的最大"缺点"往往也是它的最大"优点"：强制性的等待。
            每次等待干燥期间，画家可以退后审视、反思判断、发现问题——
            这种"画画—退后—思考—再画"的节奏，正是许多杰作诞生的秘密。
            实际工作中，专业画家通常会同时推进多幅作品，在等待A幅干燥时继续画B幅。
          </p>
        </div>

        {/* ==================== 5. 笔触与肌理 ==================== */}
        <h2 className="lesson-section-title">五、笔触与肌理 (Brushwork &amp; Texture)</h2>

        <p className="lesson-paragraph">
          油画的一个独特品质是<b>笔触本身可以成为强大的表现语言</b>。
          同样的颜色，用不同的笔触施加，传达出截然不同的情感和能量。
          从维米尔近乎隐形的平滑笔触，到梵高疯狂旋转的厚涂肌理——
          笔触的选择是画家个人风格最核心的辨识特征之一。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/oil_painting_techniques.png"
            alt="四种油画技法"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">四种核心油画技法：厚涂（Impasto）、罩染（Glazing）、直接画法（Alla Prima）、擦笔（Scumbling）</div>
        </div>

        <h3 className="lesson-subsection-title">5.1 厚涂 (Impasto)</h3>
        <p className="lesson-paragraph">
          <span className="term">厚涂<span className="term-en">Impasto</span></span>是指
          将颜料以<b>浓厚的状态</b>直接涂在画布上，不进行过多稀释，使笔触或画刀的痕迹
          在画面上形成显著的三维肌理。厚涂的颜料凸起于画面表面，在侧光下会产生真实的光影——
          颜料本身变成了一种微型"浮雕"。
        </p>
        <p className="lesson-paragraph">
          厚涂的表现力在于：它使绘画不仅是视觉的，也是<b>触觉的</b>。观者可以感受到画家
          挥笔时的力量、速度和激情。伦勃朗在高光部位使用极厚的铅白，而阴影保持薄涂透明——
          这种"亮部厚、暗部薄"的厚薄对比，成为后世无数画家效仿的典范。
        </p>

        <h3 className="lesson-subsection-title">5.2 薄涂与平滑应用</h3>
        <p className="lesson-paragraph">
          与厚涂相反，某些画家追求<b>完全隐藏笔触</b>的平滑效果。维米尔的画面如同瓷釉般光洁，
          笔触痕迹几乎不可见。这种技法需要极大的耐心：反复用柔软的画笔轻扫表面
          （<span className="term">晕涂<span className="term-en">Blending</span></span>），
          或使用大量的调色媒介使颜料自行流平。安格尔曾说：
        </p>
        <blockquote className="lesson-quote">
          <p>笔触应当像鼻子上的毛孔一样看不见。</p>
          <div className="lesson-quote-source">—— 让-奥古斯特-多米尼克·安格尔 (Jean-Auguste-Dominique Ingres)</div>
        </blockquote>

        <h3 className="lesson-subsection-title">5.3 画刀技法</h3>
        <p className="lesson-paragraph">
          <span className="term">画刀<span className="term-en">Palette Knife</span></span>不仅用于
          混色，更是一种独立的绘画工具。画刀可以创造出画笔无法实现的独特效果：
        </p>
        <ul className="lesson-list">
          <li><b>刮涂</b>：将颜料铲起后以刀刃抹平，产生大块平整的色面</li>
          <li><b>点涂</b>：刀尖蘸取颜料，像图章一样点在画布上，形成碎片状肌理</li>
          <li><b>刮除</b>：在湿颜料上刮出线条或纹理，露出下层颜色</li>
          <li><b>堆叠</b>：反复堆涂厚厚的颜料，形成浮雕般的三维效果</li>
        </ul>

        <h3 className="lesson-subsection-title">5.4 刮除法 (Sgraffito)</h3>
        <p className="lesson-paragraph">
          <span className="term">刮除法<span className="term-en">Sgraffito</span></span>源自
          意大利语"划刻"，是指在一层未干的颜料上用尖锐工具（画刀尖端、笔杆、
          叉子甚至指甲）<b>刮出线条或图案，露出下方的颜色层</b>。这种技法可以产生
          精确的线条、草丛的质感、头发的丝缕感等效果。
          伦勃朗经常在他的厚涂高光中用笔杆刮出细线来暗示头发和胡须的纹理。
        </p>

        <h3 className="lesson-subsection-title">5.5 笔触即情感</h3>
        <p className="lesson-paragraph">
          比较两位大师的笔触哲学，可以深刻理解笔触与情感的关系：
        </p>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>梵高 (Van Gogh)</th>
                <th>维米尔 (Vermeer)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>笔触可见度</td>
                <td>极为突出，是画面核心元素</td>
                <td>几乎不可见，追求光滑表面</td>
              </tr>
              <tr>
                <td>颜料厚度</td>
                <td>极厚，有时直接挤管上色</td>
                <td>薄至中等，多层叠加</td>
              </tr>
              <tr>
                <td>笔触方向</td>
                <td>旋转、涌动，充满动感</td>
                <td>无明确方向，柔和融合</td>
              </tr>
              <tr>
                <td>情感表达</td>
                <td>激烈、狂热、内心世界的外化</td>
                <td>宁静、沉思、对日常之美的凝视</td>
              </tr>
              <tr>
                <td>观看体验</td>
                <td>近看每笔都是独立的色彩事件</td>
                <td>近看才发现精微的色彩层次</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="lesson-paragraph">
          这两种截然相反的笔触策略都是有效的——它们证明了<b>没有"正确"的笔触风格</b>，
          只有与画家意图匹配的笔触选择。关键是理解：你在画布上留下的每一个笔触痕迹，
          都在向观者传递着超越色彩和形状的信息——你的速度、力量、犹豫或决断。
        </p>

        {/* ==================== 6. 罩染与提白 ==================== */}
        <h2 className="lesson-section-title">六、罩染与提白 (Glazing &amp; Highlights)</h2>

        <h3 className="lesson-subsection-title">6.1 罩染如何创造不可思议的色彩</h3>
        <p className="lesson-paragraph">
          罩染之所以能产生直接混色无法达到的色彩效果，根本原因在于<b>光的物理行为差异</b>：
        </p>
        <div className="lesson-info-box">
          <p>
            <b>直接混合</b>：两种颜料在调色板上物理混合，颜料颗粒互相干扰吸收，
            结果往往比原色更灰暗——因为混合增加了光的吸收（<b>减色混合</b>）。
          </p>
          <p>
            <b>罩染叠加</b>：透明颜料分层叠放，光线穿过上层、被下层反射、
            再穿过上层返回——每一层只选择性地过滤某些波长。这更接近<b>彩色玻璃</b>的原理，
            保留了更多光能，因此色彩更明亮、更纯净、更有深度。
          </p>
        </div>
        <p className="lesson-paragraph">
          适合罩染的颜料包括：<b>茜草红</b>（Alizarin Crimson）、<b>群青</b>（Ultramarine Blue）、
          <b>透明氧化铁红</b>（Transparent Red Oxide）、<b>印度黄</b>（Indian Yellow）、
          <b>酞菁蓝</b>（Phthalo Blue）等标注为"Transparent"的颜料。
          不透明颜料如钛白、镉色系则不适合直接用于罩染。
        </p>

        <h3 className="lesson-subsection-title">6.2 通过透明层构建深度</h3>
        <p className="lesson-paragraph">
          多层罩染的魅力在于<b>累积效果</b>：每增加一层透明颜料，色彩便深一度、暖一分。
          想象一块白色画布上的灰色底层——罩一层淡淡的群青，它呈现出清冷的蓝灰色；
          干后再罩一层极薄的茜草红，蓝色底调透过红色显现出深沉的紫罗兰色调。
          这种通过层层叠加"编织"出来的色彩，具有一种<b>不可言喻的视觉深度</b>——
          观者的眼睛可以"穿透"表面，感受到颜色的多层结构。
        </p>

        <h3 className="lesson-subsection-title">6.3 最终高光：提白的艺术</h3>
        <p className="lesson-paragraph">
          在层层罩染之后，画面最亮的部位需要<b>提白</b>
          （<span className="term">高光<span className="term-en">Highlight</span></span>）来完成。
          高光是画面中最后施加的笔触之一，通常使用浓厚的不透明白色：
        </p>
        <ul className="lesson-list">
          <li>
            <b>铅白</b>（Lead White / Flake White）：传统大师的首选。干燥快、
            遮盖力强但不生硬、与油结合后有温暖的象牙色调、笔触坚挺不塌。
            注意：铅白有毒，使用需注意安全。
          </li>
          <li>
            <b>钛白</b>（Titanium White）：现代最常用的白色。遮盖力极强、纯白度高，
            但容易使混色变"粉"，需克制使用。
          </li>
          <li>
            <b>锌白</b>（Zinc White）：透明度最高的白色，适合罩染和微调，
            但成膜脆弱，不宜大面积或厚涂使用。
          </li>
        </ul>
        <p className="lesson-paragraph">
          伦勃朗的高光技法至今仍令人惊叹——他在深暗的阴影上方堆积极厚的铅白，
          形成浮雕般的凸起。当光线从侧面照射画面时，厚涂的高光实际上会投射出真实的阴影，
          产生一种画内画外互相呼应的神奇效果。
        </p>

        <h3 className="lesson-subsection-title">6.4 提香的传奇罩染技法</h3>
        <p className="lesson-paragraph">
          <b>提香</b>（Tiziano Vecellio, 约1488—1576）是历史上公认的色彩大师。
          据同时代人记载，提香晚年的工作方法极为特殊：他会将画面朝墙放置数月，
          然后突然拿出来，像"医生审视病人"一样冷静地观察，接着进行修改。
          他的画面往往经历了<b>多达30—40层</b>的颜料叠加——底层是大胆的色块铺设，
          上层是反复的透明罩染和薄雾法修正。
        </p>
        <blockquote className="lesson-quote">
          <p>他用手指涂抹颜料，如同雕塑家处理黏土一般——那些最后的修饰，是用手指完成的。</p>
          <div className="lesson-quote-source">—— 马尔科·博希尼 (Marco Boschini) 记载提香的工作方式</div>
        </blockquote>

        {/* ==================== 7. 丙烯画 ==================== */}
        <h2 className="lesson-section-title">七、丙烯画 (Acrylic Painting)</h2>

        <p className="lesson-paragraph">
          <span className="term">丙烯颜料<span className="term-en">Acrylic Paint</span></span>
          诞生于20世纪40—50年代，以<b>丙烯酸聚合物乳液</b>作为结合剂。
          颜料分散在水中，干燥过程是水分蒸发后聚合物颗粒融合成膜，形成一层<b>永久防水</b>的塑料薄膜。
          丙烯的出现彻底改变了许多当代艺术家的工作方式。
        </p>

        <h3 className="lesson-subsection-title">7.1 快干：优势与挑战</h3>
        <p className="lesson-paragraph">
          丙烯颜料最显著的特性是<b>极快的干燥速度</b>——薄涂层在几分钟内便可干透，
          厚涂层也通常在半小时至一小时内表干。这带来了双面效应：
        </p>
        <ul className="lesson-list">
          <li>
            <b>优势</b>：可以快速叠加多个层次而无需等待数天；
            不必担心"肥盖瘦"法则（丙烯所有层次都以相同方式干燥）；
            快速推进作品进度；便于课堂教学和限时创作。
          </li>
          <li>
            <b>挑战</b>：湿融湿的混合时间极短，难以在画布上实现油画那样的柔和过渡；
            调色板上的颜料也会很快结皮；深色调干后可能比湿态更暗（色移现象）。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">7.2 模拟水彩与油画</h3>
        <p className="lesson-paragraph">
          丙烯颜料的<b>极高可塑性</b>使它能模拟几乎所有其他绘画媒介的效果：
          大量加水稀释后，丙烯可以像<b>水彩</b>一样透明地渲染；
          不加水直接从管中挤出，它又可以像<b>油画</b>一样厚涂堆积；
          添加凝胶媒介后，它甚至可以产生类似树脂浇铸的光滑效果。
          这种"变色龙"般的适应性，使丙烯成为实验性艺术家的最爱。
        </p>

        <h3 className="lesson-subsection-title">7.3 延缓干燥的方法</h3>
        <p className="lesson-paragraph">
          为了克服丙烯干燥过快的问题，画家可以使用以下策略：
        </p>
        <ul className="lesson-list">
          <li>
            <b>缓干剂</b>（Retarder）：添加到颜料中可将干燥时间延长至30分钟甚至数小时。
            注意不要超过颜料体积的15%，否则可能影响成膜质量。
          </li>
          <li>
            <b>开放性丙烯</b>（Open Acrylics）：Golden 等品牌推出的特殊配方，
            干燥时间可达数小时，接近油画的工作特性。
          </li>
          <li>
            <b>保湿调色板</b>（Sta-Wet Palette）：使用湿海绵和半透膜纸张保持颜料湿润，
            可以让挤出的颜料保持可用状态长达数天。
          </li>
          <li>
            <b>喷雾保湿</b>：在画布表面和调色板上定期喷洒细水雾，减缓蒸发速度。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">7.4 丙烯与油画详细对比</h3>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>对比维度</th>
                <th>油画 (Oil)</th>
                <th>丙烯 (Acrylic)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>结合剂</td>
                <td>干性油（亚麻仁油等）</td>
                <td>丙烯酸聚合物乳液</td>
              </tr>
              <tr>
                <td>干燥方式</td>
                <td>氧化聚合（数天至数周）</td>
                <td>水分蒸发（数分钟至数小时）</td>
              </tr>
              <tr>
                <td>干后色变</td>
                <td>极小（几乎所见即所得）</td>
                <td>深色调干后变暗约5—10%</td>
              </tr>
              <tr>
                <td>混合时间</td>
                <td>充裕（数小时可混合）</td>
                <td>极短（需快速操作或加缓干剂）</td>
              </tr>
              <tr>
                <td>色彩深度</td>
                <td>极佳，暗部透明深沉</td>
                <td>稍逊，暗色调容易"闷"</td>
              </tr>
              <tr>
                <td>罩染效果</td>
                <td>卓越，传统强项</td>
                <td>可以实现，但光学深度不及油画</td>
              </tr>
              <tr>
                <td>清洁</td>
                <td>需溶剂（松节油等）</td>
                <td>湿时水洗即可</td>
              </tr>
              <tr>
                <td>气味与毒性</td>
                <td>溶剂有刺激性气味和毒性</td>
                <td>几乎无味无毒</td>
              </tr>
              <tr>
                <td>基底兼容性</td>
                <td>需专用底料（不能直接画在生布上）</td>
                <td>几乎可以画在任何表面</td>
              </tr>
              <tr>
                <td>长期保存</td>
                <td>五百年以上验证</td>
                <td>理论耐久，但仅七十年历史</td>
              </tr>
              <tr>
                <td>适合风格</td>
                <td>写实、肖像、精细罩染</td>
                <td>硬边抽象、波普、混合媒材</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">7.5 何时选择丙烯而非油画</h3>
        <p className="lesson-paragraph">
          以下场景中，丙烯可能是比油画更好的选择：
        </p>
        <ul className="lesson-list">
          <li>你在<b>通风不良的室内</b>（如公寓卧室）作画，无法忍受溶剂气味</li>
          <li>你需要<b>快速完成大面积底层</b>或需要快速叠加多个层次</li>
          <li>你的作品涉及<b>混合媒材</b>——拼贴、沙子、织物等可以轻松粘附在丙烯表面</li>
          <li>你追求<b>硬边几何抽象</b>风格——丙烯的快干使遮蔽胶带操作更高效</li>
          <li>你进行<b>大尺幅绘画</b>，油画颜料的高成本和长干燥时间可能不实际</li>
          <li>你是<b>初学者</b>，希望用更简单、更安全、更易清洗的媒介来学习基础</li>
        </ul>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 油画与丙烯可以"混用"</div>
          <p>
            一种高效的工作流是：用丙烯快速完成底层（着色底和基本色块），
            干后在丙烯底层上继续用油画颜料进行精细的塑造和罩染。
            丙烯可以作为油画的底层（丙烯在下、油画在上），但反过来不行——
            <b>绝不能在油画层上叠加丙烯</b>，因为丙烯无法附着于油脂表面。
          </p>
        </div>

        {/* ==================== 8. 油画大师赏析 ==================== */}
        <h2 className="lesson-section-title">八、油画大师赏析 (Master Analysis)</h2>

        <h3 className="lesson-subsection-title">8.1 伦勃朗 — 光暗的炼金术士</h3>
        <p className="lesson-paragraph">
          <b>伦勃朗·范·莱因</b>（Rembrandt van Rijn, 1606—1669）是油画技法史上最伟大的名字之一。
          他的独特之处在于将直接画法与间接画法<b>天才般地融合</b>：暗部使用极薄的透明颜料，
          让深色调具有一种无底洞般的深邃感；亮部则堆积极厚的不透明铅白，
          形成近乎浮雕般的肌理。这种<b>"亮处厚、暗处薄"</b>的对比策略，
          使画面产生了戏剧性的光线从暗中涌出的效果——后人称之为
          <span className="term">伦勃朗光<span className="term-en">Rembrandt Lighting</span></span>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fb%2Fbd%2FRembrandt_van_Rijn_-_Self-Portrait_-_Google_Art_Project.jpg"
            alt="伦勃朗自画像"
          />
          <div className="artwork-caption">
            <div className="artwork-title">自画像 (Self-Portrait)</div>
            <div className="artwork-meta">伦勃朗 · 约1660 · 布面油画 · 大都会艺术博物馆</div>
            <div className="artwork-description">
              伦勃朗一生创作了近百幅自画像，是艺术史上最诚实的自我审视者。
              注意面部亮面的厚重颜料堆积与暗面几乎透明的薄涂之间的巨大反差——
              这种技法上的对比直接映射出光与暗的戏剧张力。
              前额和鼻尖的高光实际上从画布表面凸起数毫米。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.2 维米尔 — 光的诗人</h3>
        <p className="lesson-paragraph">
          <b>约翰内斯·维米尔</b>（Johannes Vermeer, 1632—1675）一生仅留下约35幅确认画作，
          却每一幅都是珠宝。维米尔画面最显著的特质是那种<b>宁静而透亮的光线</b>——
          从窗户射入的自然光柔和地照亮室内场景，每一个物体都沐浴在清澈的光照中。
          这种光线效果来源于他精湛的罩染技法：维米尔使用极为纯净的颜料
          （尤其是昂贵的天然群青），薄薄地叠加多层，让画面仿佛自身在发光。
        </p>
        <p className="lesson-paragraph">
          关于维米尔是否使用了<span className="term">暗箱<span className="term-en">Camera Obscura</span></span>
          辅助构图和观察光线，学术界至今争论不休。他画面中某些光点的"弥散"效果
          （类似镜头失焦时的光斑）确实暗示了光学器材的使用，但这丝毫不减损他作为
          色彩和光线大师的地位——暗箱只能投射图像，无法告诉画家如何调色和分层。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fd%2Fd7%2FMeisje_met_de_parel.jpg"
            alt="戴珍珠耳环的少女"
          />
          <div className="artwork-caption">
            <div className="artwork-title">戴珍珠耳环的少女 (Girl with a Pearl Earring)</div>
            <div className="artwork-meta">约翰内斯·维米尔 · 约1665 · 布面油画 · 莫瑞泰斯皇家美术馆，海牙</div>
            <div className="artwork-description">
              被誉为"北方的蒙娜丽莎"。注意蓝色头巾上由天然群青和铅白创造的冷暖过渡——
              光面是带有暖灰的蓝，暗面则透出深沉的群青底色。珍珠上那一点白色高光
              并非圆形，而是一个不规则的小色块，却完美暗示了珍珠表面对光线的捕捉。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.3 梵高 — 用颜料燃烧的灵魂</h3>
        <p className="lesson-paragraph">
          <b>文森特·梵高</b>（Vincent van Gogh, 1853—1890）将油画的物质性——
          厚厚的颜料、粗犷的笔触、挤管直上的色彩——推向了前所未有的表现力极限。
          梵高的画面不是"描绘"自然，而是<b>"表达"他对自然的情感反应</b>。
          旋转的天空、扭动的柏树、如火焰般卷曲的星光——所有这些都是通过
          <b>极端的厚涂和有方向性的笔触</b>实现的。
        </p>
        <p className="lesson-paragraph">
          梵高的技法看似粗犷随意，实则经过深思熟虑。他在写给弟弟提奥的信中
          详细描述了自己对色彩互补关系的运用：蓝色天空映衬橙色屋顶、紫色阴影对比黄色麦田——
          这些都是经过色彩理论思考的<b>有意安排</b>。他的笔触方向也具有描述性：
          天空的笔触旋转涌动，麦田的笔触水平排列，柏树的笔触垂直卷曲——
          <b>笔触本身在"画"形体</b>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fe%2Fea%2FVan_Gogh_-_Starry_Night_-_Google_Art_Project.jpg%2F1280px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg"
            alt="星月夜"
          />
          <div className="artwork-caption">
            <div className="artwork-title">星月夜 (The Starry Night)</div>
            <div className="artwork-meta">文森特·梵高 · 1889 · 布面油画 · 纽约现代艺术博物馆 (MoMA)</div>
            <div className="artwork-description">
              梵高在圣雷米疗养院创作的这幅杰作，是厚涂表现力的巅峰之作。
              天空中的旋涡以浓厚的蓝色、紫色和白色颜料层层堆积而成，笔触清晰可数。
              近处的柏树如同暗绿色的火焰向天空升腾——每一笔都饱含着强烈的情感能量。
              相比之下，村庄部分的笔触更为平静规整，形成了画面动静之间的对比。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.4 索罗拉 — 地中海光线的捕手</h3>
        <p className="lesson-paragraph">
          <b>华金·索罗拉</b>被同代人称为"光线大师"（Master of Light）。
          作为西班牙最重要的外光写生画家，索罗拉以惊人的速度和精确度，
          用直接画法捕捉地中海海岸线上的强烈阳光。他的画面中，
          <b>白色不是简单的"白"，而是充满了紫色、蓝色、黄色、粉色的交响</b>——
          这些色彩来自周围环境对光线的反射。索罗拉证明了"看见色彩"
          比"描绘物体"更重要的印象派核心信条。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Ff%2Ff0%2FJoaqu%25C3%25ADn_Sorolla_y_Bastida_-_Boys_on_the_Beach_-_Google_Art_Project.jpg"
            alt="索罗拉 海滩上的男孩"
          />
          <div className="artwork-caption">
            <div className="artwork-title">海滩上的男孩 (Boys on the Beach)</div>
            <div className="artwork-meta">华金·索罗拉 · 1909 · 布面油画 · 普拉多博物馆，马德里</div>
            <div className="artwork-description">
              索罗拉对光线在湿润皮肤上的表现堪称绝技。孩子们身上的高光不是简单的白色——
              而是带有天空蓝色反光和沙滩暖色反射的复杂混合。水面和湿沙的反光以宽大的画刀笔触
              果断铺设，一笔到位，毫不犹豫。整幅画散发着地中海正午的炽热光感。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.5 格哈德·里希特 — 刮板上的抽象</h3>
        <p className="lesson-paragraph">
          <b>格哈德·里希特</b>（Gerhard Richter, 1932—）是当代最重要的在世画家之一，
          他的创作横跨写实与抽象两个领域。里希特最具标志性的作品是他的
          <b>刮板抽象画</b>（Squeegee Abstractions）：将多种颜色的油画颜料铺在巨大的画布上，
          然后用特制的大型<span className="term">刮板<span className="term-en">Squeegee</span></span>
          横向拖拽，将颜料层层刮开、混合、露出底层——产生一种<b>既偶然又必然</b>的
          复杂色彩层次。
        </p>
        <p className="lesson-paragraph">
          里希特的方法挑战了传统油画中"画家完全控制画面"的假设。
          刮板拖过画面时，颜料的混合方式是不完全可预测的——但里希特通过选择颜色组合、
          控制刮板压力和拖动速度、以及决定何时停止，在随机性与意图之间找到了精妙的平衡。
          他的抽象画证明：<b>油画颜料的物质性——它的厚度、流动性、层叠特质——
          本身就可以成为内容</b>，而非仅仅是描绘对象的工具。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F1%2F1e%2FGerhard_Richter%252C_Krems.jpg"
            alt="里希特抽象画"
          />
          <div className="artwork-caption">
            <div className="artwork-title">里希特抽象作品</div>
            <div className="artwork-meta">格哈德·里希特 · 当代 · 布面油画</div>
            <div className="artwork-description">
              里希特用巨大的刮板在画布上拖拽颜料，每一次拖拽都会同时移除和添加颜料层次。
              最终画面中可以看到数十层颜色的痕迹——有些被完全覆盖，有些在边缘处露出碎片。
              这种方法将油画颜料的物理特性（粘稠度、透明度、流动性）变成了作品的核心主题。
            </div>
          </div>
        </div>

        {/* ==================== 结语 ==================== */}
        <h2 className="lesson-section-title">结语</h2>

        <p className="lesson-paragraph">
          油画与丙烯代表了西方绘画媒介从传统到现代的完整光谱。油画以其五百年的深厚传统、
          无与伦比的色彩深度和几乎无限的技法可能性，至今仍是许多画家心目中的"王者媒介"。
          丙烯则以其便捷性、安全性和极高的适应性，为当代创作提供了高效的替代方案。
        </p>
        <p className="lesson-paragraph">
          无论你选择哪种媒介，最重要的是<b>深入理解你手中材料的特性</b>——
          它如何干燥、如何叠加、如何与光线互动。当你真正理解了"肥盖瘦"的化学原理、
          罩染的光学机制、厚涂的物理表现力之后，你会发现这些知识不仅是技术，
          更是<b>通向个人艺术表达的自由之路</b>。正如提香用手指涂抹最后的色彩，
          伦勃朗用笔杆在厚涂中刮出线条，梵高直接从管中挤出颜料——
          每一位大师都在材料的物质性中找到了独属于自己的声音。
        </p>

        <blockquote className="lesson-quote">
          <p>要成为一名好画家，需要四件事：柔软的心灵、精准的眼睛、轻灵的手，以及永远新鲜的颜色。</p>
          <div className="lesson-quote-source">—— 伦勃朗·范·莱因 (Rembrandt van Rijn)</div>
        </blockquote>

      </div>
    </div>
  );
};

export default OilPaintingLesson;
