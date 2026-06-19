import React from 'react';
import { ArtworkImage } from './ArtworkImage';

/**
 * Chapter 17 — 日本美术与东西方交汇
 * (Japanese Art & East-West Exchange)
 *
 * A comprehensive chapter tracing the evolution of Japanese visual art
 * from prehistoric Jōmon ceramics through Heian court painting,
 * Zen ink wash, Rinpa decorative brilliance, and the ukiyo-e woodblock
 * revolution — then following the shock-wave of Japonisme across
 * Impressionist and Post-Impressionist Europe, and finally returning
 * to the circular dialogue between East and West in modern times.
 */
export const JapaneseArtLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">日本美术与东西方交汇</h1>
        <div className="lesson-title-en">
          Japanese Art &amp; East-West Exchange — From Yamato-e to Japonisme
        </div>

        <p className="lesson-paragraph">
          日本美术在世界艺术史上占据着独特而关键的位置——它既是<b>中国文化的忠实学生</b>，
          又是<b>大胆的本土创新者</b>，最终更成为<b>改变西方现代艺术走向的催化剂</b>。
          从绳纹时代的火焰土器到江户时代的浮世绘版画，日本艺术家在吸收大陆传统的同时，
          不断发展出独特的审美语言——<em>物の哀れ</em>（物哀）、<em>わび・さび</em>（侘寂）、
          <em>粋</em>（粹）——这些美学概念不仅定义了日本艺术的灵魂，
          也深刻地影响了十九世纪末以来的西方艺术变革。
        </p>

        <blockquote className="lesson-quote">
          <p>日本的美术乃是一面镜子，既映照出亚洲大陆文明的光辉，也折射出岛国自身独特的光芒。</p>
          <div className="lesson-quote-source">—— 冈仓天心《东洋的理想》(The Ideals of the East, 1903)</div>
        </blockquote>

        <p className="lesson-paragraph">
          本章将追踪日本美术从史前到当代的演变轨迹，重点解析浮世绘如何跨越太平洋与大西洋，
          在巴黎的画室中引发一场视觉革命，以及这条<b>中国→日本→欧洲→亚洲</b>的循环影响之路
          如何塑造了我们今天所理解的"世界艺术"。
        </p>

        {/* ================================================================
            SECTION 1 — 日本绘画传统概览
            ================================================================ */}
        <h2 className="lesson-section-title">一、日本绘画传统概览</h2>

        <p className="lesson-paragraph">
          日本列岛的艺术传统可以追溯到一万年前。在漫长的历史中，日本美术经历了数次
          关键性的文化转折，每一次都与<b>大陆文化的传入</b>和<b>本土意识的觉醒</b>交替进行。
        </p>

        <h3 className="lesson-subsection-title">1.1 绳纹时代（Jōmon Period, 约前14000—前300）</h3>
        <p className="lesson-paragraph">
          <span className="term">绳纹文化<span className="term-en">Jōmon Culture</span></span>
          以其独特的绳纹陶器闻名于世。绳纹（Jōmon）一词本身就意味着"绳索的纹样"——
          先民用植物纤维搓成的绳索在湿陶坯上压印出装饰纹样。最引人注目的是
          <b>中期的火焰型土器</b>（火焰土器），出土于新潟县，器身向上翻卷的装饰如同熊熊燃烧的火焰，
          造型之大胆、想象之奔放在世界史前陶器中独树一帜。
        </p>
        <p className="lesson-paragraph">
          绳纹时期还产生了大量<b>土偶</b>（Dogū），这些小型陶塑人像具有夸张的造型和神秘的表情，
          被认为与祈祷丰产、驱除灾病等巫术活动有关。绳纹艺术的核心特征是
          <b>对自然力量的崇拜与敬畏</b>——这种与自然深刻连结的情感，
          贯穿了此后数千年的日本美术传统。
        </p>

        <h3 className="lesson-subsection-title">1.2 奈良时代与佛教美术（Nara Period, 710—794）</h3>
        <p className="lesson-paragraph">
          随着佛教经由朝鲜半岛和中国大陆传入日本，奈良时代的美术进入了全面学习大陆的阶段。
          <span className="term">奈良佛教美术<span className="term-en">Nara Buddhist Art</span></span>
          以<b>法隆寺</b>和<b>东大寺</b>的壁画、雕塑为代表，风格深受隋唐艺术的影响。
          法隆寺金堂壁画（约7世纪末）描绘阿弥陀净土，线条流畅圆润，色彩庄严沉稳，
          与同时期敦煌壁画有着惊人的相似性——这是中日美术交流最直接的物证之一。
        </p>
        <p className="lesson-paragraph">
          <b>正仓院</b>（东大寺附属仓库）保存了大量奈良时代的珍贵文物，
          包括来自唐朝、波斯甚至拜占庭的工艺品，见证了日本在丝绸之路东端的文化汇聚地位。
          这个时期的日本美术基本上是<b>唐代美术的东传版本</b>，但正是这种深度的学习，
          为后来日本本土风格的诞生奠定了坚实基础。
        </p>

        <h3 className="lesson-subsection-title">1.3 平安时代：本土风格的觉醒（Heian Period, 794—1185）</h3>
        <p className="lesson-paragraph">
          平安时代是日本美术史上的关键转折点。894年，日本停止派遣遣唐使，
          标志着<b>从"唐风"向"和风"的文化自觉转型</b>。在宫廷贵族文化的滋养下，
          日本发展出了自己独特的绘画风格——
          <span className="term">大和绘<span className="term-en">Yamato-e</span></span>
          （详见下节）。
        </p>
        <p className="lesson-paragraph">
          平安时代的审美核心是
          <span className="term">物の哀れ<span className="term-en">Mono no Aware — The Pathos of Things</span></span>，
          一种对万物无常之美的深刻感悟。樱花盛开时的灿烂正因其转瞬即逝而更加动人，
          落日余晖正因其不可挽留而更加凄美——这种"在消逝中发现美"的独特审美，
          深深渗透在此后所有的日本艺术形式中，从绘画、诗歌到庭园设计、花道与茶道。
        </p>

        <div className="lesson-info-box">
          <p><b>日本美术的三次文化转型</b></p>
          <ol className="lesson-list">
            <li>
              <b>奈良—平安初期</b>：全面学习唐朝，佛教美术为主导
            </li>
            <li>
              <b>平安中晚期</b>：停止遣唐使，发展"和风"本土美学（大和绘、假名书法）
            </li>
            <li>
              <b>明治时代</b>：全面学习西方，"日本画"（Nihonga）与"西洋画"（Yōga）分野
            </li>
          </ol>
          <p>
            每一次转型都遵循同样的模式：<b>深入学习外来文化→消化吸收→发展本土特色</b>。
            这种"学习—内化—创新"的循环是理解日本美术的关键。
          </p>
        </div>

        {/* ================================================================
            SECTION 2 — 大和绘 (Yamato-e)
            ================================================================ */}
        <h2 className="lesson-section-title">二、大和绘 (Yamato-e)</h2>

        <p className="lesson-paragraph">
          <span className="term">大和绘<span className="term-en">Yamato-e — Japanese-style Painting</span></span>
          是相对于"唐绘"（Kara-e，中国风格绘画）而言的日本本土绘画风格。
          它诞生于平安时代中期（约10世纪），以<b>日本本土的风景、季节、宫廷生活与文学故事</b>
          为题材，以<b>鲜艳的矿物颜料</b>和<b>装饰性的平面构图</b>为特征，
          与唐绘偏重宗教题材和水墨技法形成鲜明对比。
        </p>

        <h3 className="lesson-subsection-title">2.1 叙事绘卷：时间的艺术</h3>
        <p className="lesson-paragraph">
          大和绘最具代表性的形式是
          <span className="term">绘卷物<span className="term-en">Emakimono — Narrative Picture Scrolls</span></span>。
          绘卷是横向展开的长卷，将文字（词书）与绘画交替排列，
          观者从右向左展读，如同观看一部<b>无声的动画电影</b>——
          时间在空间中展开，故事随画面流动。
        </p>
        <p className="lesson-paragraph">
          日本现存最伟大的绘卷当属
          <b>《源氏物语绘卷》</b>（Genji Monogatari Emaki, 约1130年代）。
          这部作品以紫式部的长篇小说《源氏物语》为蓝本，
          描绘了光源氏及其后人的宫廷生活与爱情故事。
          绘卷采用了大和绘特有的
          <span className="term">吹抜屋台<span className="term-en">Fukinuki Yatai — Blown-off Roof</span></span>
          技法——去除建筑屋顶，让观者能俯瞰室内场景，如同上帝之眼般洞察人物的隐秘世界。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F4%2F4a%2FGenji_emaki_KASHIWAGI.jpg"
            alt="源氏物语绘卷·柏木章段"
          />
          <div className="artwork-caption">
            <div className="artwork-title">《源氏物语绘卷》柏木章段</div>
            <div className="artwork-meta">佚名 · 约1130年代 · 纸本着色 · 德川美术馆</div>
            <div className="artwork-description">
              典型的"吹抜屋台"构图：屋顶被移去，观者从上方45度角俯瞰室内。
              人物面部采用"引目钩鼻"（Hikime Kagihana）程式——以细线画出眼睛、
              钩状短线画鼻子，表情几乎不变，但通过姿态、衣饰和周围环境暗示人物的情感。
              这种克制而含蓄的情感表达方式正是"物哀"美学的视觉化体现。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">2.2 大和绘的核心技法</h3>
        <ul className="lesson-list">
          <li>
            <b>吹抜屋台</b>（Fukinuki Yatai）——去除屋顶以俯瞰室内空间，
            是一种大胆的"解构建筑"的叙事手段
          </li>
          <li>
            <b>引目钩鼻</b>（Hikime Kagihana）——程式化的面部表现：
            细长的眼线、小巧的钩鼻，表情含蓄，强调衣饰与姿态而非面部表情
          </li>
          <li>
            <b>作り絵</b>（Tsukuri-e）——厚涂矿物颜料技法，
            先以墨线勾出轮廓，再以厚重的颜料层层填涂，色彩浓丽厚实
          </li>
          <li>
            <b>すやり霞</b>（Suyari-gasumi）——以水平的金色或彩色霞带
            横贯画面，既有装饰效果，也用于分隔不同时空的场景
          </li>
        </ul>

        <h3 className="lesson-subsection-title">2.3 其他重要绘卷</h3>
        <p className="lesson-paragraph">
          除《源氏物语绘卷》外，日本绘卷史上还有多部杰作：
          <b>《�的《信贵山缘起绘卷》</b>（约12世纪）以生动的叙事和动感的构图
          描绘了信贵山高僧命�的神迹故事；
          <b>《�的《伴大纳言绘词》</b>描绘了平安宫廷的政治阴谋；
          而<b>《鸟兽人物戏画》</b>（Chōjū-giga, 约12世纪）更是被誉为"日本漫画的鼻祖"——
          以流畅的墨线描绘兔子、青蛙、猴子像人类一样嬉戏、相扑、做法事，
          充满幽默感和讽刺意味。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa4%2FChouju_sumou.jpg"
            alt="鸟兽人物戏画·相扑场景"
          />
          <div className="artwork-caption">
            <div className="artwork-title">《鸟兽人物戏画》甲卷（局部）</div>
            <div className="artwork-meta">传·�的鸟羽僧正觉猷 · 约12世纪 · 纸本墨画 · 高山寺</div>
            <div className="artwork-description">
              兔子与青蛙进行相扑比赛的著名场景。全卷不着任何颜色，纯以流畅的墨线描绘，
              动物的动态表现极为生动自然。这种以拟人化动物进行社会讽刺的手法，
              被认为是日本漫画（Manga）和动画（Anime）传统的遥远源头。
            </div>
          </div>
        </div>

        <div className="lesson-tip-box">
          <span className="tip-label">观看要点</span>
          <p>
            欣赏日本绘卷时，请注意它与中国长卷的区别：中国长卷多以<b>山水风景</b>为主体，
            追求"可行、可望、可游、可居"的空间体验；日本绘卷则以<b>人物故事</b>为核心，
            追求"可读、可感、可叹"的叙事体验。这一差异反映了两种文化不同的艺术优先级：
            中国重"自然"，日本重"人情"。
          </p>
        </div>

        {/* ================================================================
            SECTION 3 — 水墨画 (Suiboku-ga)
            ================================================================ */}
        <h2 className="lesson-section-title">三、水墨画 (Suiboku-ga)</h2>

        <p className="lesson-paragraph">
          <span className="term">水墨画<span className="term-en">Suiboku-ga — Ink Wash Painting</span></span>
          随着禅宗（Zen Buddhism）在镰仓时代（1185—1333）从中国传入日本。
          禅僧们不仅带来了坐禅的修行方法，也带来了宋元水墨画的审美理想：
          <b>以最少的笔墨表达最深的精神</b>。水墨画在日本被赋予了浓厚的禅宗色彩，
          成为修行的一种方式——画不是用来"看"的，而是用来"悟"的。
        </p>

        <h3 className="lesson-subsection-title">3.1 雪舟等楊：日本水墨画之巅峰</h3>
        <p className="lesson-paragraph">
          <span className="term">雪舟等楊<span className="term-en">Sesshū Tōyō, 1420—1506</span></span>
          是日本水墨画史上最伟大的画家，也是第一位真正超越中国范本、
          创立日本水墨画独立风格的大师。雪舟曾于1467年随遣明使赴中国留学，
          在明朝的天童山景德寺学画，但他对当时明代院体画风并不满足，
          而是追溯到南宋马远、夏圭和元代的水墨传统。
        </p>
        <p className="lesson-paragraph">
          雪舟最著名的作品<b>《秋冬山水图》</b>（两幅对屏）展现了他对南宋风格的深刻理解与超越。
          特别是《冬景山水图》，以果断有力的墨线和大胆的留白
          构建了一个冰寒彻骨的冬日世界——画面中央一条粗黑的竖线劈裂山体，
          既是山崖的暗面，也是整幅画的脊骨，这种几何化的大胆处理在中国水墨画中极为罕见，
          体现了雪舟<b>将禅宗的顿悟精神注入笔墨</b>的独特方式。
        </p>

        <h3 className="lesson-subsection-title">3.2 长谷川等伯：松林图屏风</h3>
        <p className="lesson-paragraph">
          <span className="term">长谷川等伯<span className="term-en">Hasegawa Tōhaku, 1539—1610</span></span>
          的<b>《松林图屏风》</b>（Shōrin-zu byōbu）是日本水墨画乃至整个日本美术史上
          最受推崇的杰作之一，被指定为日本国宝。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F3%2F3e%2FPine_Trees.jpg"
            alt="长谷川等伯·松林图屏风"
          />
          <div className="artwork-caption">
            <div className="artwork-title">《松林图屏风》（右隻）</div>
            <div className="artwork-meta">长谷川等伯 · 约1595年 · 纸本墨画六曲一双屏风 · 东京国立博物馆</div>
            <div className="artwork-description">
              松树在晨雾中若隐若现，浓淡不一的墨色营造出深邃的空间感。
              等伯没有勾勒松树的轮廓线，而是以湿润的墨直接"写"出松针与枝干，
              让墨在纸面上自然洇散，如同雾气本身在流动。画面大量留白，
              空白处不是"什么都没有"，而是充满了湿润的空气、弥漫的雾气和流动的时间。
              这正是禅宗"空即是色"的视觉化呈现。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.3 侘寂：不完美之美</h3>
        <p className="lesson-paragraph">
          日本水墨画的美学核心是
          <span className="term">侘寂<span className="term-en">Wabi-Sabi</span></span>——
          一种在<b>简素、不完美、无常</b>中发现深刻之美的审美观。
          <b>侘</b>（Wabi）原意为"孤寂中的清贫之美"，<b>寂</b>（Sabi）原意为
          "时间流逝留下的痕迹之美"。侘寂不追求华丽、完美与永恒，
          而在枯枝、裂缝、褪色、残缺中感受生命的真实与时间的尊严。
        </p>
        <p className="lesson-paragraph">
          侘寂美学深刻影响了日本水墨画的表现方式：画面追求<b>留白</b>而非填满，
          笔触追求<b>枯涩</b>而非润泽，形象追求<b>暗示</b>而非明示。
          一棵歪斜的老松、一片残雪中的枯草、一座破损的茶碗——
          这些在西方审美中可能被视为"不美"的事物，在侘寂的视角下却蕴含着最深沉的美。
        </p>

        <div className="lesson-info-box">
          <p><b>侘寂 vs 西方古典美学</b></p>
          <div className="lesson-table-wrap">
            <table className="lesson-table">
              <thead>
                <tr>
                  <th>维度</th>
                  <th>侘寂 (Wabi-Sabi)</th>
                  <th>西方古典美学</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>完美性</td>
                  <td>不完美、不规则</td>
                  <td>追求完美、对称</td>
                </tr>
                <tr>
                  <td>时间观</td>
                  <td>无常、衰变之美</td>
                  <td>永恒、不朽之美</td>
                </tr>
                <tr>
                  <td>材质感</td>
                  <td>粗糙、自然、素朴</td>
                  <td>精致、光滑、华丽</td>
                </tr>
                <tr>
                  <td>空间</td>
                  <td>留白、暗示、含蓄</td>
                  <td>填满、明确、展示</td>
                </tr>
                <tr>
                  <td>色彩</td>
                  <td>素色、单色、褪色</td>
                  <td>鲜艳、丰富、对比</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ================================================================
            SECTION 4 — 琳派 (Rinpa)
            ================================================================ */}
        <h2 className="lesson-section-title">四、琳派 (Rinpa)</h2>

        <p className="lesson-paragraph">
          <span className="term">琳派<span className="term-en">Rinpa School</span></span>
          是日本美术史上最具装饰性和设计感的流派，诞生于17世纪初的京都。
          与其他画派不同，琳派不是通过师徒传承的连续谱系来维系的，
          而是<b>跨越时空的"精神共鸣"</b>——后世的艺术家通过自发地学习、致敬前人的作品
          来延续琳派的生命力。"琳"字取自第二代大师<b>尾形光琳</b>（Ogata Kōrin）的名字。
        </p>

        <h3 className="lesson-subsection-title">4.1 俵屋宗达：琳派的开创者</h3>
        <p className="lesson-paragraph">
          <span className="term">俵屋宗达<span className="term-en">Tawaraya Sōtatsu, 活跃于约1600—1640</span></span>
          是琳派的开创者，关于他的生平几乎一无所知，但他的作品改变了日本绘画的走向。
          宗达最伟大的杰作是<b>《风神雷神图屏风》</b>——
          金色背景上，风神与雷神分居两扇屏风的两端，一左一右、一绿一白，
          以极其大胆的不对称构图和充满张力的身体姿态呈现自然力量的威严与狂放。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fe%2Fec%2FFujinraijin-tawaraya.jpg"
            alt="俵屋宗达·风神雷神图屏风"
          />
          <div className="artwork-caption">
            <div className="artwork-title">《风神雷神图屏风》</div>
            <div className="artwork-meta">俵屋宗达 · 约1630年代 · 纸本金地着色二曲一双屏风 · 建仁寺</div>
            <div className="artwork-description">
              风神（左）手持风袋在云端飞驰，雷神（右）环绕连鼓敲打雷鸣。
              金色背景既代表天空，也作为纯粹的装饰平面存在——宗达大胆地放弃了
              传统山水画的纵深空间，转而追求一种纯平面的装饰性力量。
              两位神祇被"推"到画面边缘的大胆裁切手法，
              比西方印象派的类似构图早了两百多年。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">4.2 尾形光琳：装饰与自然的融合</h3>
        <p className="lesson-paragraph">
          <span className="term">尾形光琳<span className="term-en">Ogata Kōrin, 1658—1716</span></span>
          将宗达开创的琳派美学发展到了登峰造极的高度。光琳出身京都的富裕布商家庭，
          对纺织品的图案设计有天然的敏感，这使他的绘画具有强烈的<b>设计感与平面装饰性</b>。
        </p>
        <p className="lesson-paragraph">
          光琳的代表作<b>《燕子花图屏风》</b>（Irises Screen）描绘了一片盛开的燕子花（鸢尾花），
          花丛以优美的节奏重复排列在金色背景上，如同音乐中的主题与变奏。
          光琳没有画土地、天空或任何环境背景——花朵直接生长在抽象的金色空间中，
          自然物象被提炼为纯粹的<b>色彩与形状的韵律</b>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F4%2F4f%2FIrises_screen_2.jpg"
            alt="尾形光琳·燕子花图屏风"
          />
          <div className="artwork-caption">
            <div className="artwork-title">《燕子花图屏风》（右隻）</div>
            <div className="artwork-meta">尾形光琳 · 约1701—1705年 · 纸本金地着色六曲一双屏风 · 根津美术馆</div>
            <div className="artwork-description">
              仅使用群青与绿青两种矿物颜料，在金箔底上描绘反复出现的燕子花丛。
              花朵的重复并非机械复制，而是在每一组中都有微妙的变化——
              正面、侧面、半开、盛放——如同爵士乐中即兴变奏的主旋律。
              这种将自然图像"图案化"的手法对19世纪末的Art Nouveau运动产生了直接影响。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">4.3 琳派对Art Nouveau的影响</h3>
        <p className="lesson-paragraph">
          琳派的以下特征在19世纪末的<b>新艺术运动</b>（Art Nouveau）中得到了显著回响：
        </p>
        <ul className="lesson-list">
          <li>
            <b>平面化的空间处理</b>——放弃透视法，让装饰性图案直接铺展在平面上
          </li>
          <li>
            <b>自然元素的图案化</b>——将花卉、波浪、藤蔓等自然形态
            提炼为优美的曲线装饰纹样
          </li>
          <li>
            <b>金属底色的使用</b>——金箔背景的装饰效果启发了Art Nouveau
            对金色与金属质感的偏爱（如克里姆特的"黄金时期"）
          </li>
          <li>
            <b>工艺与绘画的融合</b>——琳派大师同时从事绘画、漆器、陶器和纺织品设计，
            打破了"纯艺术"与"装饰艺术"的界限
          </li>
        </ul>

        <blockquote className="lesson-quote">
          <p>
            琳派是日本对世界设计最伟大的贡献。它在三百年前就实现了现代设计师梦寐以求的目标：
            让装饰与绘画浑然一体，让艺术走进日常生活的每个角落。
          </p>
          <div className="lesson-quote-source">—— 辻惟雄《日本美術の歴史》</div>
        </blockquote>

        {/* ================================================================
            SECTION 5 — 浮世绘 (Ukiyo-e) — KEY SECTION
            ================================================================ */}
        <h2 className="lesson-section-title">五、浮世绘 (Ukiyo-e)</h2>

        <p className="lesson-paragraph">
          <span className="term">浮世绘<span className="term-en">Ukiyo-e — Pictures of the Floating World</span></span>
          是日本美术对世界艺术史影响最大的单一画种。"浮世"（Ukiyo）一词
          源于佛教用语，本意为"忧世"（苦难的世间），但在江户时代（1603—1868）被转义为
          <b>"浮华的、享乐的现世"</b>——繁华都市中的歌舞伎剧场、吉原游廓、相扑赛场、
          四季风景与名所名胜，共同构成了浮世绘描绘的"浮世"百态。
        </p>
        <p className="lesson-paragraph">
          浮世绘的革命性在于它是<b>世界上最早的大规模"复制艺术"</b>。
          与西方一幅油画只存在一件原作不同，浮世绘使用
          <span className="term">木版印刷<span className="term-en">Woodblock Printing / Mokuhanga</span></span>
          技术，一版可以印刷数百甚至数千张——这意味着普通町人（市民）也能以低廉的价格拥有
          一流艺术家的作品。浮世绘是一种<b>真正的大众艺术</b>。
        </p>

        <h3 className="lesson-subsection-title">5.1 木版画的制作流程</h3>
        <p className="lesson-paragraph">
          浮世绘的制作是一个<b>团队协作</b>的过程，涉及三个关键角色：
        </p>
        <ol className="lesson-list">
          <li>
            <b>绘师</b>（Eshi）——设计原画（版下绘），绘制墨线底稿。
            葛饰北斋、歌川广重等大师都是绘师。
          </li>
          <li>
            <b>雕师</b>（Horishi）——将绘师的底稿贴在樱木版上，
            以精湛的刀工将画面雕刻出来。多色印刷需要雕刻多块版——
            每一种颜色一块版，一幅作品可能需要十到二十块版。
          </li>
          <li>
            <b>摺师</b>（Surishi）——负责印刷。将颜料涂在版面上，
            以<b>馬連</b>（Baren, 一种圆盘状的手工印刷工具）均匀施压，
            将纸一张张依次在各色版上印刷。套色的对准（見当, Kento）
            要求极高的精度，稍有偏差就会出现套色不准的废品。
          </li>
        </ol>

        <div className="lesson-info-box">
          <p><b>锦绘的技术革新</b></p>
          <p>
            1765年，�的<b>铃木春信</b>（Suzuki Harunobu）发展出
            <span className="term">锦绘<span className="term-en">Nishiki-e — Brocade Pictures</span></span>
            ——全彩多色套印版画。在此之前的浮世绘多为单色墨摺或简单的双三色印刷。
            锦绘使用十种以上颜色分版套印，还发展出<b>空摺</b>（Karazuri, 不着色的凹凸压印）、
            <b>雲母摺</b>（Kirazuri, 使用云母粉产生光泽效果）等特殊技法，
            使版画达到了接近手绘的丰富效果。
          </p>
        </div>

        <h3 className="lesson-subsection-title">5.2 葛饰北斋与《富嶽三十六景》</h3>
        <p className="lesson-paragraph">
          <span className="term">葛饰北斋<span className="term-en">Katsushika Hokusai, 1760—1849</span></span>
          是浮世绘乃至整个日本美术史上最具国际影响力的艺术家。北斋以惊人的创造力和
          长达七十余年的创作生涯闻名，一生使用了三十多个画号，留下了超过三万件作品。
          他的《富嶽三十六景》（实际包含46幅作品）是浮世绘风景画的巅峰之作。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Fa5%2FTsunami_by_hokusai_19th_century.jpg"
            alt="葛饰北斋·神奈川冲浪里"
          />
          <div className="artwork-caption">
            <div className="artwork-title">《神奈川冲浪里》（富嶽三十六景之一）</div>
            <div className="artwork-meta">葛饰北斋 · 约1831年 · 木版多色摺 · 多处收藏</div>
            <div className="artwork-description">
              这可能是世界上被复制最多的单幅艺术作品之一。巨浪翻卷如同巨爪扑向小船，
              远处的富士山在巨浪的框架中静静矗立——动与静、大与小、近与远的极致对比。
              北斋使用了当时新引进的<b>普鲁士蓝</b>（Berlin Blue / Bero-ai）颜料，
              赋予画面标志性的湛蓝色调。这种蓝色后来被称为"北斋蓝"（Hokusai Blue）。
              画面构图的黄金比例、运动感的冻结瞬间和装饰性的线条韵律，
              都深刻影响了后来的印象派和Art Nouveau艺术家。
            </div>
          </div>
        </div>

        <blockquote className="lesson-quote">
          <p>
            到了七十三岁，我才大略掌握了鸟兽虫鱼的骨骼与草木的生长方式。
            到八十岁时将更有进步，九十岁时更能穷究其奥妙，
            百岁之时或可达到神妙的境界，百一十岁时则每一点、每一线都将具有生命。
          </p>
          <div className="lesson-quote-source">—— 葛饰北斋，《富嶽百景》序言 (1835)</div>
        </blockquote>

        <h3 className="lesson-subsection-title">5.3 歌川广重与《东海道五十三次》</h3>
        <p className="lesson-paragraph">
          <span className="term">歌川广重<span className="term-en">Utagawa Hiroshige, 1797—1858</span></span>
          是与北斋齐名的浮世绘风景画大师，但风格与北斋截然不同。
          如果说北斋的风景画追求的是<b>宏大构图与力量感</b>，
          广重追求的则是<b>抒情诗意与氛围感</b>。广重的代表作《东海道五十三次》
          描绘了从江户到京都的东海道沿途五十三个驿站的风景与人情，
          每一幅都充满了对旅途中自然与人文细节的温柔观察。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F4%2F4a%2FHiroshige-53-Stations-Hoeido-46-Shono-MFA-06.1152.jpg"
            alt="歌川广重·东海道五十三次·�的庄野白雨"
          />
          <div className="artwork-caption">
            <div className="artwork-title">《东海道五十三次·庄野 白雨》</div>
            <div className="artwork-meta">歌川广重 · 约1833—1834年 · 木版多色摺 · 多处收藏</div>
            <div className="artwork-description">
              暴雨如注，旅人们在坡道上奔跑避雨。广重用密集的斜线表现倾盆大雨，
              用渐变的墨色渲染天空的阴沉，画面充满了湿润的气息和紧迫的动感。
              这种以自然现象（雨、雪、雾、月光）为主角的表现方式——
              而非仅仅作为风景的背景——深刻影响了印象派对"光与大气"的追求。
              梵高曾亲手临摹广重的多幅作品。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">5.4 美人画与役者绘</h3>
        <p className="lesson-paragraph">
          浮世绘除风景画外，还有两大重要题材：
        </p>
        <h4 className="lesson-h4">喜多川歌麿与美人画</h4>
        <p className="lesson-paragraph">
          <span className="term">喜多川歌麿<span className="term-en">Kitagawa Utamaro, 约1753—1806</span></span>
          是美人画（Bijin-ga）的最高成就者。他的革新在于将焦点从全身像缩小到
          <b>大首绘</b>（Ōkubi-e, 头像特写）——只画女性的头部和上半身，
          以极其细腻的线条表现不同女性微妙的表情、发型和气质差异。
          歌麿的美人画不是简单的美女画像，而是对<b>女性心理状态的深刻刻画</b>——
          她的眼神是在思念谁？她的微笑中隐藏着什么情感？
        </p>

        <h4 className="lesson-h4">东洲斋写乐与役者绘</h4>
        <p className="lesson-paragraph">
          <span className="term">东洲斋写乐<span className="term-en">Tōshūsai Sharaku, 活跃于1794—1795</span></span>
          是浮世绘史上最神秘的画家——他在1794年5月至1795年1月的短短十个月内
          创作了约140幅歌舞伎演员画像，然后<b>完全消失</b>，身份至今成谜。
          写乐的役者绘（Yakusha-e, 演员画像）以<b>极度夸张的面部表情</b>著称——
          凸出的眼球、歪斜的嘴角、夸大的鼻梁——
          他捕捉的不是演员的美貌，而是他们在舞台上的<b>戏剧性瞬间与性格本质</b>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Ff%2Ff9%2FToshusai_Sharaku-_Otani_Oniji%252C_1794.jpg"
            alt="东洲斋写乐·三代目大谷�的鬼次の江戸兵衛"
          />
          <div className="artwork-caption">
            <div className="artwork-title">《三代目大谷鬼次の奴江戸兵衛》</div>
            <div className="artwork-meta">东洲斋写乐 · 1794年 · 木版多色摺·云母摺 · 多处收藏</div>
            <div className="artwork-description">
              歌舞伎演员大谷鬼次饰演恶役（反派）的大首绘。双手向前伸出如鹰爪般的姿态，
              面部表情极度夸张——紧蹙的眉头、圆睁的双眼、抿紧的嘴唇——
              在云母粉闪光的灰色底上呈现出一种惊人的戏剧张力。
              写乐被后世誉为"日本的伦勃朗"，因为他们都拥有穿透表象、
              直达人物灵魂深处的观察力。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">5.5 浮世绘的艺术特征总结</h3>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>特征</th>
                <th>浮世绘的处理方式</th>
                <th>与西方传统的对比</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>空间</td>
                <td>平面化、多视点、不使用焦点透视</td>
                <td>西方使用线性透视构建三维空间</td>
              </tr>
              <tr>
                <td>轮廓线</td>
                <td>清晰的黑色轮廓线界定形体</td>
                <td>古典油画以明暗过渡消融轮廓</td>
              </tr>
              <tr>
                <td>色彩</td>
                <td>大面积平涂、不使用明暗渐变</td>
                <td>以光影和色彩冷暖变化塑造体积</td>
              </tr>
              <tr>
                <td>构图</td>
                <td>不对称、大胆裁切、对角线构图</td>
                <td>古典构图追求对称与完整</td>
              </tr>
              <tr>
                <td>题材</td>
                <td>世俗生活、自然风景、演艺娱乐</td>
                <td>宗教、历史、神话题材占主导</td>
              </tr>
              <tr>
                <td>介质</td>
                <td>木版印刷，批量生产的大众艺术</td>
                <td>油画为独一无二的原作</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ================================================================
            SECTION 6 — Japonisme
            ================================================================ */}
        <h2 className="lesson-section-title">六、Japonisme — 浮世绘对西方的冲击</h2>

        <p className="lesson-paragraph">
          <span className="term">日本主义<span className="term-en">Japonisme</span></span>
          是指19世纪中后期日本美术（特别是浮世绘）对西方艺术与设计产生的
          巨大而深远的影响。这个术语由法国艺术评论家
          <b>菲利普·布蒂</b>（Philippe Burty）于1872年首次使用。
          Japonisme 不仅仅是一种"异国情调的流行"——它是对<b>西方视觉传统根基的一次动摇</b>，
          为印象派、后印象派乃至整个现代艺术的诞生提供了关键的外部参照。
        </p>

        <h3 className="lesson-subsection-title">6.1 浮世绘如何到达欧洲</h3>
        <p className="lesson-paragraph">
          1853年，美国海军将领佩里（Matthew Perry）以"黑船"叩关，
          结束了日本长达两百多年的锁国政策。随着贸易通道的打开，
          大量日本工艺品和艺术品涌入欧洲市场。传说中最具戏剧性的"发现"是：
          法国版画家<b>费利克斯·布拉克蒙</b>（Félix Bracquemond）于1856年
          在一批从日本运来的瓷器包装纸中偶然发现了葛饰北斋的《北斋漫画》——
          这些原本被当作廉价包装纸的版画，在巴黎艺术家眼中却如同一个全新宇宙的启示。
        </p>
        <p className="lesson-paragraph">
          1867年巴黎万国博览会上，日本首次以国家身份参展，
          展出了大量浮世绘、漆器、陶瓷和纺织品，在欧洲引发了一股
          <b>"日本热"</b>（Japonmania）。巴黎的收藏家和艺术商开设了专门的日本艺术品商店，
          如塞缪尔·宾的"新艺术之家"（La Maison de l'Art Nouveau）——
          这个商店的名字后来成为了整个<b>Art Nouveau</b>运动的名称。
        </p>

        <h3 className="lesson-subsection-title">6.2 浮世绘对印象派及后印象派大师的具体影响</h3>

        <h4 className="lesson-h4">莫奈 (Claude Monet)</h4>
        <p className="lesson-paragraph">
          莫奈是最狂热的浮世绘收藏家之一，在吉维尼的家中收藏了231幅日本版画。
          他甚至在花园中建造了一座<b>日本式拱桥</b>，种满了睡莲——
          这个花园成为了他晚年最伟大的系列作品《睡莲》的灵感来源。
          浮世绘对莫奈的影响体现在：<b>对瞬间光影效果的捕捉</b>（如广重的雨雪系列）、
          <b>系列化的创作方法</b>（如北斋的"三十六景"启发了莫奈画同一干草堆在不同时刻的变化）、
          以及<b>去除传统透视深度、强调平面装饰性</b>的构图方式。
        </p>

        <h4 className="lesson-h4">德加 (Edgar Degas)</h4>
        <p className="lesson-paragraph">
          德加从浮世绘中学到了<b>出人意料的裁切与视角</b>。
          浮世绘中人物常被画面边缘截断，身体局部延伸到画框之外——
          这种"快照式"的构图在西方古典绑定"完整呈现人体"的传统中是不可想象的。
          德加的芭蕾舞女画作中，那些被前景柱子遮挡、被画框裁切的舞者身体，
          直接源于浮世绘的构图革命。此外，<b>俯视视角</b>——
          如同从高处俯瞰舞台——也与大和绘的"吹抜屋台"技法有着精神上的共鸣。
        </p>

        <h4 className="lesson-h4">梵高 (Vincent van Gogh)</h4>
        <p className="lesson-paragraph">
          梵高对浮世绘的热爱最为直接和热烈。他收藏了超过660幅日本版画，
          并亲手<b>临摹了广重和溪斋英泉的作品</b>——将它们翻译为油画，
          甚至在画面周围添加日文装饰边框。在给弟弟提奥的信中，梵高写道：
        </p>

        <blockquote className="lesson-quote">
          <p>
            我的全部作品都建立在日本艺术的基础上……日本艺术家在自然中发现了什么？
            ——线条、色彩的和谐。他们的作品像呼吸一样自然，像纽扣一样简单地
            用几条确定的线条画出一个人物。
          </p>
          <div className="lesson-quote-source">—— 文森特·梵高，致弟弟提奥的信 (1888年9月)</div>
        </blockquote>

        <p className="lesson-paragraph">
          浮世绘对梵高的影响体现在：<b>鲜明的轮廓线</b>（梵高后期作品中标志性的黑色勾线）、
          <b>平面化的色彩区域</b>（放弃学院派的明暗过渡，使用大面积纯色平涂）、
          以及<b>对自然的直接性与诚恳</b>（不通过理想化过滤，而是以感性直觉拥抱自然）。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fe%2Feb%2FVan_Gogh_-_Blossoming_Plum_Tree_%2528after_Hiroshige%2529_-_Google_Art_Project.jpg"
            alt="梵高临摹广重·龟户梅屋铺"
          />
          <div className="artwork-caption">
            <div className="artwork-title">《盛开的梅树（仿广重）》</div>
            <div className="artwork-meta">文森特·梵高 · 1887年 · 布面油画 · 梵高博物馆（阿姆斯特丹）</div>
            <div className="artwork-description">
              梵高忠实临摹了歌川广重《名所江户百景》中的"龟户梅屋铺"，
              但以更加鲜艳浓烈的色彩和更具触感的笔触重新诠释。
              画面四周梵高添加了仿日文的装饰边框——虽然他并不懂日文，
              但这种致敬方式体现了他对日本艺术近乎虔诚的热爱。
              对比两幅作品，可以清晰地看到浮世绘的平面构图、
              大胆裁切和装饰性色彩如何被转化为后印象派的视觉语言。
            </div>
          </div>
        </div>

        <h4 className="lesson-h4">劳特累克 (Henri de Toulouse-Lautrec)</h4>
        <p className="lesson-paragraph">
          劳特累克将浮世绘的影响推向了<b>商业设计</b>领域。
          他为蒙马特歌舞厅创作的石版画海报——大面积平涂色彩、粗黑的轮廓线、
          大胆的对角线构图、对人物动作瞬间的捕捉——每一个特征都能在浮世绘中找到先例。
          劳特累克甚至在海报上签名时使用了类似日本<b>花押</b>（Kaō）的个人标记。
        </p>

        <h4 className="lesson-h4">惠斯勒 (James McNeill Whistler)</h4>
        <p className="lesson-paragraph">
          美国画家<b>惠斯勒</b>是Japonisme最早的倡导者之一。
          他将作品命名为"Arrangement"（布局）、"Nocturne"（夜曲）、"Symphony"（交响曲），
          暗示绘画如同音乐一样是<b>形式与色调的纯粹安排</b>，而非叙事的工具——
          这一理念与浮世绘将自然景象提炼为形式节奏的做法一脉相承。
          他著名的签名——一只蝴蝶图案——也受到了日本落款印章的启发。
        </p>

        <h3 className="lesson-subsection-title">6.3 Japonisme影响对照表</h3>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>浮世绘特征</th>
                <th>受影响的西方画家</th>
                <th>具体体现</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>平面色彩、无阴影</td>
                <td>梵高、高更、纳比派</td>
                <td>大面积纯色平涂，放弃明暗法</td>
              </tr>
              <tr>
                <td>黑色轮廓线</td>
                <td>梵高、劳特累克、高更</td>
                <td>Cloisonnism（景泰蓝主义）画法</td>
              </tr>
              <tr>
                <td>不对称构图 / 大胆裁切</td>
                <td>德加、劳特累克、波纳尔</td>
                <td>人物被画框截断的"快照式"构图</td>
              </tr>
              <tr>
                <td>俯瞰 / 高视角</td>
                <td>德加、波纳尔</td>
                <td>从上方俯视的戏剧化视角</td>
              </tr>
              <tr>
                <td>自然图案化 / 装饰性曲线</td>
                <td>Art Nouveau (穆夏、比亚兹莱)</td>
                <td>花卉藤蔓的曲线装饰图案</td>
              </tr>
              <tr>
                <td>系列化创作</td>
                <td>莫奈</td>
                <td>同一主题在不同条件下的系列表现</td>
              </tr>
              <tr>
                <td>天气与大气效果</td>
                <td>莫奈、惠斯勒</td>
                <td>雨、雪、雾、夜色作为画面主角</td>
              </tr>
              <tr>
                <td>日常生活题材</td>
                <td>印象派整体</td>
                <td>从宗教/历史转向咖啡馆、剧场、街景</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-warning-box">
          <p>
            <b>避免简单化理解：</b>Japonisme 并非西方画家对浮世绘的简单"抄袭"或"模仿"。
            印象派的诞生有其自身的内在逻辑——对学院派的反叛、光学理论的发展、
            照相术的挑战等。浮世绘的作用更像是一个<b>外部催化剂</b>——
            它向西方艺术家证明了"另一种观看世界的方式"是可能的、是美的、是有力量的，
            从而给予了他们打破自身传统的勇气和灵感。
          </p>
        </div>

        {/* ================================================================
            SECTION 7 — 近现代日本美术
            ================================================================ */}
        <h2 className="lesson-section-title">七、近现代日本美术</h2>

        <p className="lesson-paragraph">
          明治维新（1868年）之后，日本美术界面临了一个前所未有的身份危机：
          当整个国家都在急速西化时，传统美术何去何从？
          这场关于"传统vs现代"、"东方vs西方"的论争，
          催生了日本美术近现代史上两条平行发展的道路。
        </p>

        <h3 className="lesson-subsection-title">7.1 日本画 (Nihonga) vs 西洋画 (Yōga)</h3>
        <p className="lesson-paragraph">
          在明治政府推动全盘西化的浪潮中，美国学者
          <b>费诺罗萨</b>（Ernest Fenollosa）和日本思想家<b>冈仓天心</b>
          （Okakura Tenshin）逆流而行，大力倡导保护和振兴日本传统美术。
          1898年，冈仓天心创立了<b>日本美术院</b>，确立了
          <span className="term">日本画<span className="term-en">Nihonga — Japanese-style Painting</span></span>
          作为一个独立画种的地位——使用传统的矿物颜料、和纸、绢本等材料，
          但在构图和表现上可以融合一定的西方元素。
        </p>
        <p className="lesson-paragraph">
          与此同时，
          <span className="term">西洋画<span className="term-en">Yōga — Western-style Painting</span></span>
          则全面采用西方的油画材料和技法。大量日本画家赴欧留学，
          特别是在巴黎的学院和画室中学习印象派和后印象派的技法。
          由此形成了日本美术界"Nihonga"与"Yōga"<b>双轨并行</b>的独特局面——
          这种东西方美术形式在一国之内共存共竞的现象，在世界美术史上是独一无二的。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>日本画 (Nihonga)</th>
                <th>西洋画 (Yōga)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>材料</td>
                <td>矿物颜料、岩绘具、和纸、绢</td>
                <td>油画颜料、画布</td>
              </tr>
              <tr>
                <td>技法</td>
                <td>线描、没骨、渲染、金箔</td>
                <td>油画分层、笔触肌理</td>
              </tr>
              <tr>
                <td>空间表现</td>
                <td>平面性为主，可融合透视</td>
                <td>线性透视、大气透视</td>
              </tr>
              <tr>
                <td>核心追求</td>
                <td>意境、气韵、装饰美</td>
                <td>造型、光影、色彩真实</td>
              </tr>
              <tr>
                <td>代表人物</td>
                <td>横山大观、竹内栖凤、上村松园</td>
                <td>黑田清辉、藤田嗣治、�的安井曾太郎</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">7.2 横山大观：日本画的革新</h3>
        <p className="lesson-paragraph">
          <span className="term">横山大观<span className="term-en">Yokoyama Taikan, 1868—1958</span></span>
          是日本画革新运动的核心人物。作为冈仓天心在东京美术学校的学生，
          大观致力于在保持日本画传统精神的同时引入新的表现手法。
          他最著名的实验是
          <span className="term">朦胧体<span className="term-en">Mōrōtai — Hazy Style</span></span>——
          去除传统日本画中清晰的墨线轮廓，以色彩的渐变和模糊的边界来表现物象，
          创造出一种如同透过薄雾观看世界的诗意效果。
        </p>
        <p className="lesson-paragraph">
          大观的巨作<b>《屈原》</b>和<b>《生々流転》</b>（"生生流转"，长达40米的手卷）
          展示了他将传统水墨画的气韵与现代表现力相结合的非凡能力。
          他被视为日本近代美术史上<b>传统与现代之桥</b>的最重要建造者。
        </p>

        <h3 className="lesson-subsection-title">7.3 超扁平：从浮世绘到当代</h3>
        <p className="lesson-paragraph">
          <span className="term">超扁平<span className="term-en">Superflat</span></span>
          是日本当代艺术家<b>村上隆</b>（Murakami Takashi, 1962—）
          于2000年提出的艺术理论和创作方法。村上隆认为，日本艺术从古至今一直具有
          <b>"扁平"的视觉特征</b>——从平安时代的大和绘到江户时代的浮世绘，
          再到当代的漫画和动画——日本视觉文化始终偏爱平面性、装饰性和图案化，
          而非西方所推崇的立体感和纵深空间。
        </p>
        <p className="lesson-paragraph">
          "超扁平"（Superflat）一词具有双重含义：既指日本视觉传统的<b>形式特征</b>
          （平面化的画面），也指日本当代社会中<b>高雅文化与低俗文化之间界限的消融</b>
          ——漫画、动画、电子游戏、御宅族文化与"纯艺术"之间不再有高下之分，
          一切都被"压扁"在同一个平面上。
        </p>
        <p className="lesson-paragraph">
          村上隆的创作刻意将浮世绘的装饰性、漫画/动画的视觉语言与
          安迪·沃霍尔式的波普策略融为一体——他的招牌形象"Mr. DOB"和"微笑之花"
          以鲜艳的色彩和重复的图案覆盖巨大的画面，既回应了琳派将自然图案化的传统，
          也反思了全球资本主义时代艺术与商品的关系。
        </p>

        <div className="lesson-tip-box">
          <span className="tip-label">延伸思考</span>
          <p>
            村上隆提出了一个发人深省的问题：浮世绘在江户时代也曾被视为"低俗的商业印刷品"，
            而非"高雅艺术"——正如今天的漫画和动画在某些人眼中不算"真正的艺术"。
            但历史证明，浮世绘改变了世界艺术的走向。那么，
            今天的日本漫画和动画是否会在未来产生同样深远的影响？
          </p>
        </div>

        {/* ================================================================
            SECTION 8 — 东西方美术的对话与融合
            ================================================================ */}
        <h2 className="lesson-section-title">八、东西方美术的对话与融合</h2>

        <p className="lesson-paragraph">
          纵观本章所述的日本美术史，我们可以清晰地看到一条<b>跨文化影响的环形链</b>：
          中国的书画艺术传入日本，在日本被吸收、转化并发展出独特的本土风格（大和绘、浮世绘），
          然后浮世绘跨越海洋传入欧洲，催化了印象派和现代艺术的诞生，
          而西方现代艺术又反过来影响了二十世纪的亚洲艺术——形成了一个完美的<b>文化回旋</b>。
        </p>

        <h3 className="lesson-subsection-title">8.1 循环影响的四个阶段</h3>
        <div className="lesson-info-box">
          <p><b>东西方美术的循环影响之路</b></p>
          <ol className="lesson-list">
            <li>
              <b>中国→日本</b>（6—14世纪）：佛教美术、水墨画、书法从中国传入日本，
              构成日本艺术的"地基"
            </li>
            <li>
              <b>日本本土化</b>（10—19世纪）：大和绘、琳派、浮世绘——
              日本在吸收中国传统的基础上发展出独特的平面化、装饰化视觉语言
            </li>
            <li>
              <b>日本→欧洲</b>（1860—1910年代）：Japonisme——浮世绘催化了
              印象派、后印象派和Art Nouveau，动摇了西方文艺复兴以来的视觉传统
            </li>
            <li>
              <b>欧洲→亚洲</b>（20世纪至今）：西方现代主义反过来影响亚洲——
              日本的Yōga（西洋画）、中国的油画运动、韩国的Dansaekhwa（单色画）
              等都是这一反向影响的产物
            </li>
          </ol>
        </div>

        <h3 className="lesson-subsection-title">8.2 关键美学概念的东西对照</h3>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>东方概念</th>
                <th>含义</th>
                <th>对应的西方运动/概念</th>
                <th>连接点</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>物哀 (Mono no Aware)</td>
                <td>对无常之美的深刻感悟</td>
                <td>浪漫主义 (Romanticism)</td>
                <td>对转瞬即逝之美的追求</td>
              </tr>
              <tr>
                <td>侘寂 (Wabi-Sabi)</td>
                <td>在不完美与朴素中发现美</td>
                <td>Art Brut / 贫穷艺术</td>
                <td>对精致与完美的拒绝</td>
              </tr>
              <tr>
                <td>气韵生动</td>
                <td>画面的生命力与精神共鸣</td>
                <td>抽象表现主义的"行动"概念</td>
                <td>笔触的即时性与能量</td>
              </tr>
              <tr>
                <td>余白 (Yohaku)</td>
                <td>留白的空间是有意义的"空"</td>
                <td>极简主义 (Minimalism)</td>
                <td>less is more 的空间观念</td>
              </tr>
              <tr>
                <td>写意 (Xieyi)</td>
                <td>重神韵轻形似的表达方式</td>
                <td>表现主义 (Expressionism)</td>
                <td>主观情感对客观形象的优先</td>
              </tr>
              <tr>
                <td>浮世 (Ukiyo)</td>
                <td>世俗享乐之美</td>
                <td>波普艺术 (Pop Art)</td>
                <td>大众文化与日常生活的艺术化</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">8.3 藤田嗣治：东西融合的典范</h3>
        <p className="lesson-paragraph">
          <span className="term">藤田嗣治<span className="term-en">Foujita Tsuguharu / Léonard Foujita, 1886—1968</span></span>
          是日本画家中最成功地实现东西方艺术融合的典范。藤田1913年赴巴黎，
          迅速融入了蒙巴纳斯的艺术圈，与毕加索、莫迪利亚尼、苏丁等人交往密切。
          他发展出了一种独特的个人风格——以日本画的<b>细腻墨线</b>勾勒人物轮廓，
          再以西方油画的<b>乳白色肌肤质感</b>填充——这种"线"（东方）与"面"（西方）
          的完美结合被称为<b>"乳白色の肌"</b>（Grand Fond Blanc），
          在巴黎画坛引起了轰动。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fc%2Fc5%2FFoujita-auportrait-1929.jpg"
            alt="藤田嗣治自画像"
          />
          <div className="artwork-caption">
            <div className="artwork-title">《自画像》</div>
            <div className="artwork-meta">藤田嗣治 · 1929年 · 布面油画 · 东京国立近代美术馆</div>
            <div className="artwork-description">
              藤田标志性的齐刘海造型和圆框眼镜——他本人也成为了巴黎艺术界的"日本面孔"。
              注意画面中细腻的墨线轮廓——这是日本画的技法，
              但整体的色调与质感处理完全是油画语言。藤田证明了东西方美术传统不是互斥的，
              而是可以在一位艺术家的手中实现有机融合的。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.4 书道与抽象表现主义</h3>
        <p className="lesson-paragraph">
          东西方美术的对话在二十世纪中期迎来了另一个重要交汇点：
          日本<b>书道</b>（Shodō, 书法）对美国
          <span className="term">抽象表现主义<span className="term-en">Abstract Expressionism</span></span>
          的影响。弗朗茨·克莱恩（Franz Kline）的黑白大幅抽象画——
          粗壮有力的黑色笔触在白色画布上横扫——经常被评论家与日本书法相比较，
          尽管克莱恩本人否认了这种直接影响。
        </p>
        <p className="lesson-paragraph">
          更直接的交流发生在日本<b>具体美术协会</b>（Gutai）与纽约画派之间。
          具体派艺术家如<b>白髪一雄</b>（Shiraga Kazuo）以身体直接在画布上创作——
          他用脚踩着颜料在画布上滑行——这种"行动绘画"（Action Painting）
          与杰克逊·波洛克的滴画法遥相呼应，但其根源可以追溯到日本书法中
          <b>以身体运动书写</b>的传统。
        </p>

        <h3 className="lesson-subsection-title">8.5 融合的未来：从"东西对立"到"世界艺术"</h3>
        <p className="lesson-paragraph">
          在全球化的今天，"东方艺术"与"西方艺术"的二元对立正在逐渐消融。
          日本当代艺术家<b>奈良美智</b>（Nara Yoshitomo）笔下那些大眼睛的"坏女孩"
          既有浮世绘大首绘的构图基因，也有朋克摇滚的反叛精神；
          <b>草间弥生</b>（Kusama Yayoi）的无限圆点网络既回应了"无限"（Infinity）
          这一禅宗式的东方概念，也与西方极简主义和波普艺术并肩而立。
        </p>
        <p className="lesson-paragraph">
          日本美术的故事告诉我们：<b>最深刻的创新往往来自跨文化的碰撞</b>。
          大和绘诞生于对唐风的消化与超越，浮世绘诞生于城市市民文化的蓬勃发展，
          Japonisme诞生于东西方的首次正面相遇，超扁平诞生于全球文化混血的当代。
          在未来，随着文化交流的进一步深化，新的艺术形式必将在东西方传统的
          更深层融合中不断涌现。
        </p>

        <blockquote className="lesson-quote">
          <p>
            亚洲是一体的。虽然喜马拉雅山脉将两个伟大的文明——中国文明与印度文明——
            分隔开来，但那道雪的屏障也未能阻断终极之爱的广袤，
            它是所有亚洲民族共同的思想遗产。
          </p>
          <div className="lesson-quote-source">
            —— 冈仓天心《东洋的理想》开篇 (1903)
          </div>
        </blockquote>

        <div className="lesson-info-box">
          <p><b>本章核心要点回顾</b></p>
          <ul className="lesson-list">
            <li>
              日本美术的演变遵循<b>"学习—内化—创新"</b>的循环模式，
              从全面学习唐朝到发展大和绘，从引入宋元水墨到创造浮世绘
            </li>
            <li>
              <b>侘寂</b>（Wabi-Sabi）和<b>物哀</b>（Mono no Aware）是日本美学的两大核心概念，
              深刻影响了日本各时期的艺术表现
            </li>
            <li>
              <b>浮世绘</b>是日本对世界艺术史最具影响力的贡献——
              它的平面构图、色彩平涂、不对称裁切和日常题材
              直接催化了印象派和后印象派的视觉革命
            </li>
            <li>
              <b>Japonisme</b>不是简单的异国趣味，而是对西方文艺复兴以来
              "正确观看方式"的根本质疑
            </li>
            <li>
              从<b>中国→日本→欧洲→亚洲</b>的文化循环影响链，
              证明了伟大的艺术创新往往诞生于跨文化碰撞的交汇点
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
};
