import React from 'react';
import { ArtworkImage } from './ArtworkImage';

/**
 * Chapter 16 — 中国美术史 (History of Chinese Art)
 *
 * A monumental chapter spanning over 3000 years of Chinese art history,
 * from Neolithic painted pottery through the modern era. Covers every
 * major dynasty, school, and master — Gu Kaizhi, Xie He's Six Laws,
 * the Tang golden age, Song landscape painting, Yuan literati revolution,
 * Ming-Qing schools, and modern transformations. This is the most
 * comprehensive single chapter in the entire course.
 */
export const ChineseArtHistoryLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">中国美术史</h1>
        <div className="lesson-title-en">
          History of Chinese Art — Three Millennia of Brush, Ink, and Spirit
        </div>

        <p className="lesson-paragraph">
          中国美术史是人类文明中<b>延续时间最长、体系最完整</b>的艺术传统之一。从新石器时代
          仰韶文化的彩陶纹饰，到21世纪当代艺术家的水墨实验，这条绵延五千余年的艺术长河
          从未断流。它不像西方艺术史那样以"革命"和"断裂"为节奏，而是以一种
          <b>层累叠加、推陈出新</b>的方式持续生长——每一个时代都在前代的基础上增添新的
          层次，而古老的传统从未被彻底抛弃。理解中国美术史，就是理解中国文化精神的
          一把钥匙。
        </p>

        <blockquote className="lesson-quote">
          <p>笔墨当随时代。</p>
          <div className="lesson-quote-source">—— 石涛（清初），《苦瓜和尚画语录》</div>
        </blockquote>

        <div className="lesson-info-box">
          <p>
            <b>本章导读：</b>中国美术史的展开有三条核心线索：一是<b>宫廷画</b>（院体画）
            代表的精工传统，二是<b>文人画</b>（士大夫画）代表的写意传统，三是<b>民间美术</b>
            代表的通俗传统。三条线索时而平行、时而交织、时而碰撞，共同编织出中国美术
            丰富多彩的面貌。本章将按时间顺序，从先秦一路讲到当代，既关注具体的画家与
            作品，也关注背后的美学思想与社会语境。
          </p>
        </div>

        {/* ================================================================
            SECTION 1 — 先秦至汉 (~5000 BC - 220 AD)
            ================================================================ */}
        <h2 className="lesson-section-title">一、先秦至汉——中国美术的源流</h2>

        <h3 className="lesson-subsection-title">1.1 新石器时代彩陶：最早的绘画意识</h3>
        <p className="lesson-paragraph">
          中国美术的起点可以追溯到距今约七千年的
          <span className="term">仰韶文化<span className="term-en">Yangshao Culture</span></span>
          彩陶。仰韶文化分布于黄河中游地区，其代表性遗存——半坡类型和庙底沟类型的彩陶，
          展现了新石器时代先民惊人的造型能力和审美意识。半坡彩陶上的<b>人面鱼纹</b>，
          以简洁的几何化手法将人面与鱼形融为一体，可能与原始巫术或图腾崇拜有关。
          庙底沟类型的彩陶则以<b>旋涡纹、花瓣纹</b>为主，线条流畅奔放，已具有明显的
          装饰意识。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F40%2FHuman_face_fish_design_colored_pottery_basin.jpg%2F800px-Human_face_fish_design_colored_pottery_basin.jpg"
            alt="仰韶文化人面鱼纹彩陶盆"
          />
          <div className="artwork-caption">
            <div className="artwork-title">人面鱼纹彩陶盆</div>
            <div className="artwork-meta">仰韶文化半坡类型 · 约公元前5000-4000年 · 彩绘陶器 · 中国国家博物馆</div>
            <div className="artwork-description">
              新石器时代最具标志性的彩陶纹饰。人面圆目、三角鼻，口部两侧各衔一鱼，
              头顶有三角形发饰。整体造型高度概括、对称而富有神秘感，
              被认为可能与原始渔猎社会的图腾崇拜相关。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          值得注意的是，彩陶艺术并非单纯的"装饰"。它的纹样从具象的鱼、蛙、鸟逐渐演化为
          抽象的几何纹，这一过程本身就是人类<b>抽象思维能力</b>发展的视觉记录。考古学家发现，
          从半坡类型的写实鱼纹到庙底沟类型的抽象化变体，存在一条清晰的演化序列——
          这可能是中国艺术史上最早的"写实到写意"的转变。
        </p>

        <h3 className="lesson-subsection-title">1.2 战国楚帛画与漆画</h3>
        <p className="lesson-paragraph">
          中国最早的独立绘画作品出现在战国时期的楚国。1949年在湖南长沙陈家大山出土的
          <span className="term">《人物龙凤图》<span className="term-en">Painting of Figure, Dragon, and Phoenix</span></span>
          帛画（约公元前4-3世纪），以毛笔墨线在丝帛上绘制一位侧面站立的贵族女性，
          头顶有凤鸟和龙的形象。线条以流畅的弧线为主，人物呈侧面剪影式造型，
          已经展现出中国绘画<b>以线造型</b>的基本特征。
        </p>
        <p className="lesson-paragraph">
          同时期的楚国漆器也达到了极高的艺术水准。漆器上常见的云气纹、神兽纹以自由奔放的
          曲线构成，色彩以红、黑为主，体现了楚文化浪漫神秘的审美趣味。这种充满想象力的
          装饰风格，与北方中原文化的端庄严整形成了鲜明对比。
        </p>

        <h3 className="lesson-subsection-title">1.3 汉代：画像石、画像砖与马王堆帛画</h3>
        <p className="lesson-paragraph">
          汉代（公元前206年–公元220年）是中国美术第一个全面繁荣的时期。统一的帝国、
          繁荣的经济和厚葬的风俗共同催生了大量墓室艺术作品。
          <span className="term">画像石<span className="term-en">Pictorial Stone Carving</span></span>
          和<span className="term">画像砖<span className="term-en">Pictorial Brick</span></span>
          广泛分布于山东、河南、四川等地，以浅浮雕或线刻的方式表现历史故事、神话传说、
          日常生活和宇宙图像。山东嘉祥武梁祠画像石是其中的杰出代表，画面安排密不透风，
          人物造型简洁有力，具有强烈的装饰性和叙事性。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fa%2Fa0%2FMawangdui_silk_banner_from_tomb_no1.jpg%2F300px-Mawangdui_silk_banner_from_tomb_no1.jpg"
            alt="马王堆一号墓T形帛画"
          />
          <div className="artwork-caption">
            <div className="artwork-title">T形帛画</div>
            <div className="artwork-meta">西汉 · 约公元前168年 · 帛画 · 湖南省博物馆</div>
            <div className="artwork-description">
              1972年出土于长沙马王堆一号墓，覆盖于内棺之上。画面分天界、人间、地下三层，
              以丰富的神话意象（日月、烛龙、玉璧等）表达引导灵魂升天的主题。
              用色华丽，线条精细，是汉代绘画艺术的最高成就之一。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          马王堆帛画的艺术成就在于它已经具备了成熟的<b>构图意识</b>和<b>色彩运用</b>。
          天界、人间、冥界的三段式构图体现了汉人完整的宇宙观，而朱砂、石绿、石青等
          矿物颜料的运用则展现了高超的色彩技术。更重要的是，画面中的人物已经开始
          注重不同身份的比例关系——墓主人形象远大于侍从，这种
          <span className="term">主大从小<span className="term-en">Hierarchical Proportion</span></span>
          的处理方式，是中国早期人物画的重要特征。
        </p>

        <div className="lesson-tip-box">
          <span className="tip-label">观察要点</span>
          <p>
            从彩陶到帛画，中国美术确立了一个根本性的传统：<b>以线为骨</b>。
            无论是彩陶上的鱼纹、帛画上的人物还是画像石上的场景，线条始终是造型的
            主要手段。这与西方古典绘画以"面"（明暗、体积）为主导的传统形成了
            根本性的差异，也为此后两千年的中国绑画奠定了基调。
          </p>
        </div>

        {/* ================================================================
            SECTION 2 — 魏晋南北朝 (220-589)
            ================================================================ */}
        <h2 className="lesson-section-title">二、魏晋南北朝——自觉的时代</h2>

        <p className="lesson-paragraph">
          如果说汉代美术仍然主要服务于丧葬礼仪和政治教化，那么魏晋南北朝则是中国美术
          走向<b>自觉</b>的关键时期。这个时代动荡不安（三国鼎立、五胡乱华、南北分裂），
          却在精神文化上空前活跃。士大夫阶层开始将绘画从"匠人技艺"提升为"文人雅事"，
          画论著作纷纷涌现，对绘画的本质、标准和方法展开了系统的思考。
        </p>

        <h3 className="lesson-subsection-title">2.1 顾恺之：以形写神</h3>
        <p className="lesson-paragraph">
          <span className="term">顾恺之<span className="term-en">Gu Kaizhi, c. 344–406</span></span>
          是中国美术史上第一位有大量文献记载且有传世摹本的画家。他出身东晋名门，
          时人称他有"三绝"——画绝、才绝、痴绝。他在人物画方面的最大贡献是提出了
          <b>"以形写神"</b>的理论命题，主张绘画不应停留在外形的描摹，而应通过外形
          传达人物的精神气质。他特别强调<b>眼睛</b>的重要性，认为"传神写照，正在阿堵中"
          （"阿堵"即"这个"，指眼睛）。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F3%2F3f%2FErta1.jpg"
            alt="顾恺之 洛神赋图（宋摹本）局部"
          />
          <div className="artwork-caption">
            <div className="artwork-title">洛神赋图（宋摹本·局部）</div>
            <div className="artwork-meta">顾恺之（原作东晋） · 宋代摹本 · 绢本设色 · 故宫博物院</div>
            <div className="artwork-description">
              根据曹植《洛神赋》绘制的长卷，以连续叙事手法展现曹植与洛水女神的相遇、
              相恋与离别。人物线条被后世称为"春蚕吐丝"——均匀细密、连绵不断，
              带有一种高古典雅的韵味。山水树石尚显稚拙，但人物的情态表现已十分精妙。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          顾恺之的另一件重要传世摹本是
          <span className="term">《女史箴图》<span className="term-en">Admonitions of the Court Instructress</span></span>。
          此画原为教诫宫中女性品德的图文并茂作品，现存最早摹本收藏于大英博物馆。
          画中人物体态婀娜，衣纹以"高古游丝描"绘出，线条如行云流水般自然流畅。
          值得注意的是，顾恺之笔下的人物表情含蓄内敛，不像后世某些画家那样刻意夸张，
          这恰恰体现了他"以形写神"而非"以形写形"的美学追求。
        </p>

        <h3 className="lesson-subsection-title">2.2 谢赫六法：中国画论的基石</h3>
        <p className="lesson-paragraph">
          南齐画家、理论家
          <span className="term">谢赫<span className="term-en">Xie He, active c. 500</span></span>
          在其著作《古画品录》中提出了
          <span className="term">六法<span className="term-en">Six Principles of Painting</span></span>，
          这是中国绑画史上最重要、影响最深远的理论体系。一千五百年来，六法一直是品评
          中国画的基本标准，其影响至今不衰。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>序号</th>
                <th>六法原文</th>
                <th>含义解释</th>
                <th>在绑画中的体现</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>一</td>
                <td><b>气韵生动</b></td>
                <td>画面应充满生命力与精神气韵，达到"活"的境界</td>
                <td>整体气势与意境，是六法之首，也是最高标准</td>
              </tr>
              <tr>
                <td>二</td>
                <td><b>骨法用笔</b></td>
                <td>用笔应有骨力，笔法结构明确</td>
                <td>线条的力度、节奏、书法性用笔</td>
              </tr>
              <tr>
                <td>三</td>
                <td><b>应物象形</b></td>
                <td>依据对象的形态来造型</td>
                <td>造型的准确性与概括力</td>
              </tr>
              <tr>
                <td>四</td>
                <td><b>随类赋彩</b></td>
                <td>根据对象的类别赋予相应色彩</td>
                <td>色彩运用的合理性与表现力</td>
              </tr>
              <tr>
                <td>五</td>
                <td><b>经营位置</b></td>
                <td>巧妙安排画面的构图布局</td>
                <td>章法、留白、虚实关系</td>
              </tr>
              <tr>
                <td>六</td>
                <td><b>传移模写</b></td>
                <td>通过临摹前人作品来学习传承</td>
                <td>师承关系、临摹传统</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-info-box">
          <p>
            <b>六法的核心逻辑：</b>六法的排列顺序蕴含深意。"气韵生动"位居首位，
            说明中国画的最高追求不是形似（"应物象形"仅排第三），而是精神层面的
            生命力和感染力。"骨法用笔"排第二，强调笔法是实现气韵的关键手段。
            这种<b>以"神"统"形"、以"意"驭"技"</b>的思想，深刻影响了此后整部
            中国绑画史的走向，也是中国画区别于西方绑画的根本特征之一。
          </p>
        </div>

        <p className="lesson-paragraph">
          值得特别说明的是<b>"气韵生动"</b>这一概念。"气"源自先秦哲学中的"元气论"，
          是宇宙万物运行的根本动力；"韵"则带有音乐性的含义，暗示一种和谐的节奏感。
          "气韵生动"合在一起，指的是画面应如同一个有生命的有机体，内在有气的流动，
          外在有韵的协调。后世董其昌甚至认为"气韵不可学"，只能凭天资和修养自然流露。
          而清代方薰则辩证地指出，气韵虽不可刻意追求，但通过长期的修炼和涵养，
          最终可以自然达到。
        </p>

        <h3 className="lesson-subsection-title">2.3 山水画与佛教美术的萌芽</h3>
        <p className="lesson-paragraph">
          魏晋南北朝还是<b>山水画</b>和<b>佛教美术</b>萌芽的时期。宗炳（375–443）
          写下了中国最早的山水画论《画山水序》，提出"卧游"的概念——年迈无法远行的
          画家，可以通过在室内观赏山水画来获得"澄怀观道"的精神体验。这为山水画
          确立了一个崇高的精神定位：它不仅是风景的描绘，更是<b>哲学沉思的载体</b>。
        </p>
        <p className="lesson-paragraph">
          同时，随着佛教在中国的广泛传播，大量佛教石窟和寺院壁画在北方兴起。
          <b>敦煌莫高窟</b>始建于前秦建元二年（366年），此后历经北魏、西魏、北周、
          隋、唐诸朝不断开凿，成为世界上规模最大、内容最丰富的佛教艺术宝库。
          这些壁画在人物造型、色彩运用和叙事手法上不断吸收和融合西域、中原的艺术传统，
          为隋唐绑画的全面繁荣积累了丰富的技术经验。
        </p>

        {/* ================================================================
            SECTION 3 — 隋唐 (581-907)
            ================================================================ */}
        <h2 className="lesson-section-title">三、隋唐——恢弘气象的黄金时代</h2>

        <p className="lesson-paragraph">
          隋唐是中国历史上最强盛、最开放的时期之一，也是中国美术的第一个全面成熟期。
          人物画达到了空前的高峰，山水画从背景独立为主题，花鸟画开始萌芽，
          壁画艺术登峰造极。唐代长安是当时世界上最大的都市，汇聚了来自中亚、西亚、
          印度、日本的文化影响，形成了<b>博大恢宏、兼容并包</b>的艺术气象。
        </p>

        <h3 className="lesson-subsection-title">3.1 展子虔与山水画的独立</h3>
        <p className="lesson-paragraph">
          <span className="term">展子虔<span className="term-en">Zhan Ziqian, c. 545–618</span></span>
          是隋代画家，其传世作品
          <span className="term">《游春图》<span className="term-en">Spring Excursion</span></span>
          被认为是中国现存最早的独立山水画卷（虽然有学者对其断代存有争议）。
          此画以俯瞰视角描绘春日郊游的景象，青山绿水、桃花盛开，人物点缀其间。
          尽管山水的比例关系尚不成熟（"人大于山"的痕迹依稀可见），但山水已经成为
          画面的主体，人物退居为点景，标志着山水画从人物画的背景中<b>独立</b>出来。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F9%2F9e%2FZhan_Ziqian_-_Spring_Excursion.jpg%2F1280px-Zhan_Ziqian_-_Spring_Excursion.jpg"
            alt="展子虔 游春图"
          />
          <div className="artwork-caption">
            <div className="artwork-title">游春图</div>
            <div className="artwork-meta">展子虔（传） · 隋代 · 绢本设色 · 故宫博物院</div>
            <div className="artwork-description">
              中国现存最早的独立山水画。以青绿设色绘春日山水，山石用勾填法施以石绿、
              石青，水面以细线波纹表现，人物、马匹以精细笔触点缀。
              开创了"青绿山水"这一重要画科。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.2 吴道子：画圣的壁画巨制</h3>
        <p className="lesson-paragraph">
          <span className="term">吴道子<span className="term-en">Wu Daozi, c. 680–759</span></span>
          被后世尊为<b>"画圣"</b>，是唐代最具影响力的画家。他一生创作了大量寺观壁画
          （据载达三百余壁），可惜无一原作存世，只能通过文献描述和后世摹本来想象
          他的艺术风貌。文献称他作画时"立笔挥扫，势若旋风"，所画人物衣带随风飘举，
          具有强烈的运动感，被誉为<b>"吴带当风"</b>。与之相对的是北齐曹仲达的风格，
          衣纹紧贴身体如出水状，称为"曹衣出水"，两者并称
          <span className="term">"曹衣出水，吴带当风"<span className="term-en">Cao's Wet Drapery, Wu's Wind-blown Robes</span></span>，
          代表了中国人物画用笔的两极。
        </p>
        <p className="lesson-paragraph">
          吴道子的另一大贡献是发展了
          <span className="term">兰叶描<span className="term-en">Orchid-leaf Stroke</span></span>
          技法——线条有粗细变化，中间宽两端尖，如兰花叶片般富有弹性。这打破了顾恺之
          以来"游丝描"线条粗细均匀的传统，大大丰富了中国画线条的表现力。
          后来的李公麟白描、梁楷减笔，都可以追溯到吴道子对线条的解放。
        </p>

        <h3 className="lesson-subsection-title">3.3 王维与南宗理论的渊源</h3>
        <p className="lesson-paragraph">
          <span className="term">王维<span className="term-en">Wang Wei, 701–761</span></span>
          是唐代著名诗人兼画家，苏轼评价他"诗中有画，画中有诗"。王维在山水画上的
          最大贡献是开创了
          <span className="term">水墨山水<span className="term-en">Ink Wash Landscape</span></span>
          的传统——以墨色的浓淡干湿来表现山水的阴晴明晦，不依赖青绿重彩。
          他被后世尊为文人画的鼻祖。明代董其昌在建构"南北宗论"时，将王维推为
          <b>"南宗"之祖</b>，认为南宗代表了水墨写意、文人抒情的正统传统。
        </p>

        <h3 className="lesson-subsection-title">3.4 敦煌壁画的巅峰</h3>
        <p className="lesson-paragraph">
          唐代是<b>敦煌莫高窟</b>壁画艺术的巅峰时期。经变画（如《西方净土变》）
          以恢弘的构图展现佛国世界的庄严与华美，楼阁、莲池、飞天、乐舞场面宏大、
          色彩灿烂。唐代壁画在人物造型上融合了中原的线描传统和西域的晕染技法，
          创造出一种丰满圆润、雍容华贵的人物形象——这与唐代以丰腴为美的审美趣味
          完全一致。第130窟的大佛和第45窟的彩塑菩萨，至今仍是敦煌艺术最动人的杰作。
        </p>

        <div className="lesson-tip-box">
          <span className="tip-label">知识拓展</span>
          <p>
            唐代还是中国花鸟画独立成科的时期。边鸾、薛稷等画家开始以花鸟为独立主题作画。
            而唐代的仕女画（张萱《虢国夫人游春图》、周昉《簪花仕女图》）则以丰腴雍容
            的女性形象，成为后世"唐风"的代名词。唐代美术的多元与繁荣，为五代两宋的
            进一步发展奠定了坚实基础。
          </p>
        </div>

        {/* ================================================================
            SECTION 4 — 五代两宋 (907-1279) THE GOLDEN AGE
            ================================================================ */}
        <h2 className="lesson-section-title">四、五代两宋——山水画的黄金时代</h2>

        <p className="lesson-paragraph">
          五代两宋（907–1279年）是中国山水画发展的<b>黄金时代</b>，也是中国美术史上
          成就最高、影响最深远的时期。这三百多年间，山水画从技法到理论、从风格到流派
          都达到了空前的成熟。如果说唐代美术以人物画和壁画见长，那么宋代则是山水画
          当仁不让的天下。同时，花鸟画也在两宋达到了极高水平，
          <b>院体画与文人画</b>两大传统在这一时期正式分流。
        </p>

        <h3 className="lesson-subsection-title">4.1 五代北方山水：荆关传统</h3>
        <p className="lesson-paragraph">
          五代时期，北方画坛以
          <span className="term">荆浩<span className="term-en">Jing Hao, c. 855–915</span></span>
          和<span className="term">关仝<span className="term-en">Guan Tong, c. 907–960</span></span>
          为代表，创立了以<b>雄伟壮阔</b>著称的北方山水画风。荆浩隐居太行山，
          对真山实水进行了长期观察，著有重要画论《笔法记》，提出"气、韵、思、景、笔、墨"
          六要，将谢赫"六法"进一步发展为适用于山水画的理论体系。他强调"度物象而取其真"，
          追求的不是表面的形似，而是山水内在的"真"——结构的真实与精神的真实。
        </p>

        <h3 className="lesson-subsection-title">4.2 五代南方山水：董巨传统</h3>
        <p className="lesson-paragraph">
          与北方的雄强风格形成对比，南唐画家
          <span className="term">董源<span className="term-en">Dong Yuan, c. 934–962</span></span>
          和<span className="term">巨然<span className="term-en">Juran, active c. 960–985</span></span>
          创立了以<b>平淡天真</b>著称的南方山水画风。董源长期生活在江南地区，
          他笔下的山水不再是北方那种峻拔的峰岭，而是江南丘陵的平缓起伏、
          烟波浩渺的水乡景色。他独创了
          <span className="term">披麻皴<span className="term-en">Hemp-fiber Texture Stroke</span></span>，
          以密集的短线条表现南方土质山丘的柔软质感，与北方山水画常用的斧劈皴形成鲜明对比。
        </p>
        <p className="lesson-paragraph">
          董源、巨然在当时并不被视为一流画家（他们的声望远不如荆浩、关仝、李成等北方画家），
          但到了元代，赵孟頫、"元四家"大力推崇董巨传统，将其奉为文人山水画的正宗源头。
          明代董其昌更将董源推为"南宗"画派的宗师。由此可见，<b>艺术史的评价标准并非一成不变</b>，
          一位画家的地位往往在后世才被"重新发现"和确立。
        </p>

        <h3 className="lesson-subsection-title">4.3 北宋三大家：范宽、郭熙、李成</h3>
        <p className="lesson-paragraph">
          北宋山水画以<b>范宽、郭熙、李成</b>为三大代表，分别展现了山水画的三种不同境界。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ff9%2FFan_Kuan_-_Travelers_Among_Mountains_and_Streams_-_Google_Art_Project.jpg%2F590px-Fan_Kuan_-_Travelers_Among_Mountains_and_Streams_-_Google_Art_Project.jpg"
            alt="范宽 溪山行旅图"
          />
          <div className="artwork-caption">
            <div className="artwork-title">溪山行旅图</div>
            <div className="artwork-meta">范宽 · 北宋（约11世纪初） · 绢本墨笔 · 台北故宫博物院</div>
            <div className="artwork-description">
              中国山水画史上最伟大的作品之一。巨大的主峰占据画面上半部，以"雨点皴"
              表现北方山石的坚硬质地。中景一道瀑布如白练悬挂，近景密林中一支驼队
              缓缓行进。画面以"全景式构图"展现大自然的崇高与人的渺小，
              体现了北宋山水画"正面全景式"的纪念碑式风格。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          <span className="term">范宽<span className="term-en">Fan Kuan, c. 960–1030</span></span>
          长期隐居终南山和太华山，主张"与其师人，不若师诸造化；与其师诸造化，
          不若师诸心"——先师法前人，再师法自然，最终归于自心。他的《溪山行旅图》
          以<b>纪念碑式的构图</b>展现了北方山水的雄壮气魄，被公认为中国山水画
          的最高杰作之一。2011年，学者在画面右下角密林中发现了范宽隐藏的签名
          "范宽"二字，引起艺术史界的轰动。
        </p>

        <p className="lesson-paragraph">
          <span className="term">郭熙<span className="term-en">Guo Xi, c. 1020–1090</span></span>
          是北宋宫廷画家，他最重要的理论贡献是在《林泉高致》中系统阐述了
          <span className="term">三远法<span className="term-en">Three Distances</span></span>：
        </p>
        <ul className="lesson-list">
          <li><b>高远</b>——自山下仰望山巅，产生崇高感</li>
          <li><b>深远</b>——自山前窥见山后，产生幽深感</li>
          <li><b>平远</b>——自近处眺望远方，产生旷达感</li>
        </ul>
        <p className="lesson-paragraph">
          "三远法"不是西方的焦点透视，而是对中国山水画空间经验的理论总结。
          它允许画家在同一幅作品中灵活运用多种视角，创造出"可行、可望、可游、可居"
          的理想山水境界。郭熙的代表作《早春图》就综合运用了三远法，
          展现了早春时节万物复苏的生机。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F6%2F6b%2FGuo_Xi_-_Early_Spring_%2528large%2529.jpg%2F560px-Guo_Xi_-_Early_Spring_%2528large%2529.jpg"
            alt="郭熙 早春图"
          />
          <div className="artwork-caption">
            <div className="artwork-title">早春图</div>
            <div className="artwork-meta">郭熙 · 北宋（1072年） · 绢本墨笔淡设色 · 台北故宫博物院</div>
            <div className="artwork-description">
              画面以巨峰为主体，周围烟云缭绕，溪流蜿蜒。运用"卷云皴"表现山石，
              线条卷曲流动如行云流水。综合运用高远、深远、平远三种视角，
              创造出气象万千的早春山水。这幅画是"三远法"理论的最佳图解。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">4.4 南宋院体：马远、夏圭与"边角之景"</h3>
        <p className="lesson-paragraph">
          南宋（1127–1279年）偏安江南，山水画的风格也发生了重大转变。北宋那种
          全景式的雄伟构图让位于
          <span className="term">边角构图<span className="term-en">One-corner Composition</span></span>——
          <span className="term">马远<span className="term-en">Ma Yuan, c. 1160–1225</span></span>
          和<span className="term">夏圭<span className="term-en">Xia Gui, c. 1195–1224</span></span>
          以"一角"或"半边"的构图方式，将景物集中于画面的一角，
          其余部分以大面积留白暗示烟水迷蒙的空间。马远因此被称为<b>"马一角"</b>，
          夏圭则被称为<b>"夏半边"</b>。
        </p>
        <p className="lesson-paragraph">
          这种构图上的"减法"并非空间的贫乏，而恰恰是以少胜多、以虚含实的高级手法。
          大面积的留白不是"空白"，而是充满暗示的空间——它可以是水面、雾气、远山、
          天空，给观者留下了无穷的想象余地。这种审美趣味与南宋文人崇尚的"简淡"
          美学一脉相承，也预示了元代文人画对"逸笔草草"的追求。
        </p>

        <h3 className="lesson-subsection-title">4.5 院体画与文人画的分流</h3>
        <p className="lesson-paragraph">
          两宋时期，中国绑画史上最重要的一次分流正式完成：
          <span className="term">院体画<span className="term-en">Academy Painting</span></span>
          与<span className="term">文人画<span className="term-en">Literati Painting</span></span>
          走上了不同的道路。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>特征</th>
                <th>院体画</th>
                <th>文人画</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>创作主体</td>
                <td>宫廷画家、职业画家</td>
                <td>士大夫、文人</td>
              </tr>
              <tr>
                <td>核心追求</td>
                <td>形似、精工、设色华丽</td>
                <td>神似、逸笔、水墨简淡</td>
              </tr>
              <tr>
                <td>代表画科</td>
                <td>花鸟（工笔）、界画、人物</td>
                <td>山水、墨竹、墨梅</td>
              </tr>
              <tr>
                <td>美学标准</td>
                <td>形神兼备、格法严谨</td>
                <td>逸气横生、不求形似</td>
              </tr>
              <tr>
                <td>代表人物</td>
                <td>宋徽宗、崔白、马远</td>
                <td>苏轼、米芾、文同</td>
              </tr>
              <tr>
                <td>社会地位</td>
                <td>职业技艺，"匠"</td>
                <td>文人雅趣，"逸"</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="lesson-paragraph">
          文人画的理论奠基人是<b>苏轼</b>。他明确提出"论画以形似，见与儿童邻"，
          嘲讽那些只追求形似的画作，主张绘画应表达画家的学养、胸襟和情感。
          他推崇王维、赞赏文同画竹（"胸有成竹"典故的来源），为文人画确立了
          崇高的美学地位。苏轼的观点影响深远——此后，文人画逐渐成为中国绘画的
          主流传统，而精工细作的院体画反而在评价体系中日渐被贬低。
        </p>

        <h3 className="lesson-subsection-title">4.6 宋徽宗与《清明上河图》</h3>
        <p className="lesson-paragraph">
          <span className="term">宋徽宗赵佶<span className="term-en">Emperor Huizong, r. 1100–1126</span></span>
          是中国历史上最具艺术才华的帝王。他亲自主持翰林画院，将绘画考试纳入科举体系，
          以诗句为题考查画家的立意和构思能力。他本人是杰出的花鸟画家，
          独创<b>"瘦金体"</b>书法，画风精细入微，对宫廷花鸟画的发展产生了巨大推动。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F1%2F1e%2FAlong_the_River_During_the_Qingming_Festival_%2528Landscape%2529.jpg%2F1280px-Along_the_River_During_the_Qingming_Festival_%2528Landscape%2529.jpg"
            alt="张择端 清明上河图（局部）"
          />
          <div className="artwork-caption">
            <div className="artwork-title">清明上河图（局部）</div>
            <div className="artwork-meta">张择端 · 北宋（约12世纪初） · 绢本墨笔淡设色 · 故宫博物院</div>
            <div className="artwork-description">
              中国最著名的风俗画长卷，以全景式的叙事手法描绘北宋都城汴京（开封）
              的城市风貌。全卷长约5.28米，描绘了超过800个人物、近百艘船只、
              各式车轿和建筑。虹桥段尤为精彩——一艘大船正要穿过虹桥，
              船夫们紧张操作，桥上观者纷纷围观，极具戏剧张力。
            </div>
          </div>
        </div>

        <blockquote className="lesson-quote">
          <p>论画以形似，见与儿童邻。赋诗必此诗，定非知诗人。</p>
          <div className="lesson-quote-source">—— 苏轼，《书鄢陵王主簿所画折枝》</div>
        </blockquote>

        {/* ================================================================
            SECTION 5 — 元代 (1271-1368)
            ================================================================ */}
        <h2 className="lesson-section-title">五、元代——文人画的全面胜利</h2>

        <p className="lesson-paragraph">
          蒙古人建立的元朝（1271–1368年）给汉族士大夫带来了前所未有的身份危机。
          科举制度一度中断，大量文人失去了入仕的途径，只能将满腔才情寄托于诗文书画。
          正是在这种特殊的历史条件下，
          <span className="term">文人画<span className="term-en">Literati Painting</span></span>
          完成了从边缘到主流的历史性转变，成为中国绑画此后六百年的主导传统。
        </p>

        <h3 className="lesson-subsection-title">5.1 赵孟頫：复古与革新</h3>
        <p className="lesson-paragraph">
          <span className="term">赵孟頫<span className="term-en">Zhao Mengfu, 1254–1322</span></span>
          是元初最重要的艺术家，也是中国美术史上承前启后的关键人物。他出身宋朝皇族，
          却出仕元朝，这种矛盾的身份使他终生承受着巨大的道德压力。但在艺术上，
          他的贡献是无可争议的。
        </p>
        <p className="lesson-paragraph">
          赵孟頫提出了<b>"古意"</b>说，主张绘画应追求唐代及更早时期的高古气韵，
          反对南宋院体画的精工巧丽。他强调<b>"书画同源"</b>——绘画与书法在本质上是
          相通的，画竹的笔法可以取自书法中的撇、捺，画石的笔法可以取自书法中的
          飞白和篆籀。这一主张将书法的笔墨趣味全面引入绘画，从根本上改变了中国画
          的审美取向：此后，品评一幅画的优劣，不再只看它"画得像不像"，更要看它的
          <b>笔墨本身是否具有独立的审美价值</b>。
        </p>

        <h3 className="lesson-subsection-title">5.2 元四家：文人山水的四种境界</h3>
        <p className="lesson-paragraph">
          元代山水画的最高成就集中在
          <span className="term">元四家<span className="term-en">Four Masters of the Yuan Dynasty</span></span>——
          <b>黄公望、吴镇、倪瓒、王蒙</b>。他们继承了赵孟頫的文人画理念，
          但各自发展出截然不同的风格个性。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F6%2F6e%2FHuang_Gongwang._Dwelling_in_the_Fuchun_Mountains._detail._National_Palace_Museum%252C_Taipei.jpg%2F1280px-Huang_Gongwang._Dwelling_in_the_Fuchun_Mountains._detail._National_Palace_Museum%252C_Taipei.jpg"
            alt="黄公望 富春山居图（局部）"
          />
          <div className="artwork-caption">
            <div className="artwork-title">富春山居图（局部）</div>
            <div className="artwork-meta">黄公望 · 元（1347–1350） · 纸本水墨 · 台北故宫博物院（无用师卷）</div>
            <div className="artwork-description">
              黄公望晚年倾注三四年心血完成的巨作，描绘富春江两岸的秋景。
              全卷长约7米，以"披麻皴"为主要技法，笔墨松秀淡雅，
              将董源的南方山水传统推向了一个新的高度。被后世誉为
              "画中兰亭"，对明清山水画产生了深远影响。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          <b>黄公望</b>（1269–1354）早年做过小吏，后因事入狱，出狱后入全真教，
          晚年专心绑画。他的代表作《富春山居图》被誉为"画中之《兰亭》"。
          此画以长卷形式描绘富春江两岸的秋日景色，笔法从披麻皴出发，
          兼以干笔渴墨，形成了疏朗清旷的独特意境。此画后来被火烧成两段——
          前段《剩山图》现藏浙江省博物馆，后段《无用师卷》现藏台北故宫博物院。
        </p>
        <p className="lesson-paragraph">
          <b>吴镇</b>（1280–1354）性格孤介，以卖卜为生，其山水画以湿墨浓重著称，
          画面苍茫浑厚，常以渔父为题材，表达隐逸情怀。<b>倪瓒</b>（1301–1374）
          出身富家，后散尽家财漫游太湖，其山水画以<b>枯淡</b>著称——用笔极干极淡，
          构图极简，常以"一河两岸"的图式，近景几株枯树、一座空亭，
          远景一抹远山，中间大片空白的水面。倪瓒自称画竹"逸笔草草，不求形似，
          聊以自娱耳"，这句话成为文人画美学的经典宣言。
        </p>
        <p className="lesson-paragraph">
          <b>王蒙</b>（1308–1385）是赵孟頫的外孙，其山水画与倪瓒的简淡形成极端对比——
          画面繁密厚重，以"解索皴""牛毛皴"等密集的短笔触层层叠加，
          营造出南方山林茂密深邃的效果。他的代表作《青卞隐居图》以纵向构图展现
          山体的盘旋扭动，笔墨苍润繁复，被黄宾虹视为笔墨学习的最佳范本。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>元四家的美学启示：</b>从吴镇的浓重到倪瓒的枯淡，从黄公望的疏朗到
            王蒙的繁密，元四家展示了文人画表达的<b>巨大弹性</b>。文人画的核心不在于
            某种固定的风格，而在于<b>以笔墨表达个人性情</b>这一根本原则。
            无论浓淡繁简，只要笔墨中有个人的真性情，就是好画——这是元代文人画
            为中国美术确立的最重要的价值标准。
          </p>
        </div>

        {/* ================================================================
            SECTION 6 — 明清 (1368-1912)
            ================================================================ */}
        <h2 className="lesson-section-title">六、明清——传统的集大成与突破</h2>

        <p className="lesson-paragraph">
          明清两代（1368–1912年）跨越五百余年，是中国传统美术的集大成时期。
          一方面，画派林立，理论繁荣，对前代传统进行了系统的整理与总结；
          另一方面，也出现了石涛、八大山人等天才，以惊人的个性和创造力突破传统的
          既有框架。明清美术的丰富与复杂，需要从多条线索来把握。
        </p>

        <h3 className="lesson-subsection-title">6.1 明代前期：浙派与宫廷绑画</h3>
        <p className="lesson-paragraph">
          明代初期，宫廷恢复了画院制度。以
          <span className="term">戴进<span className="term-en">Dai Jin, 1388–1462</span></span>
          为代表的<span className="term">浙派<span className="term-en">Zhe School</span></span>
          承袭南宋马远、夏圭的刚劲风格，善用斧劈皴和泼墨，画风雄健奔放。
          浙派在明初宫廷中占据主导地位，但到了明中期以后，随着吴门画派的崛起，
          浙派被文人画批评家贬为"粗野""匠气"而逐渐衰落。
        </p>

        <h3 className="lesson-subsection-title">6.2 吴门四家：文人画的中兴</h3>
        <p className="lesson-paragraph">
          明代中期，以苏州为中心崛起了
          <span className="term">吴门画派<span className="term-en">Wu School</span></span>，
          以<b>沈周、文徵明、唐寅、仇英</b>四人为代表，合称
          <span className="term">吴门四家<span className="term-en">Four Masters of the Wu School</span></span>
          （或"明四家"）。
        </p>
        <p className="lesson-paragraph">
          <b>沈周</b>（1427–1509）是吴门画派的创始人，一生未仕，隐居乡里，
          诗书画三绝。他的山水画兼取宋元各家之长，晚年画风趋于粗简豪放，
          以浑厚的笔墨和朴拙的意趣见长。<b>文徵明</b>（1470–1559）是沈周弟子，
          画风细腻典雅，小青绿山水尤为出色，笔墨含蓄内敛，体现了典型的文人画
          审美理想。<b>唐寅</b>（1470–1524）天才横溢，然科场案使其仕途断绝，
          此后放浪形骸，诗画自娱。他的画兼取南北之长，人物、山水、花鸟无一不精。
          <b>仇英</b>（约1494–1552）出身漆工，以精工设色著称，尤善临摹古画和
          青绿山水，是四家中唯一的职业画家。
        </p>

        <h3 className="lesson-subsection-title">6.3 董其昌与南北宗论</h3>
        <p className="lesson-paragraph">
          <span className="term">董其昌<span className="term-en">Dong Qichang, 1555–1636</span></span>
          是晚明最重要的画家和理论家，他提出的
          <span className="term">南北宗论<span className="term-en">Theory of Northern and Southern Schools</span></span>
          深刻影响了此后三百年的中国绑画格局。
        </p>
        <p className="lesson-paragraph">
          董其昌借用禅宗"南顿北渐"的概念，将中国山水画史分为两大系统：
          <b>"南宗"</b>以王维为始祖，经董源、巨然、米芾、元四家一路传承，以水墨写意、
          文人抒情为特征；<b>"北宗"</b>以李思训为始祖，经马远、夏圭等院体画家传承，
          以青绿设色、精工刻画为特征。董其昌明确宣称南宗优于北宗，
          文人画高于院体画，从而为文人画的正统地位提供了一套完整的理论论证。
        </p>

        <div className="lesson-warning-box">
          <p>
            <b>学术警示：</b>董其昌的"南北宗论"是一种<b>理论建构</b>，而非客观的历史描述。
            实际上，许多被他归入"北宗"的画家（如李唐、马远）同样具有很高的艺术成就，
            不应被简单贬低。现代艺术史学者普遍认为，南北宗论带有明显的门户之见，
            但它作为一种影响力巨大的理论框架，确实深刻塑造了明清以来的绑画审美标准，
            其影响至今仍然存在，需要辩证地看待。
          </p>
        </div>

        <h3 className="lesson-subsection-title">6.4 清初正统派：四王</h3>
        <p className="lesson-paragraph">
          清初画坛以
          <span className="term">四王<span className="term-en">Four Wangs</span></span>
          ——<b>王时敏、王鉴、王翚、王原祁</b>——为正统主流。他们忠实继承了
          董其昌的南宗理论，以临摹和集合宋元各家笔法为主要创作方法，追求
          "集古之大成"的理想。四王的绑画技法精湛、笔墨沉稳，但被后世批评者
          认为过于依赖前人程式，缺乏个人创造力和时代精神。
        </p>

        <h3 className="lesson-subsection-title">6.5 四僧：个性与反叛</h3>
        <p className="lesson-paragraph">
          与四王的正统保守形成鲜明对比的是
          <span className="term">四僧<span className="term-en">Four Monk Painters</span></span>
          ——<b>弘仁、髡残、八大山人、石涛</b>。他们多为明朝遗民，国破家亡之后
          遁入空门，以绑画表达内心的悲愤与不屈。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fe%2Fe9%2FZhu_Da_%2528Bada_Shanren%2529_-_Lotus_and_Ducks_-_Walters_35200.jpg%2F575px-Zhu_Da_%2528Bada_Shanren%2529_-_Lotus_and_Ducks_-_Walters_35200.jpg"
            alt="八大山人 荷花鸳鸯图"
          />
          <div className="artwork-caption">
            <div className="artwork-title">荷花水禽图</div>
            <div className="artwork-meta">八大山人（朱耷） · 清初 · 纸本水墨 · 沃尔特斯美术馆</div>
            <div className="artwork-description">
              八大山人是明朝宗室后裔，国亡后出家为僧。他笔下的鱼、鸟常以"白眼向天"
              的形象出现，眼睛上翻，神情孤傲冷峻，被认为是对清朝统治的无声抗议。
              用笔极简，墨色变化丰富，造型在似与不似之间，影响了后世齐白石等大家。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          <span className="term">八大山人<span className="term-en">Bada Shanren (Zhu Da), 1626–1705</span></span>
          原名朱耷，是明宗室后裔。他的花鸟画以极简的笔墨和怪诞的造型著称——
          几笔勾出的鸟或鱼，白眼朝天，孤傲不群，以最少的笔墨传达最强烈的情感。
          齐白石晚年曾感叹："恨不能早生三百年，为青藤（徐渭）、雪个（八大山人）
          磨墨理纸。"
        </p>
        <p className="lesson-paragraph">
          <span className="term">石涛<span className="term-en">Shitao (Zhu Ruoji), 1642–1707</span></span>
          同样是明宗室后裔，其画论著作
          <span className="term">《苦瓜和尚画语录》<span className="term-en">Remarks on Painting by Monk Bitter Melon</span></span>
          是中国画论史上最具革命性的文本之一。他提出<b>"一画论"</b>——"太古无法，
          太朴不散。太朴一散，而法立矣。法于何立？立于一画。"这里的"一画"
          不是一根线条，而是一个哲学概念，指的是创作的根本出发点、
          万法由此而生的原初之"一"。石涛反对泥古不化，主张<b>"笔墨当随时代"</b>，
          <b>"我自用我法"</b>，强调艺术创作的主体性和时代性。
          他的思想直接启发了近现代的艺术革新运动。
        </p>

        <h3 className="lesson-subsection-title">6.6 扬州八怪与个性解放</h3>
        <p className="lesson-paragraph">
          清代中期，商业繁荣的扬州兴起了一批风格独特的画家，被统称为
          <span className="term">扬州八怪<span className="term-en">Eight Eccentrics of Yangzhou</span></span>
          （实际不止八人，"八"取"多"之意）。代表人物包括<b>郑燮</b>（板桥）、
          <b>金农</b>、<b>黄慎</b>、<b>李鱓</b>等。他们多为科场失意的文人，
          以卖画为生，风格不拘一格，善画兰竹花卉，用笔奔放，不受四王正统派的束缚。
          郑板桥以画竹著名，自称"四十年来画竹枝，日间挥写夜间思。
          冗繁削尽留清瘦，画到生时是熟时"——从繁到简、从熟到生的追求，
          体现了中国画"返璞归真"的高级境界。
        </p>

        <blockquote className="lesson-quote">
          <p>我自用我法。</p>
          <div className="lesson-quote-source">—— 石涛，《苦瓜和尚画语录》</div>
        </blockquote>

        {/* ================================================================
            SECTION 7 — 近现代 (1840-present)
            ================================================================ */}
        <h2 className="lesson-section-title">七、近现代——传统与变革的碰撞</h2>

        <p className="lesson-paragraph">
          1840年鸦片战争之后，中国社会经历了前所未有的剧变。西方文化大规模涌入，
          传统绑画面临着"存亡续绝"的危机。在这样的历史背景下，近现代中国美术
          呈现出多元交汇的复杂面貌——一方面是传统绑画内部的革新与自强，
          另一方面是对西方艺术的学习与融合。
        </p>

        <h3 className="lesson-subsection-title">7.1 海上画派与岭南画派</h3>
        <p className="lesson-paragraph">
          晚清至民国初年，上海作为通商口岸和商业中心，催生了
          <span className="term">海上画派<span className="term-en">Shanghai School</span></span>。
          代表画家包括<b>任伯年</b>（1840–1895）和<b>吴昌硕</b>（1844–1927）。
          任伯年融合了陈老莲的人物画造型和西方写实技法，人物画生动传神；
          吴昌硕则以金石书法入画，将石鼓文的苍劲笔力融入大写意花卉，
          开创了"以书入画、金石味浓"的新境界，对后世齐白石、潘天寿影响巨大。
        </p>
        <p className="lesson-paragraph">
          在广东，<span className="term">岭南画派<span className="term-en">Lingnan School</span></span>
          由<b>高剑父、高奇峰、陈树人</b>"二高一陈"在20世纪初创立。他们曾留学日本，
          将日本画的渲染技法和西方写生方法融入中国画创作，主张"折中中西，融汇古今"，
          题材上关注现实生活，风格上注重光影和色彩的表现，是中国画"中西融合"路线
          的重要先驱。
        </p>

        <h3 className="lesson-subsection-title">7.2 徐悲鸿：以西润中</h3>
        <p className="lesson-paragraph">
          <span className="term">徐悲鸿<span className="term-en">Xu Beihong, 1895–1953</span></span>
          是20世纪中国美术界最具影响力的改革者之一。他留学法国，系统学习了西方学院派
          素描和油画技法，回国后大力倡导以<b>写实主义改良中国画</b>。他批评传统文人画
          "不求形似"的风气导致了绑画的衰败，主张将西方的素描、解剖、透视等科学方法
          引入中国画教学，培养出一大批兼通中西的画家。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F5%2F5e%2FXu_Beihong_-_Tian_Heng_Five_Hundred_Retainers.jpg%2F1280px-Xu_Beihong_-_Tian_Heng_Five_Hundred_Retainers.jpg"
            alt="徐悲鸿 田横五百士"
          />
          <div className="artwork-caption">
            <div className="artwork-title">田横五百士</div>
            <div className="artwork-meta">徐悲鸿 · 1928–1930年 · 布面油画 · 349×197cm · 徐悲鸿纪念馆</div>
            <div className="artwork-description">
              徐悲鸿最重要的油画作品之一。以西方学院派写实技法描绘秦末壮士田横与
              五百义士诀别的历史场景。画面构图借鉴了大卫《荷拉斯兄弟之誓》的
              纪念碑式手法，人物造型坚实有力，色调沉郁庄重，
              体现了徐悲鸿"以西润中"的艺术理想。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">7.3 齐白石：雅俗共赏的大师</h3>
        <p className="lesson-paragraph">
          <span className="term">齐白石<span className="term-en">Qi Baishi, 1864–1957</span></span>
          出身湖南湘潭农家，早年做木匠，后学画，五十七岁时定居北京，
          在陈师曾鼓励下进行了著名的<b>"衰年变法"</b>——大胆融合吴昌硕的金石气
          和八大山人的简洁造型，以民间生活中的虾、蟹、蛙、白菜、牵牛花为题材，
          创造了<b>雅俗共赏</b>的独特风格。他画虾尤为著名——寥寥数笔，
          透明的虾体、弹跳的虾须、灵动的游姿便跃然纸上。齐白石的成功证明了
          文人画传统可以与民间审美趣味完美融合，达到"妙在似与不似之间"的境界。
        </p>

        <h3 className="lesson-subsection-title">7.4 黄宾虹与潘天寿</h3>
        <p className="lesson-paragraph">
          <span className="term">黄宾虹<span className="term-en">Huang Binhong, 1865–1955</span></span>
          是20世纪中国山水画的最高峰之一。他一生致力于对传统笔墨的深度研究，
          提出了<b>"五笔七墨"</b>理论（五笔：平、圆、留、重、变；七墨：浓、淡、
          破、泼、积、焦、宿），将中国画的笔墨语言推向了前所未有的理论自觉。
          他晚年的山水画以"黑、密、厚、重"著称，层层积墨如浑金璞玉，
          在浓黑中透出光亮，被称为<b>"黑宾虹"</b>。他的艺术在生前并不为大众理解，
          但随着时间推移，其地位不断上升，被越来越多的学者视为与齐白石并峙的
          20世纪中国画双峰。
        </p>
        <p className="lesson-paragraph">
          <span className="term">潘天寿<span className="term-en">Pan Tianshou, 1897–1971</span></span>
          是20世纪中国画坛的另一位巨匠。他坚持中国画应走自己的道路，反对简单地
          用西方方法改造中国画，主张<b>"中西绑画应该拉开距离"</b>。他的花鸟画
          以大开大合的构图、方硬刚健的笔力和出人意料的章法布局著称，
          在花鸟画中融入山水画的气势，创造了"花鸟大景"的新格局。
        </p>

        <h3 className="lesson-subsection-title">7.5 张大千与吴冠中</h3>
        <p className="lesson-paragraph">
          <span className="term">张大千<span className="term-en">Zhang Daqian, 1899–1983</span></span>
          是20世纪最具传奇色彩的中国画家。他早年以临摹古画闻名（其仿作之精妙
          甚至骗过了许多鉴定专家），中年赴敦煌临摹壁画两年余，深受唐代绘画
          恢弘气度的震撼。晚年旅居海外，受西方抽象表现主义影响，独创了
          <span className="term">泼墨泼彩<span className="term-en">Splashed Ink and Color</span></span>
          技法——以大面积的墨与矿物色彩泼洒于纸上，再以笔略加点染引导，
          形成气势磅礴、色墨交融的半抽象山水。他用传统中国画的材料和精神，
          走出了一条与西方抽象绑画遥相呼应又截然不同的道路。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F5%2F5c%2FWu_Guanzhong_2008_%2528cropped%2529.jpg%2F440px-Wu_Guanzhong_2008_%2528cropped%2529.jpg"
            alt="吴冠中"
          />
          <div className="artwork-caption">
            <div className="artwork-title">吴冠中（1919–2010）</div>
            <div className="artwork-meta">摄影 · 2008年</div>
            <div className="artwork-description">
              吴冠中是"中西融合"路线最具代表性的实践者。他留学法国学习油画，
              归国后长期探索油画民族化和中国画现代化的双向课题。
              他提出"笔墨等于零"的观点（指脱离了形式和内容的笔墨程式毫无意义），
              引发了美术界的激烈争论。他的水墨画以点、线、面的抽象构成和鲜明的
              形式美感著称，为中国画的现代转型开辟了新的可能。
            </div>
          </div>
        </div>

        <div className="lesson-tip-box">
          <span className="tip-label">历史辩证</span>
          <p>
            近现代中国美术的核心争论可以概括为一个问题：<b>中国画如何面对西方？</b>
            徐悲鸿主张"以西润中"（用西方写实改造中国画），潘天寿主张"拉开距离"
            （中西各走各路），林风眠和吴冠中主张"中西融合"（在东西方之间找到新的
            综合）。这三条路线各有成就也各有局限，至今仍在深刻影响着中国美术的
            发展方向。理解这些争论，就理解了近现代中国美术最核心的精神张力。
          </p>
        </div>

        {/* ================================================================
            SECTION 8 — 核心线索与总结
            ================================================================ */}
        <h2 className="lesson-section-title">八、核心线索——穿越三千年的脉络</h2>

        <h3 className="lesson-subsection-title">8.1 三大传统的交织</h3>
        <p className="lesson-paragraph">
          纵观中国美术三千多年的发展历程，有三条线索始终贯穿其中：
        </p>
        <ul className="lesson-list">
          <li>
            <b>宫廷传统（院体画）</b>——从汉代宫廷画家、唐代翰林画院到宋代画院、
            清代宫廷造办处，宫廷绑画追求精工细作、形神兼备，服务于帝王的审美趣味
            和政治需求。其代表成就包括宋徽宗的花鸟画和《清明上河图》等。
          </li>
          <li>
            <b>文人传统（文人画）</b>——从王维、苏轼到赵孟頫、元四家、四僧、四王，
            文人画以笔墨抒发个人性情，不求形似而重意境。它在元代以后成为中国绑画的
            主流传统，至今仍是中国画审美体系的核心。
          </li>
          <li>
            <b>民间传统</b>——包括年画、剪纸、刺绣、壁画、漆画等，服务于普通民众的
            日常生活和节庆仪式。民间美术色彩鲜艳、造型夸张、富于装饰性，
            是中国美术不可忽视的重要组成部分。齐白石的成功，
            正是文人画与民间美术相结合的典范。
          </li>
        </ul>

        <h3 className="lesson-subsection-title">8.2 中国美术史总览年表</h3>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>时期</th>
                <th>年代</th>
                <th>核心成就</th>
                <th>代表人物/作品</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>新石器时代</td>
                <td>~5000-2000 BC</td>
                <td>彩陶纹饰，绘画意识萌芽</td>
                <td>仰韶文化人面鱼纹彩陶盆</td>
              </tr>
              <tr>
                <td>战国</td>
                <td>475-221 BC</td>
                <td>帛画出现，以线造型传统确立</td>
                <td>楚帛画《人物龙凤图》</td>
              </tr>
              <tr>
                <td>秦汉</td>
                <td>221 BC-220 AD</td>
                <td>画像石/砖、帛画、壁画繁荣</td>
                <td>马王堆帛画、武梁祠画像石</td>
              </tr>
              <tr>
                <td>魏晋南北朝</td>
                <td>220-589</td>
                <td>绘画自觉，画论体系确立</td>
                <td>顾恺之、谢赫六法</td>
              </tr>
              <tr>
                <td>隋唐</td>
                <td>581-907</td>
                <td>人物画巅峰，山水画独立，壁画全盛</td>
                <td>展子虔、吴道子、王维、敦煌壁画</td>
              </tr>
              <tr>
                <td>五代</td>
                <td>907-960</td>
                <td>南北山水分流</td>
                <td>荆浩、关仝、董源、巨然</td>
              </tr>
              <tr>
                <td>北宋</td>
                <td>960-1127</td>
                <td>全景山水巅峰，三远法，院体花鸟画</td>
                <td>范宽、郭熙、宋徽宗、张择端</td>
              </tr>
              <tr>
                <td>南宋</td>
                <td>1127-1279</td>
                <td>边角构图，院体/文人分流</td>
                <td>马远、夏圭、梁楷</td>
              </tr>
              <tr>
                <td>元</td>
                <td>1271-1368</td>
                <td>文人画全面胜利，书画同源</td>
                <td>赵孟頫、黄公望、倪瓒</td>
              </tr>
              <tr>
                <td>明</td>
                <td>1368-1644</td>
                <td>画派林立，南北宗论</td>
                <td>沈周、文徵明、唐寅、董其昌</td>
              </tr>
              <tr>
                <td>清</td>
                <td>1644-1912</td>
                <td>正统与叛逆并存</td>
                <td>四王、八大山人、石涛、扬州八怪</td>
              </tr>
              <tr>
                <td>近现代</td>
                <td>1840至今</td>
                <td>中西碰撞与融合</td>
                <td>齐白石、黄宾虹、徐悲鸿、张大千</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">8.3 贯穿始终的核心命题</h3>
        <p className="lesson-paragraph">
          回顾中国美术史的漫长历程，有几个核心命题反复出现，构成了中国美术
          独特的精神内核：
        </p>
        <ul className="lesson-list">
          <li>
            <b>形与神</b>——从顾恺之的"以形写神"到苏轼的"论画以形似，见与儿童邻"，
            再到齐白石的"妙在似与不似之间"，形与神的关系始终是中国绑画最核心的
            美学议题。中国画的主流传统最终选择了"以神驭形"的道路。
          </li>
          <li>
            <b>师古与创新</b>——从谢赫的"传移模写"到赵孟頫的"古意"，从四王的
            "集古大成"到石涛的"我自用我法"，如何处理传统与创新的关系，
            是每一代中国画家都必须面对的难题。
          </li>
          <li>
            <b>笔墨与意境</b>——中国画独特的材料（毛笔、水墨、宣纸）赋予了它
            独特的表现方式。"笔墨"既是技法手段，也是审美对象本身。
            一笔之中的提按、顿挫、浓淡、枯润，本身就蕴含着情感和境界。
          </li>
          <li>
            <b>人与自然</b>——从山水画中人物的微小，到花鸟画中对自然生命的关注，
            中国美术始终体现着"天人合一"的哲学精神——人不是自然的征服者，
            而是自然的倾听者和共鸣者。
          </li>
        </ul>

        <div className="lesson-info-box">
          <p>
            <b>学习建议：</b>中国美术史浩如烟海，初学者容易迷失在众多画家和作品中。
            建议以<b>时间线为经、核心命题为纬</b>来构建自己的知识框架。
            首先记住每个时代最重要的一两位画家和一两件代表作品，然后逐步扩展。
            更重要的是，<b>要亲眼看原作</b>——再好的印刷品和屏幕图像都无法替代
            原作在笔墨、质感和气息上给予你的震撼。故宫博物院、台北故宫博物院、
            上海博物馆、辽宁省博物馆、南京博物院都藏有大量中国绑画精品，
            有机会一定要去现场感受。
          </p>
        </div>

        <blockquote className="lesson-quote">
          <p>
            搜尽奇峰打草稿。
          </p>
          <div className="lesson-quote-source">—— 石涛，强调师法自然与个人创造的统一</div>
        </blockquote>

        <p className="lesson-paragraph">
          中国美术史不仅仅是"过去"的历史。从仰韶彩陶的抽象纹饰到当代水墨实验，
          从谢赫六法的理论框架到吴冠中"笔墨等于零"的挑战，中国美术传统始终在
          <b>变与不变之间寻找平衡</b>。变的是风格、技法和时代精神；不变的是
          对"气韵生动"的追求、对笔墨表现力的信仰、以及对自然与心灵和谐统一的
          深切向往。理解这一点，就理解了中国美术最恒久的精神密码。
        </p>

      </div>
    </div>
  );
};
