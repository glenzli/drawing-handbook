import React from 'react';
import { ArtworkImage } from './ArtworkImage';

export const ModernContemporaryLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">现代主义与当代艺术</h1>
        <div className="lesson-title-en">Modernism &amp; Contemporary — The Radical Century of Art Revolution</div>

        <p className="lesson-paragraph">
          从1905年至今的一百二十年间，艺术经历了人类文明史上最剧烈、最多元的变革。如果说
          从文艺复兴到印象派的五个世纪是艺术在<b>再现与表达</b>之间的缓慢钟摆，那么20世纪就是
          钟摆被彻底打碎、碎片四散飞舞的时代。<b>野兽派</b>释放了色彩，<b>立体主义</b>解构了形体，
          <b>抽象主义</b>抛弃了再现，<b>达达</b>嘲讽了艺术本身，<b>波普</b>消解了高低雅俗的边界，
          而<b>观念艺术</b>最终宣告：艺术可以不再是物品，而仅仅是一个思想。
          这一章将带你穿越这段眼花缭乱的旅程——从马蒂斯的烈焰色彩到沃霍尔的复制工厂，
          从马列维奇的黑色方块到史密森的螺旋堤——理解每一次"破坏"背后的建设性意义。
        </p>

        <blockquote className="lesson-quote">
          <p>每一个创造行为首先都是一个破坏行为。</p>
          <div className="lesson-quote-source">—— 巴勃罗·毕加索 (Pablo Picasso)</div>
        </blockquote>

        <div className="lesson-info-box">
          <p>
            <b>阅读提示：</b>本章涵盖的运动数量极多，每个运动都足以写成一本专著。
            这里提供的是一份"地图"而非"百科全书"——帮助你建立总体框架，理解各运动之间的因果逻辑。
            建议结合上一章（印象派与后印象派）连续阅读，理解现代艺术如何从塞尚、梵高、高更的遗产中生长出来。
          </p>
        </div>

        {/* ==================== 1. 野兽派 ==================== */}
        <h2 className="lesson-section-title">一、野兽派 (Fauvism, ~1905–1908)</h2>

        <h3 className="lesson-subsection-title">1.1 "野兽"的诞生</h3>
        <p className="lesson-paragraph">
          1905年巴黎秋季沙龙，一群年轻画家的作品被集中展示在同一个展厅。他们的画面上充斥着
          未经调和的<b>纯色</b>——刺目的红、炫目的蓝、灼热的橙。评论家路易·沃塞勒
          （Louis Vauxcelles）走进展厅，看到中央陈列着一尊文艺复兴风格的小型雕塑，四周环绕着
          这些狂烈的色彩，不禁感叹："多纳泰罗被野兽包围了！"（Donatello parmi les fauves!）
          <span className="term">野兽派<span className="term-en">Fauvism</span></span>之名由此而来。
        </p>
        <p className="lesson-paragraph">
          野兽派的核心理念极其简洁：<b>色彩不必再服从于自然的真实</b>。
          天空可以是红色的，人脸可以是绿色的，只要色彩本身能传达情感和能量。
          这一突破直接继承了后印象派——尤其是<b>梵高</b>的表现性色彩和<b>高更</b>的象征性用色，
          但野兽派将其推向了更极端的境地。印象派追求的是光的"真实"色彩；
          野兽派追求的是心灵的"真实"色彩。
        </p>

        <h3 className="lesson-subsection-title">1.2 马蒂斯：色彩的国王</h3>
        <p className="lesson-paragraph">
          <span className="term">亨利·马蒂斯<span className="term-en">Henri Matisse</span></span>
          （1869–1954）是野兽派无可争议的领袖，也是20世纪最伟大的色彩大师之一。
          他的艺术生涯跨越半个世纪，从野兽派的狂热到晚年剪纸的宁静，始终围绕一个核心追求：
          <b>用色彩创造光</b>。马蒂斯曾说："我梦想的是一种均衡、纯粹而安宁的艺术，
          没有令人不安或沮丧的题材，如同一把舒适的扶手椅，让疲惫的人得以休息。"
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2Ff%2Ffb%2FWoman_with_a_Hat_by_Henri_Matisse%252C_1905.jpg"
            alt="戴帽子的女人"
          />
          <div className="artwork-caption">
            <div className="artwork-title">戴帽子的女人 (Woman with a Hat)</div>
            <div className="artwork-meta">亨利·马蒂斯 · 1905 · 布面油画 · 旧金山现代艺术博物馆</div>
            <div className="artwork-description">
              这幅画在1905年秋季沙龙引起轩然大波。马蒂斯的妻子阿梅莉的脸上抹满了绿色和黄色，
              帽子是一团紫、蓝、红的爆炸。传统观众认为这是一种侮辱，但马蒂斯证明了色彩本身可以成为
              独立于描写对象的表现力量。这幅画被里奥和格特鲁德·斯坦因购藏，开启了现代收藏史的新纪元。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          马蒂斯的另一件里程碑作品是《舞蹈》（La Danse, 1910），这是为俄国收藏家
          谢尔盖·谢楚金（Sergei Shchukin）创作的大型装饰壁画。画面仅使用三种颜色——
          <b>红色的人体、蓝色的天空、绿色的大地</b>——五个裸体人物手拉手在圆圈中狂舞。
          形式被简化到极致，但传达出的原始生命力令人震撼。马蒂斯在这里实现了他的理想：
          用最少的手段创造最大的表现力。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2Fa%2Fa7%2FHenri_Matisse_-_La_danse.jpg"
            alt="舞蹈"
          />
          <div className="artwork-caption">
            <div className="artwork-title">舞蹈 (La Danse)</div>
            <div className="artwork-meta">亨利·马蒂斯 · 1910 · 布面油画 · 圣彼得堡冬宫博物馆</div>
            <div className="artwork-description">
              仅用红、蓝、绿三色，马蒂斯创造了20世纪最具力量感的画面之一。
              五个人物手拉手旋转，形成一个自我封闭的生命环。注意右上角两只手即将接合又未接合的缺口——
              这制造了运动的张力和观者想要"替他们合上"的心理驱动。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          晚年的马蒂斯因病无法站立作画，转而发展出
          <span className="term">剪纸<span className="term-en">Cut-outs</span></span>艺术——
          用剪刀剪出涂了水粉的彩色纸片，再拼贴成大型构图。他称之为"用剪刀作画"。
          这批作品（如《爵士》系列、《蓝色裸体》系列、《蜗牛》）被认为是他一生最自由、最纯粹的创造，
          也预示了20世纪后半叶极简主义和色域绘画的到来。
        </p>

        <h3 className="lesson-subsection-title">1.3 德兰与其他野兽派画家</h3>
        <p className="lesson-paragraph">
          <b>安德烈·德兰</b>（André Derain, 1880–1954）是野兽派的另一位核心人物。
          他1906年的伦敦系列风景画——尤其是对泰晤士河和国会大厦的描绘——用炽烈的纯色
          重新诠释了莫奈三十年前在同一地点的"雾"。莫奈的伦敦笼罩在紫灰色的朦胧中；
          德兰的伦敦则燃烧着橙黄与钴蓝的对比烈焰。
        </p>
        <p className="lesson-paragraph">
          其他重要的野兽派画家包括<b>莫里斯·德·弗拉芒克</b>（Maurice de Vlaminck），
          他将梵高式的激情推向粗犷的极端；<b>拉乌尔·杜菲</b>（Raoul Dufy），
          以轻快装饰性的色彩描绘赛马场和海滨；以及<b>乔治·鲁奥</b>（Georges Rouault），
          他将野兽派的色彩强度与中世纪彩色玻璃窗的黑色轮廓线结合，创造出独特的宗教表现主义。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 理解要点</div>
          <p>
            野兽派的革命性不在于"画得乱"，而在于确立了一个原则：<b>色彩是自主的表现手段</b>，
            不必模仿自然。这个原则一旦确立，就为后续所有抽象艺术打开了大门。
            野兽派本身是短暂的（仅约三年），但其遗产是永久的。
          </p>
        </div>

        {/* ==================== 2. 立体主义 ==================== */}
        <h2 className="lesson-section-title">二、立体主义 (Cubism, ~1907–1920s)</h2>

        <h3 className="lesson-subsection-title">2.1 从塞尚到立体主义</h3>
        <p className="lesson-paragraph">
          如果野兽派解放了色彩，那么<span className="term">立体主义<span className="term-en">Cubism</span></span>
          则解构了形体。这是20世纪最具革命性的艺术运动，它彻底颠覆了自文艺复兴以来统治西方绘画
          五百年的<b>单点透视</b>法则。立体主义的基因可以直接追溯到
          <b>保罗·塞尚</b>（Paul Cézanne）。塞尚曾说"要用圆柱、球体、锥体来处理自然"——
          他将自然形态简化为几何结构，并在同一幅画中采用微妙的多重视角。
          毕加索和布拉克从这一遗产出发，将其推向了逻辑的极端。
        </p>

        <h3 className="lesson-subsection-title">2.2 《亚维农少女》：现代艺术的"大爆炸"</h3>
        <p className="lesson-paragraph">
          1907年，<b>巴勃罗·毕加索</b>（Pablo Picasso, 1881–1973）完成了一幅让所有见到它的人
          都感到震惊和不安的大画——《亚维农少女》。画面上五个裸体女性被分解为棱角分明的几何碎片，
          右侧两个人物的脸部受到<b>非洲面具</b>和<b>伊比利亚雕塑</b>的直接影响，
          呈现出原始的、几乎恐怖的变形。这幅画没有传统的透视深度，没有阴影的柔和过渡，
          没有优雅的人体比例——它是对整个西方古典绘画传统的正面宣战。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2F4%2F4c%2FLes_Demoiselles_d%2527Avignon.jpg"
            alt="亚维农少女"
          />
          <div className="artwork-caption">
            <div className="artwork-title">亚维农少女 (Les Demoiselles d'Avignon)</div>
            <div className="artwork-meta">巴勃罗·毕加索 · 1907 · 布面油画 · 纽约现代艺术博物馆 (MoMA)</div>
            <div className="artwork-description">
              这幅画常被视为"现代艺术的起点"。五个女性形体被打碎成棱角几何，右边两个面孔
              直接受非洲面具影响。注意画面完全没有传统的空间深度——所有形体都被压缩到画布表面。
              毕加索用这幅画宣告：绘画不再是窗口，而是一面墙。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">2.3 分析立体主义与综合立体主义</h3>
        <p className="lesson-paragraph">
          立体主义的发展可分为两个阶段。<span className="term">分析立体主义
          <span className="term-en">Analytical Cubism</span></span>（约1908–1912）
          是毕加索和<b>乔治·布拉克</b>（Georges Braque, 1882–1963）并肩工作的密集探索期。
          在这一阶段，他们将对象从多个角度同时观察，然后将这些视角叠加在同一个画面上。
          物体被分解为半透明的几何平面，犹如被打碎又重新拼合的水晶。色彩被压制到
          几乎单色的灰褐调（所谓的"土色调色板"），以便将注意力完全集中在<b>结构</b>上。
        </p>
        <p className="lesson-paragraph">
          布拉克在这一时期的代表作是《埃斯塔克的房屋》系列（Houses at l'Estaque, 1908）。
          他将普罗旺斯的建筑群简化为层叠的立方体——正是这批作品让评论家马蒂斯说出了"小立方体"
          （petits cubes）的评语，给这个运动贡献了名字。
        </p>
        <p className="lesson-paragraph">
          <span className="term">综合立体主义<span className="term-en">Synthetic Cubism</span></span>
          （约1912–1920s）标志着从分析到建构的转向。画家们不再只是"分解"对象，
          而是开始用各种材料"合成"画面——将报纸碎片、壁纸、沙子、绳子等实物粘贴到画布上，
          创造了<span className="term">拼贴画<span className="term-en">Collage</span></span>这一全新的艺术形式。
          色彩重新回归画面，形式变得更平面化、更装饰性，文字和符号作为视觉元素被直接引入。
        </p>

        <h3 className="lesson-subsection-title">2.4 《格尔尼卡》：立体主义的史诗</h3>
        <p className="lesson-paragraph">
          毕加索一生风格多变——蓝色时期、玫瑰时期、立体主义、新古典主义、超现实主义——
          但他最伟大的单幅作品无疑是1937年的<b>《格尔尼卡》</b>（Guernica）。
          这幅巨型黑白灰壁画是对纳粹德国轰炸西班牙北部巴斯克小镇格尔尼卡的控诉。
          毕加索将立体主义的碎片化语言与表现主义的情感强度结合，创造了20世纪最强大的反战图像：
          尖叫的马、嚎啕的母亲、破碎的士兵、灯泡般冷酷的眼睛。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2F7%2F74%2FGuernica_%2528Picasso%2529.jpg"
            alt="格尔尼卡"
          />
          <div className="artwork-caption">
            <div className="artwork-title">格尔尼卡 (Guernica)</div>
            <div className="artwork-meta">巴勃罗·毕加索 · 1937 · 布面油画 · 马德里索菲亚王后国家艺术中心博物馆</div>
            <div className="artwork-description">
              这幅宽近8米的巨作以灰、黑、白三色绘成，立体主义的破碎形式在这里成为战争暴行的完美视觉隐喻。
              画面中心的受伤战马、左侧嚎叫的母亲与死去的孩子、右上方灯泡形状的冷酷"太阳"，
              共同构成了人类苦难的永恒纪念碑。毕加索说："绘画不是用来装饰公寓的，它是战争的武器。"
            </div>
          </div>
        </div>

        <div className="lesson-info-box">
          <p>
            <b>塞尚→立体主义→抽象：</b>理解这条线索非常重要。塞尚将自然简化为几何形体；
            立体主义将几何形体分解为碎片；而蒙德里安和马列维奇则把碎片进一步纯化为
            纯粹的线条和色块——抽象艺术由此诞生。没有立体主义的中间步骤，
            从写实到抽象的飞跃几乎不可想象。
          </p>
        </div>

        {/* ==================== 3. 表现主义 ==================== */}
        <h2 className="lesson-section-title">三、表现主义 (Expressionism, ~1905–1930s)</h2>

        <h3 className="lesson-subsection-title">3.1 表现主义的精神内核</h3>
        <p className="lesson-paragraph">
          如果说立体主义是一场<b>理智</b>的革命——关乎空间、结构和视觉逻辑的重构，那么
          <span className="term">表现主义<span className="term-en">Expressionism</span></span>
          就是一场<b>情感</b>的革命。表现主义画家不关心物体"看起来像什么"，
          只关心它们"感觉像什么"。他们通过扭曲形体、激化色彩、粗暴笔触来传达内心的焦虑、
          恐惧、狂喜或绝望。这一运动主要发生在德国和北欧，与法国的理性传统形成鲜明对照。
        </p>

        <h3 className="lesson-subsection-title">3.2 先驱：蒙克——《呐喊》</h3>
        <p className="lesson-paragraph">
          挪威画家<b>爱德华·蒙克</b>（Edvard Munch, 1863–1944）虽然比德国表现主义运动年长一代，
          但他的作品——尤其是《呐喊》（The Scream, 1893）——是表现主义精神最完美的图像化身。
          蒙克在日记中写道："我和两个朋友走在路上——太阳正在落山——突然天空变成了血红色——
          我停住脚步，感到筋疲力尽，靠在栏杆上——在峡湾和城市的上空有血一样的火焰——
          我的朋友们继续走着——我站在那里因焦虑而颤抖——我感到自然中传来一声巨大的、无尽的尖叫。"
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fc%2Fc5%2FEdvard_Munch%252C_1893%252C_The_Scream%252C_oil%252C_tempera_and_pastel_on_cardboard%252C_91_x_73_cm%252C_National_Gallery_of_Norway.jpg"
            alt="呐喊"
          />
          <div className="artwork-caption">
            <div className="artwork-title">呐喊 (The Scream)</div>
            <div className="artwork-meta">爱德华·蒙克 · 1893 · 纸板上油彩、蛋彩与粉彩 · 奥斯陆国家美术馆</div>
            <div className="artwork-description">
              现代焦虑的终极图腾。蒙克将内心的恐惧投射到整个风景中——天空的血色波纹、
              峡湾的扭曲倒影与中央那个骷髅般的人物融为一体。这不是一个人在尖叫，
              而是整个宇宙在尖叫。蒙克创造了四个版本，此为1893年的蛋彩-油画版。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.3 桥社与蓝骑士</h3>
        <p className="lesson-paragraph">
          德国表现主义有两个主要团体。<span className="term">桥社
          <span className="term-en">Die Brücke</span></span>（1905–1913）成立于德累斯顿，
          核心成员包括<b>恩斯特·路德维希·基尔希纳</b>（Ernst Ludwig Kirchner）、
          <b>埃米尔·诺尔德</b>（Emil Nolde）、卡尔·施密特-罗特鲁夫等。
          他们的作品以粗犷的笔触、刺目的色彩对比和简化到近乎粗糙的形体为特征。
          基尔希纳的柏林街景系列（如《柏林街景》，1913）捕捉了大都市的紧张与疏离——
          行人被拉长为棱角分明的楔形，色彩在酸性绿与毒药紫之间碰撞。
        </p>
        <p className="lesson-paragraph">
          <span className="term">蓝骑士<span className="term-en">Der Blaue Reiter</span></span>
          （1911–1914）成立于慕尼黑，核心成员包括<b>瓦西里·康定斯基</b>（Wassily Kandinsky）、
          <b>弗朗茨·马尔克</b>（Franz Marc）和<b>奥古斯特·麦克</b>（August Macke）。
          与桥社的原始粗犷不同，蓝骑士追求的是一种更<b>精神化、音乐化</b>的表现。
          马尔克用宝蓝色和金色描绘动物——《蓝马》（Blue Horse, 1911）系列中，
          马匹的形体被简化为流动的曲线，色彩如同祈祷般纯净。
          康定斯基则走得更远——他将从自然中走向完全的抽象，我们将在下一节详述。
        </p>

        <h3 className="lesson-subsection-title">3.4 席勒：扭曲的身体诗学</h3>
        <p className="lesson-paragraph">
          奥地利画家<b>埃贡·席勒</b>（Egon Schiele, 1890–1918）是表现主义在人体描绘领域的极端代表。
          他笔下的人物——大量是自画像——瘦骨嶙峋、扭曲痉挛，皮肤呈现出病态的橙色和灰绿色，
          眼神空洞而灼热。席勒在克里姆特优雅的装饰主义之上叠加了一层<b>残酷的坦诚</b>：
          身体不再是美的载体，而是焦虑、欲望和死亡意识的战场。
          他仅活了28岁，却留下了约3000幅素描和300幅油画，其中很多在今天仍令观者不安。
        </p>

        <blockquote className="lesson-quote">
          <p>艺术不可能是现代的。艺术永远是永恒的。</p>
          <div className="lesson-quote-source">—— 埃贡·席勒 (Egon Schiele)</div>
        </blockquote>

        {/* ==================== 4. 抽象主义 ==================== */}
        <h2 className="lesson-section-title">四、抽象主义 (Abstraction, ~1910–1940s)</h2>

        <h3 className="lesson-subsection-title">4.1 哲学的飞跃：没有对象的艺术</h3>
        <p className="lesson-paragraph">
          <span className="term">抽象艺术<span className="term-en">Abstract Art</span></span>
          的诞生是20世纪艺术史上最根本的事件之一。从洞穴壁画到印象派，
          三万年的绘画史始终以"再现可见世界"为基本前提——即使是最自由的画家，
          画面中也总有可辨认的物体。抽象主义彻底切断了这条脐带：
          <b>一幅画可以不描绘任何东西</b>，仅凭线条、色彩、形状和肌理本身来表达意义。
          这不仅是一种风格的变化，更是一种<b>本体论层面的转变</b>——
          艺术的本质从"再现"转向了"存在"。
        </p>

        <h3 className="lesson-subsection-title">4.2 康定斯基：抽象的先知</h3>
        <p className="lesson-paragraph">
          <b>瓦西里·康定斯基</b>（Wassily Kandinsky, 1866–1944）被广泛视为
          第一位自觉创作完全抽象绘画的艺术家（约1910–1913年）。他的理论著作
          《论艺术中的精神》（Concerning the Spiritual in Art, 1911）是抽象艺术的奠基文献。
          康定斯基提出：色彩和形状像音乐的音符一样，可以直接触动人的灵魂，
          无需通过描绘可辨认的物体作为中介。黄色是"进攻性的"，蓝色是"精神性的"，
          圆形代表"宁静"，三角形代表"紧张"——他构建了一整套色彩-形状-情感的对应体系。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fb%2Fb4%2FVassily_Kandinsky%252C_1913_-_Composition_7.jpg"
            alt="构成第七号"
          />
          <div className="artwork-caption">
            <div className="artwork-title">构成第七号 (Composition VII)</div>
            <div className="artwork-meta">瓦西里·康定斯基 · 1913 · 布面油画 · 莫斯科特列季亚科夫画廊</div>
            <div className="artwork-description">
              康定斯基将此画视为自己最复杂的作品，为此做了三十多幅草图和习作。
              画面是色彩、线条和形状的交响乐——没有任何可辨识的物体，
              却传达出洪水、复活和末日般的史诗感。他用"Composition"（构成）
              这个词来命名他最重要的作品，刻意类比音乐中的"作曲"。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">4.3 蒙德里安：新造型主义</h3>
        <p className="lesson-paragraph">
          如果康定斯基的抽象是"热抽象"——充满有机形态和情感爆发，那么
          <b>皮特·蒙德里安</b>（Piet Mondrian, 1872–1944）的抽象就是"冷抽象"——
          理性、秩序、几何。蒙德里安从印象主义出发，经过立体主义的过渡，最终在1920年前后
          确立了他标志性的风格：<b>水平线与垂直线构成的网格，格中填充红、黄、蓝三原色或白色</b>。
          他将这种风格命名为<span className="term">新造型主义
          <span className="term-en">Neoplasticism</span></span>，并与
          <span className="term">风格派<span className="term-en">De Stijl</span></span>
          运动的同仁一起推广。
        </p>
        <p className="lesson-paragraph">
          蒙德里安相信，通过将艺术还原为最基本的元素——直线与三原色——
          可以揭示隐藏在自然表象背后的<b>宇宙秩序</b>。他的网格画不是装饰，
          而是一种形而上学的宣言：世界的本质是和谐的比例关系，艺术的使命是将这种和谐提纯并呈现。
          他的影响远超绘画本身——现代建筑（密斯·凡·德·罗）、平面设计、时尚（伊夫·圣罗兰的蒙德里安裙）
          都深受其影响。
        </p>

        <h3 className="lesson-subsection-title">4.4 马列维奇：至上主义与"绘画的零度"</h3>
        <p className="lesson-paragraph">
          俄国画家<b>卡西米尔·马列维奇</b>（Kazimir Malevich, 1879–1935）走得比任何人都远。
          1915年，他在彼得格勒的"0,10"展览上展出了一幅惊世之作：
          白色画布上的一个<b>黑色正方形</b>。这就是
          <span className="term">至上主义<span className="term-en">Suprematism</span></span>
          的宣言——马列维奇称之为"绘画的零度"。他剥去了绘画的一切——主题、物体、空间、
          甚至色彩的丰富性——只剩下最纯粹的几何形式在白色虚空中漂浮。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F5%2F57%2FMalevich.black-square.jpg"
            alt="黑色正方形"
          />
          <div className="artwork-caption">
            <div className="artwork-title">黑色正方形 (Black Square)</div>
            <div className="artwork-meta">卡西米尔·马列维奇 · 1915 · 布面油画 · 莫斯科特列季亚科夫画廊</div>
            <div className="artwork-description">
              这可能是艺术史上最激进的单幅作品。白底上一个黑方块——马列维奇称之为"绘画的零度"，
              意即抛弃了一切再现之后，绘画所能达到的最纯粹的起点。在"0,10"展览中，
              这幅画被悬挂在房间的角落——传统上是悬挂圣像画的位置——暗示它是新时代的图腾。
            </div>
          </div>
        </div>

        <div className="lesson-info-box">
          <p>
            <b>抽象的三条路径：</b>20世纪早期的抽象形成了三条平行路径。
            <b>康定斯基</b>的"抒情抽象"——有机形态、音乐性、情感驱动；
            <b>蒙德里安</b>的"几何抽象"——直线、原色、宇宙秩序；
            <b>马列维奇</b>的"至上抽象"——极端还原、形而上学的虚空。
            这三条路径至今仍是抽象艺术的三个基本方向。
          </p>
        </div>

        {/* ==================== 5. 达达与超现实主义 ==================== */}
        <h2 className="lesson-section-title">五、达达与超现实主义 (Dada &amp; Surrealism, ~1916–1960s)</h2>

        <h3 className="lesson-subsection-title">5.1 达达：反艺术的艺术</h3>
        <p className="lesson-paragraph">
          1916年，第一次世界大战正在将欧洲撕碎。在中立国瑞士的苏黎世，一群流亡的诗人和艺术家
          在一家名叫"伏尔泰酒馆"（Cabaret Voltaire）的小酒吧里聚会，创造了
          <span className="term">达达<span className="term-en">Dada</span></span>运动。
          "达达"这个词没有任何意义——据说是随机从词典里找到的，意为"木马"或什么也不是——
          这正是达达的精神：<b>如果理性和文明能导致如此疯狂的屠杀，那么理性本身就应该被嘲弄</b>。
          达达反对一切——反对艺术、反对逻辑、反对传统、甚至反对达达自身。
        </p>
        <p className="lesson-paragraph">
          达达运动中最具颠覆性的人物是<b>马塞尔·杜尚</b>（Marcel Duchamp, 1887–1968）。
          1917年，他将一个普通的瓷质小便器签上"R. Mutt"的名字，命名为《泉》（Fountain），
          提交给纽约独立艺术家协会的展览。这件
          <span className="term">现成品<span className="term-en">Readymade</span></span>
          提出了一个至今仍在回响的问题：<b>是什么使一件物品成为艺术品？</b>
          是手工制作的技巧？是美的品质？还是艺术家的选择和命名行为？
          杜尚的回答颠覆了一切传统：艺术品不是被"创造"的，而是被"指定"的。
        </p>

        <blockquote className="lesson-quote">
          <p>我对绘画作为视觉享受感到厌倦。我想将绘画重新用于心智的服务。</p>
          <div className="lesson-quote-source">—— 马塞尔·杜尚 (Marcel Duchamp)</div>
        </blockquote>

        <h3 className="lesson-subsection-title">5.2 超现实主义：梦境的帝国</h3>
        <p className="lesson-paragraph">
          达达的破坏性能量在1920年代被<span className="term">超现实主义
          <span className="term-en">Surrealism</span></span>吸收和转化。
          1924年，法国诗人<b>安德烈·布勒东</b>（André Breton）发表《超现实主义宣言》，
          宣布艺术应该探索<b>无意识</b>（the unconscious）的领域——
          梦境、幻想、自动写作、非理性联想。超现实主义深受弗洛伊德精神分析学说的影响，
          相信真实的现实不在清醒的理性世界中，而在梦的逻辑里。
        </p>

        <h4 className="lesson-h4">萨尔瓦多·达利：偏执狂的精密方法</h4>
        <p className="lesson-paragraph">
          <b>萨尔瓦多·达利</b>（Salvador Dalí, 1904–1989）是超现实主义最著名的面孔。
          他发展了一种他称为"偏执狂批判法"（paranoiac-critical method）的创作方法——
          有意识地模拟偏执狂的幻觉状态，在日常物品中"看到"隐藏的图像。
          他最著名的作品《记忆的永恒》（The Persistence of Memory, 1931）
          中那些<b>融化的时钟</b>已成为超现实主义最广为人知的图标。
          达利以学院派的精密写实技法来描绘完全非理性的场景，
          制造出一种令人不安的"照片般真实的噩梦"效果。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2Fd%2Fdd%2FThe_Persistence_of_Memory.jpg"
            alt="记忆的永恒"
          />
          <div className="artwork-caption">
            <div className="artwork-title">记忆的永恒 (The Persistence of Memory)</div>
            <div className="artwork-meta">萨尔瓦多·达利 · 1931 · 布面油画 · 纽约现代艺术博物馆 (MoMA)</div>
            <div className="artwork-description">
              超现实主义最具辨识度的图像。柔软融化的时钟暗示时间在潜意识中的流动性——
              在梦里，时间不是线性的，而是可弯曲、可融化的。
              达利用精确的写实技法来描绘不可能的场景，使荒诞获得了一种虚假的可信度。
              注意前景中那个融化的形体——据达利自述，灵感来自于一块正在融化的卡门贝尔奶酪。
            </div>
          </div>
        </div>

        <h4 className="lesson-h4">马格利特：图像的背叛</h4>
        <p className="lesson-paragraph">
          比利时画家<b>勒内·马格利特</b>（René Magritte, 1898–1967）的超现实主义走的是另一条路。
          他的画面不像达利那样充满融化和变形，而是以冷静、几乎平淡的写实风格描绘日常物品——
          但将它们置于不可能的、矛盾的情境中。他最著名的作品《形象的叛逆》
          （The Treachery of Images, 1929）画了一个烟斗，下面写着"这不是一个烟斗"
          （Ceci n'est pas une pipe）——因为它确实不是烟斗，它只是一幅烟斗的<b>画</b>。
          这种对表征与现实之间关系的追问，使马格利特成为后现代哲学（尤其是福柯）的视觉先知。
        </p>
        <p className="lesson-paragraph">
          马格利特的另一件标志性作品《人子》（The Son of Man, 1964）——
          一个穿着西装戴着圆顶礼帽的男人，脸被一个悬浮的青苹果遮住——
          探讨了<b>可见与隐藏</b>的辩证关系：我们最想看到的东西恰恰被挡住了，
          而正是这个遮挡激发了更强烈的观看欲望。
        </p>

        <h4 className="lesson-h4">恩斯特与弗里达·卡罗</h4>
        <p className="lesson-paragraph">
          <b>马克斯·恩斯特</b>（Max Ernst, 1891–1976）发明了
          <span className="term">擦印法<span className="term-en">Frottage</span></span>
          （将纸放在有纹理的表面上用铅笔摩擦）和
          <span className="term">刮印法<span className="term-en">Grattage</span></span>
          （在画布颜料上刮出纹理），将偶然性和自动性引入绘画过程。
          他的作品充满了森林、鸟类和幻想生物的意象，介于梦境和神话之间。
        </p>
        <p className="lesson-paragraph">
          <b>弗里达·卡罗</b>（Frida Kahlo, 1907–1954）虽然不完全认同超现实主义的标签
          （她曾说"他们以为我是超现实主义者，但我不是。我从不画梦境，我画我自己的现实"），
          但她的自画像无疑具有超现实主义的品质。她将身体的疼痛、情感的创伤和墨西哥的文化符号
          编织成一种独特的<b>自传式象征主义</b>——破碎的脊柱、流血的心脏、交织的藤蔓和动物
          都是她内心景观的精确映射。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2F1%2F1e%2FFrida_Kahlo_%2528self_portrait%2529.jpg"
            alt="弗里达·卡罗自画像"
          />
          <div className="artwork-caption">
            <div className="artwork-title">戴荆棘项链和蜂鸟的自画像 (Self-Portrait with Thorn Necklace and Hummingbird)</div>
            <div className="artwork-meta">弗里达·卡罗 · 1940 · 布面油画 · 德克萨斯大学奥斯汀分校</div>
            <div className="artwork-description">
              卡罗将个人痛苦转化为普遍的艺术符号。荆棘项链刺入她的脖子——暗示基督的苦难和她自身的身体折磨；
              死去的蜂鸟在许多墨西哥传统中是爱情护身符；黑猫象征厄运，猴子代表她未能拥有的孩子。
              每一幅卡罗的自画像都是一部密码化的自传。
            </div>
          </div>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 达达 vs 超现实主义</div>
          <p>
            达达是<b>否定性的</b>——它要摧毁一切，包括艺术本身；超现实主义是<b>肯定性的</b>——
            它要建设新的创作方法论，开拓无意识的领域。达达说"不"，超现实主义说"是，但在梦里"。
            许多达达艺术家后来加入了超现实主义运动，可以将超现实主义视为达达的建设性继承者。
          </p>
        </div>

        {/* ==================== 6. 抽象表现主义 ==================== */}
        <h2 className="lesson-section-title">六、抽象表现主义 (Abstract Expressionism, ~1940s–1960s)</h2>

        <h3 className="lesson-subsection-title">6.1 艺术之都从巴黎到纽约</h3>
        <p className="lesson-paragraph">
          第二次世界大战彻底改变了全球艺术的权力地图。大量欧洲前卫艺术家
          ——蒙德里安、恩斯特、达利、布勒东等——流亡美国，将现代主义的种子带到了纽约。
          战后的美国凭借强大的经济实力和文化自信，催生了第一个真正的<b>美国本土前卫运动</b>：
          <span className="term">抽象表现主义<span className="term-en">Abstract Expressionism</span></span>
          ，也被称为"纽约画派"（New York School）。从此，世界艺术的中心从巴黎转移到了纽约。
        </p>
        <p className="lesson-paragraph">
          抽象表现主义不是一种统一的风格，而是一群在纽约活动的画家共享的某些<b>态度</b>：
          对大尺幅的偏爱（画布常大到覆盖整面墙），对绘画过程本身的重视（行为即作品），
          以及一种源自存在主义哲学的<b>英雄式的个人主义</b>——
          每一笔都是画家在虚空中的存在性宣言。
        </p>

        <h3 className="lesson-subsection-title">6.2 波洛克：行动绘画</h3>
        <p className="lesson-paragraph">
          <b>杰克逊·波洛克</b>（Jackson Pollock, 1912–1956）是抽象表现主义最具代表性的人物。
          他从1947年左右开始发展他标志性的
          <span className="term">滴画<span className="term-en">Drip Painting</span></span>技法：
          将巨大的画布铺在地板上，然后用棍子蘸取工业涂料，在画布上方挥舞、滴溅、泼洒。
          他围绕画布行走和舞动，整个身体参与到绘画过程中——评论家哈罗德·罗森伯格
          （Harold Rosenberg）将此命名为<span className="term">行动绘画
          <span className="term-en">Action Painting</span></span>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2F4%2F4a%2FNo._5%252C_1948.jpg"
            alt="1948年第5号"
          />
          <div className="artwork-caption">
            <div className="artwork-title">第5号，1948 (No. 5, 1948)</div>
            <div className="artwork-meta">杰克逊·波洛克 · 1948 · 纤维板上油画 · 私人收藏</div>
            <div className="artwork-description">
              波洛克的滴画看似混乱，实则具有复杂的内在秩序。研究者发现他的画面中存在
              分形（fractal）结构——与自然中树枝分叉、河流冲刷的模式类似。
              波洛克将画布变成了竞技场——重要的不是画面"像什么"，而是画家在这个竞技场中的行动本身。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">6.3 罗斯科：色域绘画</h3>
        <p className="lesson-paragraph">
          <b>马克·罗斯科</b>（Mark Rothko, 1903–1970）代表了抽象表现主义的另一极。
          与波洛克的暴烈行动截然不同，罗斯科追求的是一种深沉的、近乎宗教性的冥想体验。
          他的成熟风格极其简洁：巨大的画布上，两到三个矩形色块层层叠加，边缘柔和、渗透，
          仿佛在呼吸。这些色块不是在画布"上面"，而是仿佛从画布"里面"发出微光——
          他称之为<span className="term">色域绘画<span className="term-en">Color Field Painting</span></span>。
        </p>
        <p className="lesson-paragraph">
          罗斯科坚持他的绘画不是关于色彩或形式的抽象练习，而是关于<b>人类最基本的情感</b>：
          "悲剧、狂喜、命运"。他要求观者在离画作很近的距离——大约18英寸——观看，
          让巨大的色彩充满视野，产生一种被色彩"包裹"甚至"吞没"的体验。
          许多观者在他的画前落泪——罗斯科说："如果你被我画中的色彩关系感动了，
          那你的体验和我创作时的体验是相似的。"
        </p>

        <h3 className="lesson-subsection-title">6.4 德·库宁与存在性姿态</h3>
        <p className="lesson-paragraph">
          <b>威廉·德·库宁</b>（Willem de Kooning, 1904–1997）在行动绘画和色域绘画之间
          开辟了第三条道路。他的"女人"系列（Woman I–VI, 1950–1953）将人体——
          尤其是女性身体——与激烈的抽象笔触融合，创造出既狂暴又诱惑的图像。
          德·库宁反复涂抹、刮去、重画，画面上可以看到多层挣扎的痕迹。
          他的创作过程本身就是一种存在主义的戏剧——每一笔都是选择，每一次覆盖都是否定和重新开始。
        </p>

        <blockquote className="lesson-quote">
          <p>内容是对内容的一瞥。</p>
          <div className="lesson-quote-source">—— 威廉·德·库宁 (Willem de Kooning)</div>
        </blockquote>

        <div className="lesson-warning-box">
          <p>
            <b>常见误解：</b>"抽象表现主义 = 随便画"。事实恰恰相反。波洛克对画面的节奏和密度
            有极其精准的控制；罗斯科为了让色块"发光"，有时要叠加多达20层半透明的薄涂。
            抽象表现主义的"自由"不是没有纪律的自由，而是在极高的技术控制之上的自由。
          </p>
        </div>

        {/* ==================== 7. 波普艺术 ==================== */}
        <h2 className="lesson-section-title">七、波普艺术 (Pop Art, ~1950s–1970s)</h2>

        <h3 className="lesson-subsection-title">7.1 大众文化进入美术馆</h3>
        <p className="lesson-paragraph">
          如果说抽象表现主义是精英的、内省的、带有存在主义悲壮感的，那么
          <span className="term">波普艺术<span className="term-en">Pop Art</span></span>
          就是它的完美对立面——通俗的、外向的、欢快而冷漠的。波普艺术家们将目光从
          画家的内心世界转向了<b>大众消费文化</b>的外部世界：超市商品、好莱坞明星、
          漫画书、广告、电视——一切充斥着战后美国生活的廉价复制品和闪亮表面。
        </p>
        <p className="lesson-paragraph">
          波普的先声可以追溯到英国。1956年，<b>理查德·汉密尔顿</b>（Richard Hamilton）
          创作了拼贴画《究竟是什么使今日家庭如此不同、如此有魅力？》
          （Just what is it that makes today's homes so different, so appealing?），
          将健美男、内衣女郎、电视机、罐头火腿、真空吸尘器等消费品图像拼合成一个讽刺性的
          "理想家庭"场景。这件小作品被视为波普艺术的起点之一。
        </p>

        <h3 className="lesson-subsection-title">7.2 安迪·沃霍尔：复制的天才</h3>
        <p className="lesson-paragraph">
          <b>安迪·沃霍尔</b>（Andy Warhol, 1928–1987）是波普艺术最著名的代表，
          也是20世纪后半叶最有影响力的艺术家之一。他的核心策略是<b>机械复制</b>：
          用丝网印刷技术将商业图像——金宝汤罐头、可口可乐瓶、美元钞票——
          大量复制到画布上。这种做法直接挑战了传统艺术的核心价值：
          原创性、手工痕迹、独一无二性。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fen%2F7%2F7e%2FCampbell%2527s_Soup_Cans_MOMA_reduced_80%2525.jpg"
            alt="金宝汤罐头"
          />
          <div className="artwork-caption">
            <div className="artwork-title">金宝汤罐头 (Campbell's Soup Cans)</div>
            <div className="artwork-meta">安迪·沃霍尔 · 1962 · 丝网印刷 · 纽约现代艺术博物馆 (MoMA)</div>
            <div className="artwork-description">
              32幅画，每幅描绘一种不同口味的金宝汤罐头。沃霍尔选择这个题材的理由很简单：
              "我每天午餐都喝金宝汤。二十年了，反复是同一件事。"
              通过将日常消费品提升为"艺术"，沃霍尔模糊了高雅艺术与商业设计之间的界限。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          沃霍尔的另一个标志性系列是名人肖像——尤其是
          <b>玛丽莲·梦露</b>（Marilyn Monroe）系列。他在梦露1962年去世后，
          使用她的一张宣传照为基础，通过丝网印刷反复复制，变换颜色——
          荧光粉、电蓝、酸黄。这些作品探讨了<b>名人崇拜与死亡</b>的关系：
          在无限复制中，个体性消失了，留下的只是一个空洞但不可磨灭的图像。
          沃霍尔的"工厂"（Factory）既是工作室也是社交场，
          他将艺术家的角色从孤独的创造者变成了大众文化的<b>策展人</b>和<b>品牌</b>。
        </p>

        <h3 className="lesson-subsection-title">7.3 利希滕斯坦：漫画即高级艺术</h3>
        <p className="lesson-paragraph">
          <b>罗伊·利希滕斯坦</b>（Roy Lichtenstein, 1923–1997）以放大的漫画书画面著称。
          他将漫画中的单个画格提取出来，放大到巨幅画布上，保留甚至强调了
          <span className="term">本戴点<span className="term-en">Ben-Day dots</span></span>
          ——廉价印刷品特有的网点图案。他最著名的作品之一《轰！》（Whaam!, 1963）
          描绘了一架战斗机发射导弹击中另一架飞机的漫画场景——暴力被简化为一个平面化的、
          几乎愉快的视觉符号。利希滕斯坦追问的问题是：
          当大众传媒已经将一切——包括战争和爱情——简化为消费性图像时，
          "严肃艺术"还能做什么？
        </p>

        <blockquote className="lesson-quote">
          <p>在未来，每个人都能成名十五分钟。</p>
          <div className="lesson-quote-source">—— 安迪·沃霍尔 (Andy Warhol)</div>
        </blockquote>

        <div className="lesson-info-box">
          <p>
            <b>"高级艺术"的终结？</b>波普艺术最深远的影响是消解了"高级艺术"（high art）
            和"低级文化"（low culture）之间的等级边界。在波普之后，
            超市的罐头标签和伦勃朗的自画像在理论上享有同等的审美合法性。
            这一观念直接导向了后现代主义——一切皆可混搭、挪用、重新语境化。
          </p>
        </div>

        {/* ==================== 8. 极简主义、观念艺术与当代走向 ==================== */}
        <h2 className="lesson-section-title">八、极简主义、观念艺术与当代走向</h2>

        <h3 className="lesson-subsection-title">8.1 极简主义："少即是多"的极致</h3>
        <p className="lesson-paragraph">
          <span className="term">极简主义<span className="term-en">Minimalism</span></span>
          （约1960s–1970s）将抽象推向了最终的逻辑结论：消除一切多余，
          只保留最基本的形式。<b>唐纳德·贾德</b>（Donald Judd, 1928–1994）
          的标志性作品是一系列相同尺寸的金属或木质长方体盒子，等距排列在墙上。
          没有手工痕迹，没有象征意义，没有情感表达——只有物体本身的存在。
          贾德坚称他的作品不是雕塑，而是"特定物体"（specific objects）。
        </p>
        <p className="lesson-paragraph">
          <b>丹·弗拉文</b>（Dan Flavin, 1933–1996）用工业生产的荧光灯管作为唯一的创作媒介。
          他将彩色灯管以各种角度和组合安装在墙壁和角落，用纯粹的光和色彩改变了整个空间的感知。
          弗拉文的作品证明了艺术可以用最廉价的工业材料创造出最深沉的审美体验。
          <b>弗兰克·斯特拉</b>（Frank Stella）早期的黑色条纹绘画则宣言般地声称：
          "你看到的就是你看到的"（What you see is what you see）——
          绘画不隐藏任何东西，不象征任何东西，它就是它自己。
        </p>

        <h3 className="lesson-subsection-title">8.2 观念艺术：思想大于物体</h3>
        <p className="lesson-paragraph">
          <span className="term">观念艺术<span className="term-en">Conceptual Art</span></span>
          （约1960s–1970s）做出了最彻底的宣告：<b>艺术的本质是观念，不是物体</b>。
          <b>索尔·勒维特</b>（Sol LeWitt, 1928–2007）在1967年的重要文章中写道：
          "观念成为制造艺术的机器"（The idea becomes a machine that makes the art）。
          他的"墙绘"（Wall Drawings）提供的只是一套书面指令——
          "在墙上画一条从左上角到右下角的直线"——任何人都可以执行，
          结果可能每次不同，但作品的"身份"由指令而非执行来定义。
        </p>
        <p className="lesson-paragraph">
          <b>约瑟夫·科苏思</b>（Joseph Kosuth, b.1945）的《一把和三把椅子》
          （One and Three Chairs, 1965）并列展示了一把真椅子、一张椅子的照片
          和一段词典里"椅子"的定义文字——追问"椅子"这个概念的本质究竟栖居在哪里。
          这类作品使"艺术"的定义本身成为了艺术探讨的主题——杜尚在1917年开启的追问，
          在观念艺术这里获得了最系统的展开。
        </p>

        <h3 className="lesson-subsection-title">8.3 大地艺术：地球即画布</h3>
        <p className="lesson-paragraph">
          <span className="term">大地艺术<span className="term-en">Land Art / Earth Art</span></span>
          将艺术的舞台从画廊搬到了自然景观中。<b>罗伯特·史密森</b>（Robert Smithson, 1938–1973）
          最著名的作品《螺旋堤》（Spiral Jetty, 1970）是在犹他州大盐湖中用泥土、盐晶和
          玄武岩筑成的一条巨型螺旋，长约460米。这件作品随着湖水的涨落而时隐时现，
          与自然力量共同完成着缓慢的、无限期的创作。
        </p>
        <p className="lesson-paragraph">
          <b>克里斯托和让-克劳德</b>（Christo and Jeanne-Claude）夫妇则以"包裹"
          （wrapping）著称——他们用巨大的织物包裹了柏林国会大厦、巴黎的新桥、
          迈阿密的岛屿、甚至加利福尼亚的海岸线。这些临时性的巨型装置
          改变了人们对熟悉环境的感知——被布包裹的建筑突然变得陌生而美丽，
          仿佛一件巨大的礼物等待被拆开。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fe%2Fe4%2FSpiral-jetty-from-rozel-point.png"
            alt="螺旋堤"
          />
          <div className="artwork-caption">
            <div className="artwork-title">螺旋堤 (Spiral Jetty)</div>
            <div className="artwork-meta">罗伯特·史密森 · 1970 · 泥土、盐晶、玄武岩 · 犹他州大盐湖</div>
            <div className="artwork-description">
              大地艺术最具标志性的作品。一条460米长的螺旋从湖岸向湖中延伸，
              由6650吨黑色玄武岩和泥土筑成。它随湖水的涨落而出没，
              被盐晶覆盖后变成白色——自然成为作品的共同创作者。
              史密森用这件作品挑战了艺术的永恒性：它注定要被侵蚀、被淹没、又重新浮现。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.4 装置艺术、行为艺术与影像艺术</h3>
        <p className="lesson-paragraph">
          20世纪后半叶还见证了一系列超越传统媒介边界的艺术形式的兴起。
          <span className="term">装置艺术<span className="term-en">Installation Art</span></span>
          改变了整个空间——观者不再"看"一件作品，而是"进入"一件作品。
          草间弥生（Yayoi Kusama）的"无限镜屋"系列用镜面和LED灯创造出无尽反射的宇宙空间；
          安尼施·卡普尔（Anish Kapoor）的巨型雕塑则以弯曲的反射面扭曲了整个城市景观。
        </p>
        <p className="lesson-paragraph">
          <span className="term">行为艺术<span className="term-en">Performance Art</span></span>
          用艺术家的身体取代画布。玛丽娜·阿布拉莫维奇（Marina Abramović）
          在2010年MoMA的《艺术家在场》（The Artist Is Present）中，
          连续三个月每天在桌前静坐，与对面的陌生人对视——将"共在"本身提纯为艺术。
          <span className="term">影像艺术<span className="term-en">Video Art</span></span>
          从白南准（Nam June Paik）的电视雕塑到比尔·维奥拉（Bill Viola）的慢镜头水中人物，
          探索了运动影像作为艺术媒介的独特可能性。
        </p>

        <h3 className="lesson-subsection-title">8.5 数字艺术与AI艺术：最新的前沿</h3>
        <p className="lesson-paragraph">
          进入21世纪，数字技术正在从根本上改变艺术的创作和传播方式。
          <span className="term">数字艺术<span className="term-en">Digital Art</span></span>
          涵盖了从计算机生成图像、交互装置到虚拟现实体验的广阔领域。
          <b>拉斐尔·罗扎诺-海默</b>（Rafael Lozano-Hemmer）的交互装置让观众的身体动作
          控制建筑表面的光影；<b>teamLab</b>团队创造了沉浸式的数字花海和瀑布。
        </p>
        <p className="lesson-paragraph">
          最近几年，<span className="term">AI艺术<span className="term-en">AI Art</span></span>
          成为最具争议的前沿。2018年，由AI生成的肖像画《埃德蒙·德·贝拉米》
          在佳士得拍卖行以43万美元成交。生成式AI工具使得任何人都能通过文字描述创造图像——
          这再次提出了杜尚在一百年前提出的问题：<b>创造力的本质是什么？
          艺术家的角色是什么？</b>是手工技巧？是审美判断？还是概念的选择？
          这些问题在AI时代获得了前所未有的紧迫性。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 "艺术向何处去？"</div>
          <p>
            回顾120年的现代与当代艺术史，一个清晰的趋势是：<b>艺术的边界不断扩展</b>——
            从画布到装置，从物体到观念，从画廊到荒野，从手工到数字。
            每一次扩展都伴随着"这还是艺术吗？"的质疑，而历史的回答似乎总是：是的，这也是艺术。
            在AI时代，这个问题再次被尖锐地提出。也许更有意义的问题不是"这是不是艺术"，
            而是"这件作品给人类带来了什么样的体验和思考"。
          </p>
        </div>

        {/* ==================== 9. 总览表 ==================== */}
        <h2 className="lesson-section-title">九、现代艺术运动总览表</h2>

        <p className="lesson-paragraph">
          下表汇总了本章涵盖的所有主要现代艺术运动，帮助你建立清晰的时间线和比较框架。
          注意，许多运动在时间上是重叠的——20世纪的艺术不是线性接力，而是多声部的合唱。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>运动</th>
                <th>时期</th>
                <th>核心理念</th>
                <th>代表艺术家</th>
                <th>代表作品</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>野兽派</b><br/>Fauvism</td>
                <td>1905–1908</td>
                <td>色彩独立于自然；表现而非再现</td>
                <td>马蒂斯、德兰、弗拉芒克</td>
                <td>《戴帽子的女人》《舞蹈》</td>
              </tr>
              <tr>
                <td><b>立体主义</b><br/>Cubism</td>
                <td>1907–1920s</td>
                <td>多视角同时呈现；形体几何化分解</td>
                <td>毕加索、布拉克、格里斯</td>
                <td>《亚维农少女》《格尔尼卡》</td>
              </tr>
              <tr>
                <td><b>表现主义</b><br/>Expressionism</td>
                <td>1905–1930s</td>
                <td>主观情感优先；变形与激化色彩</td>
                <td>蒙克、基尔希纳、席勒、诺尔德</td>
                <td>《呐喊》《柏林街景》</td>
              </tr>
              <tr>
                <td><b>抽象主义</b><br/>Abstraction</td>
                <td>1910–1940s</td>
                <td>艺术不必再现可见物体；纯形式表达</td>
                <td>康定斯基、蒙德里安、马列维奇</td>
                <td>《构成第七号》《黑色正方形》</td>
              </tr>
              <tr>
                <td><b>达达</b><br/>Dada</td>
                <td>1916–1924</td>
                <td>反艺术、反逻辑；偶然与荒诞</td>
                <td>杜尚、阿尔普、豪斯曼</td>
                <td>《泉》（现成品小便器）</td>
              </tr>
              <tr>
                <td><b>超现实主义</b><br/>Surrealism</td>
                <td>1924–1960s</td>
                <td>探索无意识与梦境；自动主义</td>
                <td>达利、马格利特、恩斯特、卡罗</td>
                <td>《记忆的永恒》《形象的叛逆》</td>
              </tr>
              <tr>
                <td><b>抽象表现主义</b><br/>Abstract Expressionism</td>
                <td>1940s–1960s</td>
                <td>行动即艺术；巨幅画面；存在主义</td>
                <td>波洛克、罗斯科、德·库宁</td>
                <td>《第5号, 1948》《罗斯科教堂》</td>
              </tr>
              <tr>
                <td><b>波普艺术</b><br/>Pop Art</td>
                <td>1950s–1970s</td>
                <td>消费文化即艺术；机械复制；消解高低界限</td>
                <td>沃霍尔、利希滕斯坦、汉密尔顿</td>
                <td>《金宝汤罐头》《轰！》</td>
              </tr>
              <tr>
                <td><b>极简主义</b><br/>Minimalism</td>
                <td>1960s–1970s</td>
                <td>减至本质；消除象征和叙事</td>
                <td>贾德、弗拉文、斯特拉</td>
                <td>贾德的金属盒子、弗拉文的灯管</td>
              </tr>
              <tr>
                <td><b>观念艺术</b><br/>Conceptual Art</td>
                <td>1960s–1970s</td>
                <td>观念优先于物体；语言与定义</td>
                <td>勒维特、科苏思、小野洋子</td>
                <td>《一把和三把椅子》</td>
              </tr>
              <tr>
                <td><b>大地艺术</b><br/>Land Art</td>
                <td>1960s–1970s</td>
                <td>自然即画布；临时性与巨型尺度</td>
                <td>史密森、克里斯托夫妇</td>
                <td>《螺旋堤》《包裹国会大厦》</td>
              </tr>
              <tr>
                <td><b>装置·行为·影像</b><br/>Installation / Performance / Video</td>
                <td>1960s–至今</td>
                <td>跨媒介；身体即媒介；时间性</td>
                <td>草间弥生、阿布拉莫维奇、白南准</td>
                <td>《无限镜屋》《艺术家在场》</td>
              </tr>
              <tr>
                <td><b>数字/AI艺术</b><br/>Digital / AI Art</td>
                <td>1990s–至今</td>
                <td>算法创作；交互性；创造力的再定义</td>
                <td>teamLab、罗扎诺-海默</td>
                <td>《Borderless》《埃德蒙·德·贝拉米》</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-info-box">
          <p>
            <b>一条红线：</b>纵观这张表，你会发现一条贯穿整个20世纪的红线——
            <b>不断追问"什么是艺术"</b>。每一个运动都在重新定义艺术的边界：
            野兽派说色彩可以不忠于自然，立体主义说形体可以被打碎，
            抽象主义说画面可以不描绘任何东西，达达说任何东西都可以是艺术，
            观念艺术说艺术可以仅仅是一个想法。这种持续的自我质疑和边界扩展，
            正是现代艺术最根本的特征——也是它至今仍充满活力的原因。
          </p>
        </div>

        <blockquote className="lesson-quote">
          <p>
            伟大的艺术家不是做别人做过的事的人，也不是做别人做不到的事的人，
            而是做别人没有想到要做的事的人。
          </p>
          <div className="lesson-quote-source">—— 阿梅迪奥·莫迪利亚尼 (Amedeo Modigliani)</div>
        </blockquote>

      </div>
    </div>
  );
};

export default ModernContemporaryLesson;
