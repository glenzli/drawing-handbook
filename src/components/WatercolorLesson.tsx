import React from 'react';
import { ArtworkImage } from './ArtworkImage';

export const WatercolorLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">水彩</h1>
        <div className="lesson-title-en">Watercolor — The Art of Transparency, Water, and Light</div>

        <p className="lesson-paragraph">
          水彩是所有传统画种中最具<b>不可逆性</b>与<b>偶然性</b>的媒介。它的核心媒介不是颜料，而是<b>水</b>——
          水携带色素在纸面上流动、沉积、蒸发，留下的痕迹既有画家的意图，也有自然的馈赠。
          与油画可以层层覆盖不同，水彩的每一笔都暴露在最终画面中；与丙烯的快速固化不同，
          水彩的干燥过程本身就是创作的一部分。正是这种<b>透明性</b>（Transparency）与<b>不可完全控制性</b>，
          赋予了水彩独特的诗意气质——它要求画家既有精确的预判能力，又有放手让水与色自由交融的勇气。
        </p>

        <blockquote className="lesson-quote">
          <p>水彩的秘密在于：你必须知道何时停手，让水替你完成剩下的工作。</p>
          <div className="lesson-quote-source">—— 约翰·辛格·萨金特 (John Singer Sargent)</div>
        </blockquote>

        {/* ==================== 1. 水彩的特性与魅力 ==================== */}
        <h2 className="lesson-section-title">一、水彩的特性与魅力 (The Nature and Allure of Watercolor)</h2>

        <h3 className="lesson-subsection-title">1.1 透明性——水彩的灵魂</h3>
        <p className="lesson-paragraph">
          水彩区别于其他所有画种的<b>最本质特征</b>是<span className="term">透明性<span className="term-en">Transparency</span></span>。
          水彩颜料的色素颗粒极细，被<b>阿拉伯树胶</b>（Gum Arabic）作为粘合剂悬浮于水中。当颜料干燥后，
          色素层极其薄透，光线可以穿透颜料层抵达纸面，再从白色纸面反射回观者的眼睛。
          这意味着<b>水彩的"白色"来自纸面本身，而非白色颜料</b>——这是理解水彩一切技法的基石。
        </p>
        <p className="lesson-paragraph">
          正因如此，水彩画的<b>明度最高点永远是未涂色的白纸</b>。油画家可以在暗底上堆叠白色颜料制造高光，
          而水彩画家必须在落笔之前就<b>预先规划</b>好所有需要保留的亮部——这既是水彩最大的技术挑战，
          也是其独特魅力的来源。一幅优秀的水彩作品，那些"呼吸"着的留白区域往往是最动人的部分。
        </p>

        <div className="lesson-info-box">
          <p><b>核心原理：光的路径</b></p>
          <p>
            油画：光 → 颜料表面反射 → 眼睛（颜料本身决定色彩）<br />
            水彩：光 → 穿透颜料层 → 白纸反射 → 再次穿透颜料层 → 眼睛（颜料层被"点亮"）<br />
            这就是水彩拥有独特<b>内发光感</b>（Luminosity）的物理原因。每增加一层颜料，
            光的穿透量就减少一些，色彩也就变得更沉。这就是为什么水彩不宜叠加过多层次——
            <b>三层通常是安全上限</b>。
          </p>
        </div>

        <h3 className="lesson-subsection-title">1.2 "美丽的意外"——拥抱不可预测性</h3>
        <p className="lesson-paragraph">
          水在纸面上的流动遵循物理规律——重力、表面张力、毛细作用——但这些力的微妙交互使得
          最终效果难以100%预测。水彩画家将这种特质称为<span className="term">快乐的意外<span className="term-en">Happy Accident</span></span>。
          颜色在湿润纸面上的自由流动会产生任何人工手段都无法复制的柔和渐变与自然肌理。
          初学者常把这视为"失控"，而成熟的水彩画家则学会了<b>引导而非控制</b>水的流动——
          设定好条件（纸面湿度、颜料浓度、画板倾斜角度），然后让物理法则完成创作。
        </p>
        <p className="lesson-paragraph">
          当然，"拥抱意外"并不意味着放弃控制。恰恰相反，水彩大师对水分的掌控近乎直觉——
          他们能精确判断纸面的湿度状态，知道在何种时机加入颜料会产生何种效果。
          这种看似随意实则精准的控制力，需要大量的练习和对材料的深刻理解。
        </p>

        <h3 className="lesson-subsection-title">1.3 简史：从丢勒到当代</h3>
        <p className="lesson-paragraph">
          水彩的历史可以追溯到古埃及的纸莎草文稿和中世纪的手抄本插图，但作为独立的艺术媒介，
          它的崛起与几位关键人物密切相关：
        </p>
        <ul className="lesson-list">
          <li>
            <b>阿尔布雷希特·丢勒 (Albrecht Dürer, 1471-1528)</b>：文艺复兴时期的德国大师，
            被公认为"水彩画之父"。他的《野兔》《大片草地》等作品展示了水彩惊人的写实能力，
            在当时远远领先于同代人。
          </li>
          <li>
            <b>J.M.W. 透纳 (J.M.W. Turner, 1775-1851)</b>：英国浪漫主义画家，将水彩从"草稿"
            和"旅行记录"的附属地位提升至与油画平起平坐的高度。他对光与大气的表现至今无人超越。
          </li>
          <li>
            <b>约翰·辛格·萨金特 (John Singer Sargent, 1856-1925)</b>：以大胆、果断的笔触著称，
            其水彩作品展现了惊人的即兴能力和对色彩的精准把控，每笔似乎都恰到好处。
          </li>
          <li>
            <b>温斯洛·霍默 (Winslow Homer, 1836-1910)</b>：美国水彩的旗帜人物，
            尤其擅长表现海洋、热带光线与户外生活的力量感。
          </li>
          <li>
            <b>安德鲁·怀斯 (Andrew Wyeth, 1917-2009)</b>：以极致的<em>枯笔</em>（Drybrush）技法
            创造出超写实的质感表现，拓展了水彩的表现边界。
          </li>
          <li>
            <b>吴冠中 (1919-2010)</b>：中国现代艺术家，将中国水墨的意境与西方水彩的色彩融为一体，
            创造出独特的东西方交融美学。
          </li>
        </ul>

        <blockquote className="lesson-quote">
          <p>水彩画家必须在下笔之前，就在脑中完成整幅画。</p>
          <div className="lesson-quote-source">—— 温斯洛·霍默 (Winslow Homer)</div>
        </blockquote>

        {/* ==================== 2. 工具材料 ==================== */}
        <h2 className="lesson-section-title">二、工具材料 (Materials)</h2>

        <p className="lesson-paragraph">
          水彩是一个对材料极度敏感的画种。同样的技法，用不同品质的颜料和纸张，
          会产生天壤之别的效果。理解材料特性不是"装备党"的执念，而是技术进步的基础。
        </p>

        <h3 className="lesson-subsection-title">2.1 颜料 (Pigments)</h3>
        <p className="lesson-paragraph">
          专业水彩颜料标注了远比其他画种更丰富的性能信息。理解以下三组关键属性，
          能让你在选色和混色时做出明智的决策：
        </p>

        <h4 className="lesson-h4">透明度 (Transparency vs. Opacity)</h4>
        <p className="lesson-paragraph">
          颜料的<span className="term">透明度<span className="term-en">Transparency</span></span>
          决定了叠色时底层颜色的可见程度。专业颜料管上通常用方块符号标注：
          空心方块为透明、半填充为半透明、实心为不透明。
          <b>透明色</b>（如 Quinacridone Rose、Phthalo Blue）是水彩叠色/罩染的核心，
          它们层层叠加仍能保持色彩的清澈与发光感。
          <b>不透明色</b>（如 Cadmium Yellow、Cerulean Blue）覆盖力强但不适合多层叠加，
          容易在混合时产生粉气。
        </p>

        <h4 className="lesson-h4">着色力 (Staining vs. Non-staining)</h4>
        <p className="lesson-paragraph">
          <span className="term">着色色<span className="term-en">Staining Pigment</span></span>
          会渗透进纸纤维，一旦干燥便几乎无法完全擦除（如 Phthalo Green、Alizarin Crimson）。
          <span className="term">非着色色<span className="term-en">Non-staining / Lifting Pigment</span></span>
          则浮于纸面，干燥后仍可用湿笔或海绵轻松提起（如 Cobalt Blue、Raw Sienna）。
          了解这一特性在做<b>洗色</b>（Lifting）和<b>修正</b>时至关重要。
        </p>

        <h4 className="lesson-h4">粒化 (Granulation)</h4>
        <p className="lesson-paragraph">
          某些颜料的色素颗粒较大或密度较高，会在纸面凹处沉积而产生独特的<span className="term">粒化纹理<span className="term-en">Granulation</span></span>。
          典型的粒化色包括 Cobalt Blue、Raw Umber、French Ultramarine。
          这种纹理在表现岩石、老墙、云层等自然肌理时极为有用。相反，Phthalo 系列和 Quinacridone 系列
          通常非常平滑，适合需要均匀渐变的区域。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>颜料名称</th>
                <th>色系</th>
                <th>透明度</th>
                <th>着色力</th>
                <th>粒化</th>
                <th>用途/备注</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Cadmium Yellow (镉黄)</td>
                <td>暖黄</td>
                <td>不透明</td>
                <td>低</td>
                <td>无</td>
                <td>高饱和暖黄，不宜多层叠加</td>
              </tr>
              <tr>
                <td>New Gamboge (新藤黄)</td>
                <td>暖黄</td>
                <td>透明</td>
                <td>中</td>
                <td>无</td>
                <td>替代镉黄的透明选择</td>
              </tr>
              <tr>
                <td>Yellow Ochre (黄赭)</td>
                <td>土黄</td>
                <td>半透明</td>
                <td>低</td>
                <td>轻微</td>
                <td>风景画必备，自然的土地色</td>
              </tr>
              <tr>
                <td>Raw Sienna (生赭)</td>
                <td>暖棕</td>
                <td>透明</td>
                <td>低</td>
                <td>中</td>
                <td>温暖的底色，极易洗色</td>
              </tr>
              <tr>
                <td>Burnt Sienna (熟赭)</td>
                <td>红棕</td>
                <td>透明</td>
                <td>低</td>
                <td>中</td>
                <td>最常用的暖色之一</td>
              </tr>
              <tr>
                <td>Cadmium Red (镉红)</td>
                <td>暖红</td>
                <td>不透明</td>
                <td>低</td>
                <td>无</td>
                <td>高饱和暖红，覆盖力强</td>
              </tr>
              <tr>
                <td>Quinacridone Rose (玫红)</td>
                <td>冷红</td>
                <td>透明</td>
                <td>高</td>
                <td>无</td>
                <td>优秀的混色原色红</td>
              </tr>
              <tr>
                <td>Alizarin Crimson (深茜红)</td>
                <td>深冷红</td>
                <td>透明</td>
                <td>高</td>
                <td>无</td>
                <td>经典暗红，耐光性略差</td>
              </tr>
              <tr>
                <td>French Ultramarine (群青)</td>
                <td>暖蓝</td>
                <td>透明</td>
                <td>低</td>
                <td>强</td>
                <td>美丽的粒化效果</td>
              </tr>
              <tr>
                <td>Cobalt Blue (钴蓝)</td>
                <td>中性蓝</td>
                <td>半透明</td>
                <td>低</td>
                <td>中</td>
                <td>温和的天空蓝，易洗色</td>
              </tr>
              <tr>
                <td>Phthalo Blue (酞青蓝)</td>
                <td>冷蓝</td>
                <td>透明</td>
                <td>极高</td>
                <td>无</td>
                <td>极强着色力，用量需极少</td>
              </tr>
              <tr>
                <td>Viridian (翠绿)</td>
                <td>冷绿</td>
                <td>透明</td>
                <td>低</td>
                <td>中</td>
                <td>优雅的中性绿</td>
              </tr>
              <tr>
                <td>Burnt Umber (熟褐)</td>
                <td>暗棕</td>
                <td>透明</td>
                <td>低</td>
                <td>中</td>
                <td>自然的暗色，混色用</td>
              </tr>
              <tr>
                <td>Payne's Gray (佩恩灰)</td>
                <td>蓝灰</td>
                <td>半透明</td>
                <td>中</td>
                <td>轻微</td>
                <td>替代黑色的理想选择</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 限色调色板推荐</div>
          <p>
            初学者不要贪多。一个<b>六色限色调色板</b>足以覆盖绝大多数题材：
          </p>
          <p>
            <b>暖黄</b> New Gamboge · <b>冷红</b> Quinacridone Rose · <b>暖红</b> Burnt Sienna ·
            <b>暖蓝</b> French Ultramarine · <b>冷蓝</b> Phthalo Blue · <b>暗色</b> Burnt Umber
          </p>
          <p>
            限色调色板的最大好处是<b>色彩和谐</b>——因为所有颜色都由同一组原色混合而来，
            整幅画自然具有统一的色调倾向，不会出现"色彩打架"的问题。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.2 纸张 (Paper)</h3>
        <p className="lesson-paragraph">
          <b>纸张是水彩画最重要的材料——比颜料更重要。</b>
          好纸可以让学生颜料表现出色，但差纸会让专业颜料也无法发挥。
          选纸需要关注三个核心参数：<b>纤维材质</b>、<b>克重</b>、<b>表面纹理</b>。
        </p>

        <h4 className="lesson-h4">纤维材质：棉 vs. 木浆</h4>
        <p className="lesson-paragraph">
          <span className="term">纯棉纸<span className="term-en">100% Cotton</span></span>
          是专业水彩纸的金标准。棉纤维长而柔韧，吸水均匀，干燥时间较长，给画家更充裕的操作窗口。
          湿画法在棉纸上可以产生极为柔美的过渡。代表品牌包括 Arches、Fabriano Artistico、Saunders Waterford。
        </p>
        <p className="lesson-paragraph">
          <span className="term">木浆纸<span className="term-en">Cellulose</span></span>
          价格较低，吸水速度快，干燥也快，水痕边界更清晰。适合练习和干画法为主的风格，
          但在湿画法中操作窗口非常短，容易出现不可控的水痕。入门练习可以使用宝虹、获多福学院级等。
        </p>

        <h4 className="lesson-h4">克重 (Weight)</h4>
        <p className="lesson-paragraph">
          水彩纸的克重决定了它承受水分的能力：
        </p>
        <ul className="lesson-list">
          <li><b>190 gsm（90 lb）</b>：薄纸，大量用水时会严重起皱，必须裱纸。适合速写和练习。</li>
          <li><b>300 gsm（140 lb）</b>：最常用的标准重量。中等用水量下表现良好，四边封胶的水彩本可免裱。</li>
          <li><b>640 gsm（300 lb）</b>：厚如纸板，完全不起皱，无需裱纸。适合大幅创作和大量用水的湿画法。</li>
        </ul>

        <h4 className="lesson-h4">表面纹理 (Texture)</h4>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>纹理类型</th>
                <th>英文名</th>
                <th>表面特征</th>
                <th>适合技法</th>
                <th>适合题材</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>热压纸</td>
                <td>Hot Press (HP)</td>
                <td>光滑，几乎无纹理</td>
                <td>细节描绘、钢笔淡彩</td>
                <td>建筑、植物细节、插画</td>
              </tr>
              <tr>
                <td>冷压纸</td>
                <td>Cold Press (CP/NOT)</td>
                <td>中等纹理，略有凹凸</td>
                <td>全能型，湿画法与干画法均佳</td>
                <td>风景、静物、人物——最通用</td>
              </tr>
              <tr>
                <td>粗纹纸</td>
                <td>Rough</td>
                <td>明显的凹凸纹理</td>
                <td>枯笔、飞白、粗犷笔触</td>
                <td>岩石、海浪、印象派风格</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-warning-box">
          <p><b>⚠️ 纸张选择的常见陷阱</b></p>
          <p>
            初学者常犯的最大错误是在劣质纸上练习然后怀疑自己的技术。木浆素描纸、打印纸绝对不能用于水彩——
            它们不耐水，颜料会浮在表面或渗透不均，水痕无法控制。哪怕是练习，也请至少使用
            <b>专用水彩纸</b>（200gsm以上）。这不是浪费，而是确保你的练习有效。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.3 画笔 (Brushes)</h3>
        <p className="lesson-paragraph">
          水彩笔的核心要求是<b>含水量大</b>和<b>弹性恢复力好</b>。天然毛中，
          <b>柯林斯基貂毛</b>（Kolinsky Sable）是公认的最高标准——含水极佳、笔锋弹性好、
          聚锋能力强。合成毛技术近年进步很大，如 Da Vinci Casaneo 和 Escoda Versatil 系列
          已能接近天然毛的表现。
        </p>
        <ul className="lesson-list">
          <li><b>圆头笔 (Round)</b>：最核心的笔型。一支好的 8 号或 10 号圆头笔几乎可以完成全部工作——笔尖可画细线，笔肚可铺大面。</li>
          <li><b>平头笔 (Flat)</b>：适合建筑的直线、天空的平涂，以及利用笔角画出锐利的边缘。</li>
          <li><b>拖把笔 (Mop)</b>：极大的含水量，用于湿润大面积纸面或铺底色。松鼠毛拖把笔是首选。</li>
          <li><b>线笔 / 拉线笔 (Rigger)</b>：极细长的笔锋，用于树枝、船索、发丝等细长线条。</li>
          <li><b>排刷 / 刷子 (Hake)</b>：宽幅扁平刷，用于快速湿润整张纸面或铺大面积底色。</li>
        </ul>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 最小画笔配置</div>
          <p>
            起步阶段只需三支笔：<b>大号圆头（10-14号）</b>铺色打底、<b>中号圆头（6-8号）</b>主要描绘、
            <b>小号圆头（2-4号）</b>精细细节。一支<b>排刷</b>湿纸用。随着经验积累再逐步添加特殊笔型。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.4 调色盘布局 (Palette Setup)</h3>
        <p className="lesson-paragraph">
          专业水彩画家通常使用<b>折叠式金属调色盘</b>或<b>密封式保湿调色盘</b>。
          颜料的摆放顺序应遵循<b>色轮逻辑</b>：暖色（黄→橙→红）在一侧，冷色（蓝→绿）在另一侧，
          土色和中性色放在端部。调色盘中央的大面积混色区至少应有<b>两到三个独立的混色格</b>，
          避免频繁混色导致灰污。此外，准备两个水桶——一个涮笔、一个取净水——是保持色彩纯净的基本纪律。
        </p>

        {/* ==================== 3. 水分控制 ==================== */}
        <h2 className="lesson-section-title">三、水分控制 (Water Control) — 核心中的核心</h2>

        <p className="lesson-paragraph">
          如果说油画的核心技能是<em>色彩混合</em>，素描的核心技能是<em>观察</em>，
          那么水彩的核心技能毫无疑问是<span className="term">水分控制<span className="term-en">Water Control</span></span>。
          水彩中几乎所有的效果——柔和的过渡、锐利的边缘、斑驳的肌理——都取决于<b>纸面湿度</b>与<b>笔中水量</b>的相互关系。
        </p>

        <h3 className="lesson-subsection-title">3.1 水与颜料的比例谱</h3>
        <p className="lesson-paragraph">
          可以将水彩的水分状态想象为一个从"极干"到"极湿"的连续光谱。画家在作画过程中，
          需要在这个光谱上不断移动，每个位置都对应着不同的视觉效果：
        </p>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>状态</th>
                <th>水:颜料 比例</th>
                <th>纸面表现</th>
                <th>用途</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>枯笔 (Dry Brush)</b></td>
                <td>极少水</td>
                <td>颜料只附着在纸面凸起处，露出白纸</td>
                <td>纹理、飞白、毛发、枯草</td>
              </tr>
              <tr>
                <td><b>浓彩 (Thick / Creamy)</b></td>
                <td>牙膏/奶油状</td>
                <td>颜色浓郁，有明显笔触痕迹</td>
                <td>暗部、强调色、最后的点缀</td>
              </tr>
              <tr>
                <td><b>中等浓度 (Medium Wash)</b></td>
                <td>牛奶状</td>
                <td>流畅铺展，半透明</td>
                <td>大部分常规画面——中间调</td>
              </tr>
              <tr>
                <td><b>淡彩 (Light Wash)</b></td>
                <td>茶水状</td>
                <td>高透明度，色彩清淡</td>
                <td>天空、远景、第一遍底色</td>
              </tr>
              <tr>
                <td><b>湿画法 (Wet-in-Wet)</b></td>
                <td>纸面预先湿润</td>
                <td>颜料在湿纸上自由扩散</td>
                <td>柔和渐变、云雾、背景</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">3.2 判断纸面湿度的四个阶段</h3>
        <p className="lesson-paragraph">
          掌握水彩水分控制的关键在于学会<b>观察纸面的光泽</b>。纸面从湿到干会经历四个可辨识的阶段，
          每个阶段添加颜料会产生截然不同的效果：
        </p>
        <ol className="lesson-list">
          <li>
            <b>镜面反光 (Glossy/Flooded)</b>：纸面有明显的水层反光，像镜子一样。此时加入的颜料会大范围扩散，
            完全没有形状控制。适合画极柔和的大气背景，但颜色干后会比预期淡很多。
          </li>
          <li>
            <b>缎面光泽 (Satin/Sheen)</b>：纸面湿润但水层已薄，侧光看有柔和的光泽但非镜面。
            <b>这是湿画法的黄金时刻</b>——此时加入的颜料会适度扩散，产生柔和的边缘但仍保持一定形状。
            绝大多数湿画法的"神奇效果"都在这个阶段完成。
          </li>
          <li>
            <b>哑光 (Matte/Damp)</b>：光泽已消失，纸面仍微湿但看不出明显水分。此时加入颜料
            扩散极少，边缘较为清晰。<b>注意：这是"水花"（Bloom/Cauliflower）的高发期</b>——
            如果你的笔比纸面更湿，多余的水会向外推挤已有的色素，形成不规则的水痕边缘。
          </li>
          <li>
            <b>全干 (Bone Dry)</b>：纸面完全干燥。此时的笔触边缘锐利清晰。
            这就是干画法（Wet-on-Dry）的状态，适合叠加细节和制造硬边。
          </li>
        </ol>

        <div className="lesson-info-box">
          <p><b>核心法则：湿度匹配原则</b></p>
          <p>
            水彩的水分控制可以归结为一条简单的规则：<b>笔的湿度应当等于或小于纸面的湿度</b>。
            当笔比纸湿时，多余的水会向干燥区域流动并推挤色素，造成不可控的水痕（Bloom）。
            当笔比纸干或相当时，颜料会被纸面吸收，边缘可控。这就是为什么从湿到干的过程中
            需要不断用纸巾或布调节笔中的水分量。
          </p>
        </div>

        <h3 className="lesson-subsection-title">3.3 "水花"效果——成因与应对</h3>
        <p className="lesson-paragraph">
          <span className="term">水花<span className="term-en">Bloom / Cauliflower / Backrun</span></span>
          是水彩中最常见的"意外"之一：颜料干燥过程中，一滴含水量更高的颜料或清水渗入半干的颜料区域，
          水分子向干燥方向扩散，推动色素聚集在扩散前沿，形成类似菜花的不规则边缘。
        </p>
        <p className="lesson-paragraph">
          <b>避免水花</b>：严格遵守"笔不比纸湿"的原则。在叠色前确认底层已完全干燥或仍处于均匀的湿润状态。
          如果画面中出现了不想要的水花，<b>不要急于修复</b>——等完全干燥后再决定是否用洗色法处理。
          在半干时试图修复往往会制造更大的灾难。
        </p>
        <p className="lesson-paragraph">
          <b>利用水花</b>：水花的纹理在某些题材中恰恰是理想的效果——花瓣的边缘、云层的卷曲、
          岩石的风化纹理、抽象背景的层次感。有经验的画家会<b>主动制造</b>水花效果——
          在半干的底色上有意识地滴入清水或另一种颜色，让物理法则创造出人工无法复制的自然纹理。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 实用技巧：水分控制练习</div>
          <p>
            在一张水彩纸上画一个长条色块，然后在不同干燥阶段（镜面→缎面→哑光→全干）分别滴入一滴颜料，
            观察扩散程度的差异。反复进行这个练习直到你能凭肉眼判断纸面处于哪个阶段。
            <b>这是水彩入门阶段最有价值的单项练习</b>。
          </p>
        </div>

        {/* ==================== 4. 基本技法 ==================== */}
        <h2 className="lesson-section-title">四、基本技法 (Core Techniques)</h2>

        <p className="lesson-paragraph">
          水彩的所有复杂画法都是以下几种基本技法的组合与变体。精通这些技法就如同掌握了乐器的音阶——
          有了这些基础，才能自由地"演奏"更复杂的作品。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/watercolor_techniques.png"
            alt="六种水彩基本技法"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">六种水彩基本技法：平涂、渐变、湿画法、干画法、枯笔、罩染——掌握水分控制是关键</div>
        </div>

        <h3 className="lesson-subsection-title">4.1 平涂 (Flat Wash)</h3>
        <p className="lesson-paragraph">
          <span className="term">平涂<span className="term-en">Flat Wash</span></span>是水彩最基础的技法——
          在一个区域内均匀地铺上一层颜色，不留笔触、不出现深浅不一的条纹。
          看似简单，实则需要精确的水量控制和流畅的节奏。
        </p>
        <p className="lesson-paragraph">
          <b>步骤</b>：将画板倾斜约 15-20°。用大号笔蘸取充足的预混颜料（浓度均匀），从纸面顶端画出第一条水平笔触。
          趁底部形成的"水珠带"未干，紧接着画第二条笔触，与第一条的水珠带重叠。以此类推，
          保持节奏均匀地向下推进。最后一条笔触底部多余的水珠用干笔或纸巾吸去。
          <b>关键在于速度均匀、不回头修改</b>。
        </p>

        <h3 className="lesson-subsection-title">4.2 渐变 (Graded Wash)</h3>
        <p className="lesson-paragraph">
          <span className="term">渐变<span className="term-en">Graded Wash</span></span>是平涂的升级版——
          颜色从浓到淡（或反之）逐渐过渡。这是画天空最常用的技法：天顶深蓝，渐变至地平线处的浅蓝或暖白。
        </p>
        <p className="lesson-paragraph">
          有两种方法：一是从浓到淡，每一笔比上一笔多加一点清水稀释；二是从清水开始刷湿纸面，
          然后从一端引入颜料，让颜料在湿润的纸面上自然扩散出渐变效果。第二种方法更自然，
          但对纸面湿度判断要求更高。
        </p>

        <h3 className="lesson-subsection-title">4.3 湿画法 (Wet-in-Wet)</h3>
        <p className="lesson-paragraph">
          <span className="term">湿画法<span className="term-en">Wet-in-Wet</span></span>是将颜料加入到已经湿润的纸面或尚未干燥的底色中。
          颜料会根据纸面的湿度程度自由扩散，产生极为柔美的过渡效果——边缘模糊、颜色自然融合、
          无法产生硬边。这是水彩最具"水彩味"的技法，也是最难掌控的。
        </p>
        <p className="lesson-paragraph">
          湿画法的关键变量是<b>纸面湿度</b>和<b>颜料浓度</b>的组合。纸越湿，扩散越大；颜料越浓，
          沉积越重。大部分初学者的问题是纸面太湿（镜面状态）同时颜料太淡，结果干后几乎看不到颜色。
          <b>正确的做法是在缎面光泽阶段使用比预期浓度高一级的颜料</b>——因为湿画法干后的颜色浓度
          通常只有湿润时的 50-60%。
        </p>

        <h3 className="lesson-subsection-title">4.4 干画法 (Wet-on-Dry)</h3>
        <p className="lesson-paragraph">
          <span className="term">干画法<span className="term-en">Wet-on-Dry</span></span>是将湿润的颜料涂在完全干燥的纸面或底色上。
          这会产生清晰、锐利的边缘。它是水彩中最可控的技法——效果高度可预测，
          笔触的形状基本就是最终的形状。
        </p>
        <p className="lesson-paragraph">
          干画法是叠色/罩染的基础。每一层颜色完全干燥后再加下一层，通过层层叠加建立深度和丰富感。
          注意：水彩的透明叠加遵循<b>减法混色</b>——每叠一层都会变暗变灰。
          因此通常<b>三层是上限</b>，超过三层颜色容易变得浑浊、失去透明感。
        </p>

        <h3 className="lesson-subsection-title">4.5 枯笔 (Dry Brush)</h3>
        <p className="lesson-paragraph">
          <span className="term">枯笔<span className="term-en">Dry Brush</span></span>是笔中含极少水分和颜料，
          快速擦过纸面，使颜料只附着在纸面凸起的纹理处，露出下方的白纸或底色，
          产生类似"飞白"的断续纹理。在粗纹纸（Rough）上效果最为显著。
        </p>
        <p className="lesson-paragraph">
          枯笔常用于：波光粼粼的水面、粗糙的树皮、老旧的砖墙、草地的纹理。
          安德鲁·怀斯将枯笔发展到了极致——他的人物画中，皮肤的每一个毛孔、
          织物的每一根纤维都用精细的枯笔层层叠加而成。
        </p>

        <h3 className="lesson-subsection-title">4.6 罩染 / 叠加 (Glazing)</h3>
        <p className="lesson-paragraph">
          <span className="term">罩染<span className="term-en">Glazing</span></span>是在完全干燥的底色上叠加一层透明的薄彩。
          底色与覆盖色在视觉上产生<b>光学混合</b>——两种颜色并未在调色盘上物理混合，
          而是在观者眼中叠加混合。这种混色方式比物理混色产生的色彩更加清透、明亮。
        </p>
        <p className="lesson-paragraph">
          罩染的关键：使用<b>透明度高</b>的颜料、确保底层<b>彻底干燥</b>、
          下笔果断<b>不要来回涂抹</b>（否则会扰动底层颜料导致浑浊）。
          一笔覆盖，不要犹豫。如果使用着色色（Staining），底层即使被刷过也不会被洗掉。
        </p>

        <h3 className="lesson-subsection-title">4.7 洗色 / 提色 (Lifting)</h3>
        <p className="lesson-paragraph">
          <span className="term">洗色<span className="term-en">Lifting</span></span>是用湿润的笔、海绵或纸巾
          提起已干燥的颜料，使区域变亮。这是水彩中少有的"减法"操作。
          效果取决于颜料的着色力——非着色色（如 Cobalt Blue、Raw Sienna）可以洗得很干净，
          而着色色（如 Phthalo Blue）几乎无法完全去除。
        </p>
        <p className="lesson-paragraph">
          常见用法：提亮云层的亮边、在暗色头发中洗出高光、修正过深的阴影。
          技巧是用干净的湿笔轻轻擦拭目标区域，然后立即用干纸巾按压吸走溶解的颜料。
          <b>注意不要过度摩擦纸面</b>——反复擦拭会损伤纸面纤维，
          使该区域在后续上色时吸色不均、产生深色斑点。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>技法</th>
                <th>难度</th>
                <th>可控程度</th>
                <th>边缘特征</th>
                <th>典型用途</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>平涂 (Flat Wash)</td>
                <td>★★☆☆☆</td>
                <td>高</td>
                <td>均匀硬边</td>
                <td>天空、背景底色、平面色块</td>
              </tr>
              <tr>
                <td>渐变 (Graded Wash)</td>
                <td>★★★☆☆</td>
                <td>中高</td>
                <td>柔和过渡</td>
                <td>天空、圆柱体明暗、日落</td>
              </tr>
              <tr>
                <td>湿画法 (Wet-in-Wet)</td>
                <td>★★★★☆</td>
                <td>低</td>
                <td>模糊/自然融合</td>
                <td>云雾、倒影、花卉、背景</td>
              </tr>
              <tr>
                <td>干画法 (Wet-on-Dry)</td>
                <td>★★☆☆☆</td>
                <td>很高</td>
                <td>锐利硬边</td>
                <td>细节、叠色、建筑线条</td>
              </tr>
              <tr>
                <td>枯笔 (Dry Brush)</td>
                <td>★★★☆☆</td>
                <td>中</td>
                <td>断续/飞白</td>
                <td>纹理、草地、水面反光</td>
              </tr>
              <tr>
                <td>罩染 (Glazing)</td>
                <td>★★★★☆</td>
                <td>中高</td>
                <td>取决于底层</td>
                <td>调整色温、增加深度、统一色调</td>
              </tr>
              <tr>
                <td>洗色 (Lifting)</td>
                <td>★★★☆☆</td>
                <td>中低</td>
                <td>柔和亮边</td>
                <td>云层亮边、高光恢复、修正</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 5. 留白技法 ==================== */}
        <h2 className="lesson-section-title">五、留白技法 (Preserving Whites)</h2>

        <p className="lesson-paragraph">
          <b>白色是水彩画中最珍贵的"颜色"，因为它一旦失去就很难找回。</b>
          油画家可以用白色颜料覆盖出高光，但水彩的白色来自纸面——被颜料覆盖的白纸就再也不是白色了。
          因此，<span className="term">留白<span className="term-en">Preserving Whites</span></span>
          是水彩画家必须提前规划、贯穿全程的重要技能。
        </p>

        <h3 className="lesson-subsection-title">5.1 自然留白：绕过去画 (Painting Around)</h3>
        <p className="lesson-paragraph">
          最传统也最考验功力的留白方法——在画色块时小心翼翼地绕过需要留白的区域，
          让白纸自然暴露。这需要精确的笔触控制和对形状的清晰预判。
          英国传统水彩画派尤其推崇这种"纯正"的留白方式。
        </p>
        <p className="lesson-paragraph">
          自然留白最适合<b>大面积的亮部区域</b>——如天空中的白云、逆光中的建筑轮廓、
          水面上的反光带。对于极细小的高光点（如眼睛的反光），自然留白的难度极高，
          可能需要借助遮挡工具。
        </p>

        <h3 className="lesson-subsection-title">5.2 留白胶 (Masking Fluid)</h3>
        <p className="lesson-paragraph">
          <span className="term">留白胶<span className="term-en">Masking Fluid / Frisket</span></span>
          是一种液态橡胶，涂在纸面上形成防水薄膜。在其上方涂色后，待颜料干燥，
          再将留白胶搓掉，露出下面未被颜料覆盖的白纸。
        </p>
        <ul className="lesson-list">
          <li><b>使用要点</b>：纸面必须完全干燥时涂留白胶；使用旧笔或硅胶笔头涂抹（留白胶会毁掉好笔）；涂前可在笔上沾少许肥皂水以便清洗。</li>
          <li><b>揭除时机</b>：等颜料完全干燥后再揭。过早揭除会导致颜料渗入。</li>
          <li><b>注意事项</b>：留白胶不宜在纸上停留超过24小时，否则可能与纸面粘连、损伤纸面。在热压光面纸上效果最干净。</li>
        </ul>

        <h3 className="lesson-subsection-title">5.3 蜡笔抗拒 (Wax Resist)</h3>
        <p className="lesson-paragraph">
          用白色蜡笔、油画棒或普通蜡烛在纸面上画出需要留白的区域。蜡的疏水性会排斥水彩颜料，
          产生有趣的<b>飞白纹理</b>。与留白胶的"干净"留白不同，蜡笔抗拒的效果更加粗犷、
          有肌理感，特别适合表现波光、老墙、雪花等主题。
          <b>注意：蜡笔一旦涂上就无法去除</b>，因此需要谨慎使用。
        </p>

        <h3 className="lesson-subsection-title">5.4 白色水粉的"挽救" (White Gouache)</h3>
        <p className="lesson-paragraph">
          当留白区域被意外覆盖，或需要在暗色上添加细小的亮光（如雨丝、星光、水花），
          可以用<b>白色不透明水粉</b>（White Gouache）或<b>白色丙烯</b>覆盖。
          水彩纯粹主义者将此视为"作弊"，但在实际创作中，这是非常实用的补救手段。
        </p>
        <p className="lesson-paragraph">
          需要注意的是，水粉的白与纸面的白在质感上有微妙的差异——水粉白略显"粉气"，
          在旁边的透明水彩衬托下可能显得不自然。<b>少量、精准地使用</b>是关键，
          不宜大面积涂抹。
        </p>

        <h3 className="lesson-subsection-title">5.5 明度草稿的重要性 (Value Sketch)</h3>
        <p className="lesson-paragraph">
          因为留白必须提前规划，水彩画家在正式作画之前几乎都会做一个小幅的
          <span className="term">明度草稿<span className="term-en">Value Sketch / Thumbnail</span></span>——
          用铅笔或灰色马克笔快速画出画面的<b>明暗分布</b>，确定哪些区域是白色（纸面），
          哪些是中间调，哪些是暗部。
        </p>
        <p className="lesson-paragraph">
          一个好的明度草稿只需要<b>3-5 个明度层级</b>，花费 3-5 分钟。
          它的作用不是画一张缩小版的成品，而是帮你<b>在下笔之前想清楚最关键的决策</b>：
          光源方向、主要留白位置、最深的暗部在哪里、画面的大结构。
          很多水彩画的失败可以追溯到"没做明度草稿就直接开画"。
        </p>

        <div className="lesson-warning-box">
          <p><b>⚠️ 水彩画家的第一纪律</b></p>
          <p>
            在拿起水彩笔之前，先问自己三个问题：<b>1) 光从哪里来？2) 最亮的白在哪里？3) 最暗的暗在哪里？</b>
            如果这三个问题没有明确答案，请先画一个明度草稿。
          </p>
        </div>

        {/* ==================== 6. 特殊效果 ==================== */}
        <h2 className="lesson-section-title">六、特殊效果 (Special Effects)</h2>

        <p className="lesson-paragraph">
          水彩除了基本技法外，还有许多利用材料物理特性产生的特殊效果。
          这些效果在正确使用时能为画面增添独特的表现力，但需要注意<b>节制</b>——
          特殊效果是调味料，不是主菜。
        </p>

        <h3 className="lesson-subsection-title">6.1 撒盐 (Salt Texture)</h3>
        <p className="lesson-paragraph">
          在湿润的颜料上撒上食盐（粗盐效果更大，细盐效果更精致），盐粒会吸收周围的水分，
          将色素推向盐粒周围，形成类似雪花或星点的<b>放射状纹理</b>。效果取决于：
          撒盐时颜料的湿度（缎面光泽最佳）、盐的粗细、颜料的浓度。
          <b>必须等完全干燥后才能刷掉盐粒</b>，过早刷掉会毁掉效果。
          适合表现：星空、雪景、花岗岩纹理、抽象背景。
        </p>

        <h3 className="lesson-subsection-title">6.2 弹色 / 溅色 (Spattering)</h3>
        <p className="lesson-paragraph">
          用牙刷或硬毛笔蘸取颜料，用手指弹拨毛面使颜料以细小液滴飞溅到纸面上。
          产生随机散布的细点纹理。可以在干纸上溅（清晰圆点）或湿纸上溅（模糊扩散点）。
          适合表现：沙滩、碎石、秋天的落叶、溅起的水花。
          <b>注意用纸或留白胶遮挡不需要溅色的区域</b>。
        </p>

        <h3 className="lesson-subsection-title">6.3 刮擦 (Scratching / Scraping)</h3>
        <p className="lesson-paragraph">
          在颜料<b>未干时</b>用笔杆、调色刀或信用卡刮擦纸面，将色素从刮痕处推开，
          露出下方的白纸或底色，形成清晰的线条。适合表现：树枝、草叶、毛发、船的桅杆。
          在颜料完全干燥后也可以用刀片轻轻刮去表面颜料露出白纸，但这会永久损伤纸面，
          是一种不可逆的操作。
        </p>

        <h3 className="lesson-subsection-title">6.4 保鲜膜压纹 (Plastic Wrap Texture)</h3>
        <p className="lesson-paragraph">
          在湿润的颜料上覆盖揉皱的保鲜膜，保鲜膜的褶皱会引导颜料在其下方重新分布。
          等颜料完全干燥后揭开保鲜膜，纸面上会出现类似<b>大理石或冰裂</b>的纹理。
          适合表现：岩石肌理、冰面、抽象背景。
          保鲜膜铺设的松紧程度决定了纹理的粗细——越紧密褶皱越细。
        </p>

        <h3 className="lesson-subsection-title">6.5 酒精滴落 (Alcohol Drops)</h3>
        <p className="lesson-paragraph">
          在湿润的颜料上滴入少量酒精（异丙醇），酒精会排斥水性颜料，
          在滴落处形成<b>圆形的浅色光斑</b>，边缘有深色的色素聚集。
          效果类似水花但更规则、更圆润。适合表现：散景光斑（Bokeh）、气泡、微观世界。
        </p>

        <h3 className="lesson-subsection-title">6.6 湿边渗透 (Wet Edge Bleeding)</h3>
        <p className="lesson-paragraph">
          在两个相邻的色块之间，趁它们的边缘还都湿润时让颜色自然渗透融合，
          产生自然而非人工的色彩过渡。这是湿画法的一种精确应用——不是整张纸都湿，
          而是只让特定的<b>边缘接触处</b>产生融合。适合表现：山体的色彩过渡、
          肤色中的冷暖变化、花瓣之间的颜色渗透。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 特殊效果的使用原则</div>
          <p>
            每种特殊效果都应该<b>先在废纸上反复实验</b>，确认你能稳定重现效果后，
            再应用到正式作品中。同一幅画中不宜使用超过 1-2 种特殊效果——
            太多特殊效果会让画面看起来像技法展示而非艺术创作。
            <b>最好的特殊效果是让观者看不出这是"效果"，而以为是画家笔下自然的表现。</b>
          </p>
        </div>

        {/* ==================== 7. 常见问题 ==================== */}
        <h2 className="lesson-section-title">七、水彩的常见问题 (Common Pitfalls)</h2>

        <p className="lesson-paragraph">
          水彩学习中有几个反复出现的陷阱，几乎每个初学者都会经历。
          认识这些问题并理解其成因，是避免走弯路的第一步。
        </p>

        <h3 className="lesson-subsection-title">7.1 过度加工——"脏色" (Overworking / Muddy Colors)</h3>
        <p className="lesson-paragraph">
          水彩最常见的失败原因。画家反复在同一区域上色、修改，导致颜料层叠加过多，
          光线无法有效穿透和反射，色彩变得浑浊灰暗——俗称<b>"画脏了"</b>。
          原因通常是：缺少预先规划导致频繁修改；对颜色不够自信导致反复叠加；
          没有等底层完全干燥就叠色导致底层颜料被搅动。
        </p>
        <p className="lesson-paragraph">
          <b>解决方案</b>：做明度草稿提前规划、培养"一笔到位"的果断性、
          限制叠加层数（通常三层以内）、混色时不超过三种颜料。
          记住水彩的格言：<b>"Less is more"（少即是多）</b>。
        </p>

        <h3 className="lesson-subsection-title">7.2 不敢画深——"水"感过重 (Afraid of Going Dark)</h3>
        <p className="lesson-paragraph">
          初学者常常害怕画深色——因为水彩的不可逆性让人担心"画过头了无法回退"。
          结果整幅画的明度范围被压缩在浅灰到中灰之间，缺乏<b>明度对比</b>，
          画面显得寡淡无力、没有视觉冲击力。
        </p>
        <p className="lesson-paragraph">
          <b>解决方案</b>：水彩颜料干后颜色会变淡约 20-30%（部分颜料甚至40%），
          所以你涂色时觉得"够深了"的颜色，干后往往不够深。有意识地将暗部画到
          让你<b>略感不安</b>的深度——那可能恰好是正确的深度。
          练习阶段可以专门做一张<b>全明度阶梯</b>测试，从最淡到最浓，
          了解每种颜料湿润和干燥后的明度差异。
        </p>

        <h3 className="lesson-subsection-title">7.3 水分控制不足 (Inadequate Water Control)</h3>
        <p className="lesson-paragraph">
          表现为：不该出水花的地方出了水花，该柔和的边缘太硬，该清晰的边缘太糊。
          根本原因是对纸面湿度状态的判断不准确，以及缺乏调节笔中水量的习惯。
        </p>
        <p className="lesson-paragraph">
          <b>解决方案</b>：养成在每次蘸取颜料后、下笔前，先在调色盘边缘或废纸上
          试一下笔的"轻重"的习惯。手边始终备一块干净的纸巾或棉布，
          用于在需要时吸去笔中多余的水分。<b>反复进行3.2节描述的湿度阶段观察练习</b>。
        </p>

        <h3 className="lesson-subsection-title">7.4 节奏失控——太快或太慢 (Pacing Issues)</h3>
        <p className="lesson-paragraph">
          <b>太慢</b>：平涂或渐变时犹豫不决，导致前面的笔触已经开始干燥，
          后续的笔触无法与之无缝衔接，出现"条纹"。
          <b>太快</b>：湿画法时不等纸面达到理想的湿度状态就急于加色，
          或者在需要等待干燥时缺乏耐心。
        </p>
        <p className="lesson-paragraph">
          水彩的节奏是一种<b>"慢-快-慢"</b>的循环：慢慢地准备（调色、判断湿度），
          果断地执行（下笔不犹豫），然后耐心地等待（让水和颜料自然完成工作）。
          这种节奏感需要在大量实践中培养。
        </p>

        <h3 className="lesson-subsection-title">7.5 错误的纸张选择 (Wrong Paper Choice)</h3>
        <p className="lesson-paragraph">
          在不适合的纸上作画会让一切技法练习事倍功半：太薄的纸起皱变形，
          太光滑的纸颜料浮在表面，木浆纸吸水太快导致湿画法窗口期极短。
          <b>升级纸张是水彩进阶中回报率最高的投资</b>。
        </p>

        <div className="lesson-info-box">
          <p><b>自我诊断清单</b></p>
          <p>当一幅水彩画"不对劲"时，按以下顺序排查：</p>
          <p>
            1. <b>纸张</b>：是否使用了合适的水彩纸？<br />
            2. <b>水分</b>：是否在正确的湿度状态下操作？<br />
            3. <b>层次</b>：是否叠加了太多层？<br />
            4. <b>混色</b>：调色盘上的颜色是否已经变灰？<br />
            5. <b>留白</b>：是否保留了足够的白色和亮部？
          </p>
        </div>

        {/* ==================== 8. 水彩大师赏析 ==================== */}
        <h2 className="lesson-section-title">八、水彩大师赏析 (Master Studies)</h2>

        <p className="lesson-paragraph">
          学习水彩不仅需要技术练习，更需要<b>大量观看大师作品</b>。
          以下几位画家代表了水彩艺术不同方向的巅峰，仔细研究他们的作品能帮助你建立高标准的审美框架。
        </p>

        <h3 className="lesson-subsection-title">8.1 J.M.W. 透纳 (J.M.W. Turner, 1775-1851)</h3>
        <p className="lesson-paragraph">
          透纳是水彩史上最重要的里程碑式人物。他将水彩从英国绅士的旅行速写工具提升到了
          与油画同等的艺术地位。透纳的水彩以<b>大气的光感</b>和<b>大胆的虚化</b>著称——
          他经常用大量的水让颜色在纸上自由流动，捕捉日出、暴风雨、雾气中那些稍纵即逝的光影瞬间。
          在他的晚期作品中，形体几乎完全溶解在光与色的交响中，预示了半个世纪后的印象派。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F9%2F95%2FTurner_-_The_Blue_Rigi%252C_Sunrise.jpg%2F1280px-Turner_-_The_Blue_Rigi%252C_Sunrise.jpg"
            alt="透纳《蓝色里基山：日出》水彩画"
          />
          <div className="artwork-caption">
            <div className="artwork-title">蓝色里基山：日出 (The Blue Rigi, Sunrise)</div>
            <div className="artwork-meta">J.M.W. Turner · 1842 · 水彩纸本 · 泰特美术馆</div>
            <div className="artwork-description">
              透纳的典型水彩杰作。整幅画以湿画法为主体，山体与天空的边界在水雾中自然融合。
              注意他如何用极少的笔触暗示出清晨湖面的宁静——大面积的留白与极淡的蓝紫色渐变
              构成了整幅画的主体。颜料的用量极克制，但光的感觉无比真实。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.2 约翰·辛格·萨金特 (John Singer Sargent, 1856-1925)</h3>
        <p className="lesson-paragraph">
          萨金特以油画肖像闻名于世，但他的水彩作品同样令人叹服——甚至有评论家认为
          他的水彩比油画更能展现其天才。萨金特的水彩风格是<b>极致的"一笔到位"</b>——
          每个色块看似随意地一挥而就，但形状、色彩、明度全都精准无比。
          他几乎不做修改，也极少使用罩染叠加，画面的生动感来自于<b>果断的笔触</b>与
          <b>精准的第一印象捕捉</b>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F0%2F08%2FJohn_Singer_Sargent_-_The_Fountain%252C_Villa_Torlonia%252C_Frascati%252C_Italy_-_Google_Art_Project.jpg%2F1280px-John_Singer_Sargent_-_The_Fountain%252C_Villa_Torlonia%252C_Frascati%252C_Italy_-_Google_Art_Project.jpg"
            alt="萨金特《托洛尼亚别墅的喷泉》水彩画"
          />
          <div className="artwork-caption">
            <div className="artwork-title">托洛尼亚别墅的喷泉 (The Fountain, Villa Torlonia, Frascati)</div>
            <div className="artwork-meta">John Singer Sargent · 1907 · 水彩纸本 · 芝加哥艺术博物馆</div>
            <div className="artwork-description">
              萨金特水彩的典范——注意阳光透过树叶在喷泉和地面上投射的斑驳光影。
              每一片叶子的光影都是用一两笔直接完成，没有任何修饰或犹豫的痕迹。
              暗部的深色果断有力，亮部的留白大胆精准。这种"举重若轻"的自信正是萨金特风格的精髓。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.3 温斯洛·霍默 (Winslow Homer, 1836-1910)</h3>
        <p className="lesson-paragraph">
          霍默是美国水彩画的巅峰代表。与欧洲画家偏爱的柔和题材不同，霍默的水彩充满了
          <b>力量感</b>和<b>戏剧性</b>——大西洋的巨浪、加勒比海的烈日、猎人与荒野的较量。
          他的用色极为大胆，暗部敢于使用深到近乎黑色的色调，与明亮的高光形成强烈对比。
          霍默证明了水彩不仅能画轻柔的风景，同样能表现自然的雄浑与力量。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fb%2Fb8%2FWinslow_Homer_-_Sloop%252C_Nassau.jpg%2F1280px-Winslow_Homer_-_Sloop%252C_Nassau.jpg"
            alt="霍默《拿骚的单桅帆船》水彩画"
          />
          <div className="artwork-caption">
            <div className="artwork-title">拿骚的单桅帆船 (Sloop, Nassau)</div>
            <div className="artwork-meta">Winslow Homer · 1899 · 水彩纸本 · 大都会艺术博物馆</div>
            <div className="artwork-description">
              霍默晚年在巴哈马创作的经典水彩。透明的加勒比海水用湿画法表现得淋漓尽致——
              你几乎可以感受到水的深度和透明度。天空与大海的蓝形成微妙的冷暖对比，
              小船和人物用精练的几笔就传达出了动态和体量。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.4 安德鲁·怀斯 (Andrew Wyeth, 1917-2009)</h3>
        <p className="lesson-paragraph">
          怀斯代表了水彩的另一个极端——极致的<span className="term">枯笔写实主义<span className="term-en">Drybrush Realism</span></span>。
          他用极少水量的笔触层层叠加，创造出几乎像照片般精细的质感表现。
          枯木的纹理、老人皮肤上的皱纹、冬日枯草的每一根纤维，都在他的笔下纤毫毕现。
          怀斯证明了水彩同样可以做到极致的精细写实——只要你有足够的耐心和对材料的深刻理解。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F3%2F30%2FAndrew_Wyeth_-_Christina%2527s_World.jpg"
            alt="怀斯《克里斯蒂娜的世界》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">克里斯蒂娜的世界 (Christina's World)</div>
            <div className="artwork-meta">Andrew Wyeth · 1948 · 蛋彩画板 · 纽约现代艺术博物馆</div>
            <div className="artwork-description">
              虽然这幅最著名的作品使用蛋彩而非水彩，但它代表了怀斯枯笔技法的美学追求——
              前景草地中每一根草都用精细的枯笔一根根画出。怀斯的水彩作品采用同样的方法论，
              以极大的耐心用细密的枯笔笔触叠加出惊人的写实质感。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.5 吴冠中 (Wu Guanzhong, 1919-2010)</h3>
        <p className="lesson-paragraph">
          吴冠中是将<b>中国水墨精神</b>与<b>西方水彩色彩</b>融为一体的伟大探索者。
          他的作品既有水墨画的写意与留白，又有水彩画的色彩丰富与光感。
          江南水乡的白墙灰瓦、春天的嫩柳与桃花、抽象的线条与色块——
          吴冠中创造了一种独特的"水彩水墨"语言，在东西方艺术之间架起了桥梁。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2F8%2F8c%2FWu_Guanzhong_Erta.jpg"
            alt="吴冠中水彩作品"
          />
          <div className="artwork-caption">
            <div className="artwork-title">双燕</div>
            <div className="artwork-meta">吴冠中 · 水墨设色 · 中国美术馆</div>
            <div className="artwork-description">
              吴冠中标志性的江南水乡题材。黑白灰的水墨基调中点缀着鲜明的色彩——
              这种"以少胜多"的用色哲学深受东方美学影响。大面积的留白暗示了天空和水面的空间，
              几何化的建筑形体展示了他对西方形式构成的理解，东西方美学在此完美融合。
            </div>
          </div>
        </div>

        <blockquote className="lesson-quote">
          <p>笔墨等于零。脱离了画面效果的孤立笔墨其价值等于零。</p>
          <div className="lesson-quote-source">—— 吴冠中</div>
        </blockquote>

        {/* ==================== 9. 从练习到创作 ==================== */}
        <h2 className="lesson-section-title">九、从练习到创作 (From Practice to Creation)</h2>

        <p className="lesson-paragraph">
          水彩的学习曲线前期较陡——它不像铅笔素描那样可以随时擦改，
          也不像油画那样可以层层覆盖。但一旦度过了最初的"水分控制焦虑期"，
          水彩会成为你最快速、最便携、最令人愉悦的创作媒介。以下是一条经过验证的学习路径。
        </p>

        <h3 className="lesson-subsection-title">9.1 从单色明度习作开始</h3>
        <p className="lesson-paragraph">
          用<b>单一颜色</b>（推荐 Burnt Sienna、Payne's Gray 或 Sepia）画明度习作，
          排除色彩的干扰，专注于<b>水分控制</b>和<b>明暗关系</b>。
          选择简单的题材——一个苹果、一个杯子、一朵云——用3-5个明度层次完成。
          单色练习能让你建立对颜料浓度与干湿变化的直觉。
        </p>
        <ul className="lesson-list">
          <li><b>第一周</b>：反复练习平涂和渐变，直到可以画出均匀无条纹的色块。</li>
          <li><b>第二周</b>：在干纸上画简单的几何体明暗（球体、方块、圆柱），练习硬边叠色。</li>
          <li><b>第三周</b>：开始尝试湿画法——画天空、背景的柔和渐变，感受水的流动。</li>
          <li><b>第四周</b>：将干画法和湿画法结合，完成一幅完整的单色小品。</li>
        </ul>

        <h3 className="lesson-subsection-title">9.2 渐进式技法升级</h3>
        <p className="lesson-paragraph">
          掌握单色练习后，按以下顺序逐步引入更多技法和色彩：
        </p>
        <ol className="lesson-list">
          <li><b>限色双色</b>：用一暖一冷两种颜色（如 Burnt Sienna + Ultramarine Blue）画完整的画面。两色混合可以产生灰色和棕色，足以表现丰富的色调变化。</li>
          <li><b>三原色练习</b>：用一红一黄一蓝三色，学习在调色盘上混合出所有需要的颜色。</li>
          <li><b>限色六色</b>：在三原色基础上，每个原色增加一个冷暖对应色（如暖蓝+冷蓝），扩大色域范围。</li>
          <li><b>完整调色盘</b>：逐步根据需要添加特殊色（如特定的土色、特殊效果色），但始终保持对色彩和谐的关注。</li>
        </ol>

        <h3 className="lesson-subsection-title">9.3 水彩日志 (Watercolor Journal)</h3>
        <p className="lesson-paragraph">
          准备一本<b>便携式水彩速写本</b>（如 Hahnemühle、Stillman & Birn 等品牌），
          养成日常记录的习惯。水彩日志的内容可以是：
        </p>
        <ul className="lesson-list">
          <li>咖啡馆里随手画的一杯拿铁。</li>
          <li>窗外天空的色彩记录——用色名和小色块标注。</li>
          <li>旅行中的建筑速写——用钢笔线稿加水彩淡彩。</li>
          <li>混色实验：记录不同颜料组合的结果。</li>
          <li>大师临摹的小缩略图和心得笔记。</li>
        </ul>
        <p className="lesson-paragraph">
          水彩日志的目的不是创作"完成品"，而是<b>降低心理门槛，增加练习频率</b>。
          比起一个月画一张大作，每天画一个10分钟的小速写进步会快得多。
        </p>

        <h3 className="lesson-subsection-title">9.4 二十分钟水彩速写训练 (The 20-Minute Discipline)</h3>
        <p className="lesson-paragraph">
          给自己设定<b>严格的20分钟时限</b>完成一幅水彩速写。这个练习的价值在于：
        </p>
        <ul className="lesson-list">
          <li><b>逼迫简化</b>：20分钟内不可能画出所有细节，你被迫学会抓住最核心的形状和色彩关系。</li>
          <li><b>培养果断</b>：没有时间犹豫和反复修改，你必须做出快速的判断和果断的用笔。</li>
          <li><b>避免过度加工</b>：时间到了就停——这常常导致画面保持着一种未完成的新鲜感，恰恰是水彩最动人的品质。</li>
          <li><b>积累经验</b>：20分钟的速写可以每天做，一个月就是30幅——这种高频率的练习比偶尔画一张大画有效得多。</li>
        </ul>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 20分钟速写的时间分配建议</div>
          <p>
            <b>0-3分钟</b>：观察、构思、用铅笔轻轻勾勒主要轮廓和留白区域。<br />
            <b>3-8分钟</b>：铺大色块——天空、背景、最大面积的色彩区域。趁湿接湿完成主要的色彩关系。<br />
            <b>8-15分钟</b>：等底色略干，开始叠加中间调和暗部，建立形体和空间。<br />
            <b>15-20分钟</b>：最后的细节和点缀——最深的暗色、最精准的边缘、最小的高光。<br />
            <b>时间到即停笔</b>。
          </p>
        </div>

        <blockquote className="lesson-quote">
          <p>
            一幅水彩画的魅力，往往不在于画家画了什么，而在于画家有勇气不画什么。
            最高明的水彩是那些恰好在"还不够"和"已经太多"之间停住的作品。
          </p>
          <div className="lesson-quote-source">—— 阿尔瓦罗·卡斯塔涅 (Alvaro Castagnet)</div>
        </blockquote>

        <div className="lesson-info-box">
          <p><b>本章小结</b></p>
          <p>
            水彩是一门关于<b>水</b>、<b>光</b>和<b>克制</b>的艺术。它的核心技能不是精细的笔触或华丽的色彩，
            而是对<b>水分的掌控</b>、对<b>留白的规划</b>、以及<b>适时停手的判断力</b>。
            从单色明度练习开始，循序渐进地掌握基本技法；通过水彩日志和20分钟速写保持高频率的练习；
            大量观摩大师作品建立审美标准。当你能够自如地控制水分、果断地落笔、并在恰到好处的时刻停手时——
            你就已经掌握了水彩的精髓。
          </p>
        </div>

      </div>
    </div>
  );
};
