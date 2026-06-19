import React from 'react';
import { ArtworkImage } from './ArtworkImage';

export const ImpressionismLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">印象派与后印象派</h1>
        <div className="lesson-title-en">Impressionism &amp; Post-Impressionism — The Birth of Modern Art</div>

        <p className="lesson-paragraph">
          在西方艺术史的漫长长河中，没有哪个时刻比<b>印象派的诞生</b>更具爆裂性和变革意义。
          1874年春天，一群被官方沙龙拒之门外的年轻画家在巴黎一间摄影师的工作室里自发举办了展览，
          他们挑战了自文艺复兴以来统治欧洲绘画近四百年的学院传统——从此，艺术的根本追问从
          <b>"如何忠实地再现自然"</b>转向了<b>"如何真实地表达观看"</b>。这一看似微小的转变，
          犹如打开了潘多拉之盒，引爆了20世纪一切现代艺术运动的火药桶：野兽派、立体主义、
          表现主义、抽象艺术……都直接或间接地发端于印象派所点燃的那束光。
        </p>
        <p className="lesson-paragraph">
          本章将从巴比松画派的户外写生革命讲起，经历印象派的黄金年代，深入新印象主义的科学色彩探索，
          直至后印象派三杰——<b>塞尚、梵高、高更</b>——各自开辟的崭新道路。这不仅是一段风格演变的故事，
          更是一部人类视觉解放的思想史。理解印象派，就是理解现代艺术的基因密码。
        </p>

        <blockquote className="lesson-quote">
          <p>在过去，画家画他们所知道的东西；现在，他们画他们所看见的东西。</p>
          <div className="lesson-quote-source">—— 朱尔斯·拉福格 (Jules Laforgue)，法国象征主义诗人</div>
        </blockquote>

        {/* ==================== 1. 前奏：巴比松画派与户外写生 ==================== */}
        <h2 className="lesson-section-title">一、前奏：巴比松画派与户外写生 (Prelude: The Barbizon School &amp; Plein Air)</h2>

        <p className="lesson-paragraph">
          印象派并非凭空诞生。在莫奈举起画笔走向塞纳河畔之前，一代先驱已经悄然完成了从画室到田野的迁徙。
          理解这些前奏，是理解印象派为何在19世纪70年代那个特定时刻爆发的关键。
        </p>

        <h3 className="lesson-subsection-title">1.1 巴比松画派：走出画室的先驱</h3>
        <p className="lesson-paragraph">
          19世纪30至60年代，一群法国画家聚集在巴黎南郊<b>枫丹白露森林</b>边的巴比松村，
          开始了一场安静的革命。他们不再像学院派那样在昏暗的画室里依靠石膏模型和历史传说作画，
          而是<b>直接走进自然</b>，用画笔记录真实的法国乡村景色。这群画家后来被称为
          <span className="term">巴比松画派<span className="term-en">Barbizon School</span></span>。
        </p>
        <p className="lesson-paragraph">
          <b>让-巴蒂斯特·卡米耶·柯罗</b>（Jean-Baptiste-Camille Corot, 1796—1875）是这一运动的灵魂人物。
          他的风景画笼罩着一层银灰色的诗意薄雾，树木、湖泊、晨光在他笔下化为一首首视觉田园诗。
          柯罗有一句名言——<b>"永远忠实于你的第一印象"</b>——这句话直接预言了印象派的核心信条。
          <b>泰奥多尔·卢梭</b>（Théodore Rousseau, 1812—1867）则以更雄浑的笔触描绘枫丹白露的古老橡树，
          被誉为巴比松画派的领袖。而<b>夏尔-弗朗索瓦·多比尼</b>（Charles-François Daubigny, 1817—1878）
          更是将写生推向极致——他在一条改造的小船上顺河而下作画，专注于<b>水面的光影变化</b>，
          这种对瞬间光线的执着直接启发了年轻的莫奈。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fe%2Fed%2FJean-Baptiste-Camille_Corot_-_Ville-d%2527Avray_-_National_Gallery_of_Art.jpg"
            alt="柯罗 维尔达弗雷"
          />
          <div className="artwork-caption">
            <div className="artwork-title">维尔达弗雷 (Ville-d'Avray)</div>
            <div className="artwork-meta">让-巴蒂斯特·卡米耶·柯罗 · 约1867 · 布面油画 · 华盛顿国家美术馆</div>
            <div className="artwork-description">
              柯罗标志性的银灰色调笼罩着整个画面，树木的轮廓在薄雾中若隐若现。
              注意他如何以极简的笔触暗示树叶的颤动，这种对"氛围"而非"细节"的追求，
              正是从巴比松通往印象派的桥梁。柯罗的风景诗意地模糊了"完成"与"未完成"的边界。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">1.2 颜料管的革命：技术推动艺术变革</h3>
        <p className="lesson-paragraph">
          艺术革命有时由最平凡的发明所推动。<b>1841年</b>，美国画家<b>约翰·格弗·兰德</b>
          （John Goffe Rand）发明了<b>可折叠锡管颜料</b>。在此之前，画家必须在画室里自己研磨颜料，
          用动物膀胱袋储存——这些袋子既笨重又容易干燥泄漏。颜料管的出现让画家可以<b>随时随地打开一管现成的颜色</b>，
          彻底解放了户外写生的可能性。雷诺阿后来说过一句半开玩笑的话：
        </p>

        <blockquote className="lesson-quote">
          <p>没有颜料管，就没有塞尚，没有莫奈，没有毕沙罗，也就没有印象主义。</p>
          <div className="lesson-quote-source">—— 皮埃尔-奥古斯特·雷诺阿 (Pierre-Auguste Renoir)</div>
        </blockquote>

        <p className="lesson-paragraph">
          与此同时，<b>法国铁路网络的扩张</b>让画家可以在一两个小时内从巴黎抵达诺曼底海岸、
          阿让特伊的塞纳河畔、或枫丹白露的林间空地。技术基础设施的进步，使
          <span className="term">外光写生<span className="term-en">En plein air</span></span>
          从少数冒险家的实验变成了一整代画家的日常实践。
        </p>

        <h3 className="lesson-subsection-title">1.3 日本主义：来自东方的冲击</h3>
        <p className="lesson-paragraph">
          1853年日本被迫开国后，大量
          <span className="term">浮世绘<span className="term-en">Ukiyo-e</span></span>
          版画随贸易涌入欧洲。巴黎的画家们第一次看到了一种与西方透视法完全不同的视觉语言：
          <b>平涂的色面、大胆的裁切构图、不对称的布局、高视角的俯瞰</b>。这股被称为
          <span className="term">日本主义<span className="term-en">Japonisme</span></span>
          的风潮席卷了整个巴黎艺术界。莫奈收藏了大量浮世绘版画，德加从中汲取了非常规的构图角度，
          梵高更是直接临摹了歌川广重的作品。日本版画对印象派和后印象派的影响体现在以下几个方面：
        </p>
        <ul className="lesson-list">
          <li><b>平面化处理</b>：放弃学院派追求的三维立体幻觉，强调色面的装饰性</li>
          <li><b>大胆裁切</b>：人物或物体被画面边缘截断，营造偶然的"快照"效果</li>
          <li><b>非对称构图</b>：打破古典的中心对称，主体偏向一侧</li>
          <li><b>高度简化的轮廓</b>：用精炼的线条概括形态，省略不必要的细节</li>
          <li><b>自然母题</b>：花鸟、流水、季节变化等主题引发共鸣</li>
        </ul>

        <div className="lesson-info-box">
          <b>🌸 日本主义的影响链</b>：浮世绘 → 印象派（构图革新）→ 后印象派（平涂色面）→
          新艺术运动（装饰性线条）→ 野兽派（大胆色彩平涂）。日本版画对西方现代艺术的影响之深远，
          怎么估计都不过分。莫奈在吉维尼花园中修建的日本桥，本身就是这段跨文化对话的物质证据。
        </div>

        {/* ==================== 2. 印象主义的诞生 ==================== */}
        <h2 className="lesson-section-title">二、印象主义的诞生 (Birth of Impressionism)</h2>

        <h3 className="lesson-subsection-title">2.1 被拒绝的一代</h3>
        <p className="lesson-paragraph">
          19世纪中叶的巴黎艺术界由
          <span className="term">法兰西艺术院<span className="term-en">Académie des Beaux-Arts</span></span>
          和年度<span className="term">沙龙展<span className="term-en">Salon</span></span>
          所主宰。沙龙是艺术家获得声誉和销售机会的唯一官方渠道，而评审委员会坚守着严格的等级体系：
          <b>历史画</b>高于<b>肖像画</b>高于<b>风景画</b>高于<b>静物画</b>。绘画必须轮廓清晰、
          色调沉稳、表面光洁如瓷器。任何违反这些规范的作品——比如莫奈用粗犷笔触描绘的河畔风景，
          或雷诺阿充满光斑的人物——都会被无情地退回。
        </p>
        <p className="lesson-paragraph">
          1863年，拿破仑三世特许举办了<b>"落选者沙龙"</b>（Salon des Refusés），展出被官方沙龙拒绝的作品。
          马奈的《草地上的午餐》在那里引发了巨大丑闻——不是因为裸体本身（古典裸体在学院派作品中司空见惯），
          而是因为马奈画的裸女坐在穿着现代服装的男人旁边，打破了神话与现实的屏障。
          这次事件让年轻的印象派画家们意识到：<b>与其等待学院的认可，不如另辟蹊径</b>。
        </p>

        <h3 className="lesson-subsection-title">2.2 1874年：改变一切的展览</h3>
        <p className="lesson-paragraph">
          <b>1874年4月15日</b>，三十位画家在摄影师<b>纳达尔</b>（Nadar）位于嘉布遣大道35号的工作室
          举办了第一次独立展览，自称<b>"无名画家、雕塑家、版画家协会"</b>。参展者包括莫奈、雷诺阿、
          德加、毕沙罗、西斯莱、塞尚、莫里索等人。展览遭到了媒体的猛烈抨击。
        </p>
        <p className="lesson-paragraph">
          最著名的攻击来自评论家<b>路易·勒罗瓦</b>（Louis Leroy）。他在讽刺杂志《喧噪》上发表文章，
          以莫奈参展作品《印象·日出》的标题为靶子，嘲笑道："印象——我确信如此。
          我对自己说，既然我被'印象'了，那里面一定有某种印象……随便什么壁纸都比这幅海景画更完整！"
          勒罗瓦本想用<b>"印象主义者"（Impressionnistes）</b>这个词来贬低这群画家，
          没想到画家们欣然接受了这个标签——<b>"印象派"由此得名</b>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F5%2F59%2FMonet_-_Impression%252C_Sunrise.jpg"
            alt="印象·日出"
          />
          <div className="artwork-caption">
            <div className="artwork-title">印象·日出 (Impression, soleil levant)</div>
            <div className="artwork-meta">克劳德·莫奈 · 1872 · 布面油画 · 巴黎马蒙丹-莫奈美术馆</div>
            <div className="artwork-description">
              这幅为整个运动命名的画作描绘了勒阿弗尔港的清晨。注意画面几乎完全由色彩构成：
              橙红的太阳倒映在蓝灰色的水面上，港口的船桅和工厂烟囱隐没在薄雾中。
              莫奈关心的不是港口的精确地形，而是<b>那个特定时刻光线触碰水面的方式</b>。
              画面中没有清晰的轮廓线，一切都在颤动和流淌。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">2.3 印象派的核心原则</h3>
        <p className="lesson-paragraph">
          尽管印象派画家之间的风格差异远大于人们通常的想象，但他们共享着以下几条根本信念：
        </p>

        <div className="lesson-info-box">
          <b>🎨 印象派四大核心原则</b><br /><br />
          <b>1. 光是真正的主题（Light as Subject）</b>：
          印象派画家的根本兴趣不在于物体本身，而在于<b>光线如何改变物体的外观</b>。
          同一座大教堂在晨雾、正午和夕阳中呈现出完全不同的面貌——莫奈用整个系列来证明这一点。<br /><br />
          <b>2. 色彩取代素描（Color over Drawing）</b>：
          学院派以精确的轮廓线和明暗法塑形；印象派则认为<b>自然中不存在黑色轮廓</b>，
          形体应该通过色彩的并置和对比来暗示。阴影不是黑的，而是紫色的、蓝色的、绿色的。<br /><br />
          <b>3. 捕捉瞬间（The Fleeting Moment）</b>：
          印象派追求的是某一个<b>不可重复的光线瞬间</b>——风吹动树叶的那一刻、
          阳光穿过云层的那一秒。这要求快速的笔触和果断的决策。<br /><br />
          <b>4. 户外直接作画（Plein Air Painting）</b>：
          在自然光下直接面对母题作画，而非回到画室依靠记忆和素描稿重建场景。
        </div>

        <h3 className="lesson-subsection-title">2.4 碎色技法：并置而非混合</h3>
        <p className="lesson-paragraph">
          印象派最具革命性的技术创新是
          <span className="term">碎色<span className="term-en">Broken Color</span></span>技法。
          传统学院派画法要求画家在调色板上将颜色充分混合，再平滑地涂到画布上，追求"看不见笔触"的完美表面。
          印象派画家则反其道而行之：他们将<b>纯色或接近纯色的小笔触并列放置</b>在画布上，
          让颜色在<b>观者的眼中</b>而非调色板上自行融合。这就是
          <span className="term">视觉混色<span className="term-en">Optical Mixing</span></span>的原理。
        </p>
        <p className="lesson-paragraph">
          例如，要表现一片绿色草地在阳光下的效果，印象派画家不会简单地混出一种绿色涂上去，
          而是将<b>黄色、蓝色、绿色、甚至少量橙色和紫色</b>的小笔触交织在一起。
          从近处看，这些笔触像一片色彩的马赛克；但退后几步，它们在视网膜上融合，
          产生一种比直接混色更加<b>鲜亮、更有振动感</b>的绿色——因为光是加法混色，
          而颜料混合是减法混色，碎色技法绕过了颜料混合时不可避免的灰化。
        </p>

        <div className="lesson-tip-box">
          <span className="tip-label">💡 实践提示</span>
          <p>
            尝试碎色技法时，从远处观察你的画面。在30厘米处看起来是一团混乱的色点，
            在两三米外可能会变成一片充满生命力的光影。关键是<b>笔触的大小要与观看距离匹配</b>：
            大型画作可以用更粗犷的笔触，小幅作品则需要更精细的并置。
          </p>
        </div>

        {/* ==================== 3. 印象派大师 ==================== */}
        <h2 className="lesson-section-title">三、印象派大师 (The Impressionist Masters)</h2>

        <p className="lesson-paragraph">
          印象派从来不是一个教条统一的"流派"——它更像是一群志同道合的画家在某个历史时刻的聚合。
          每位画家都有自己独特的关注点和风格。让我们逐一认识这些改变了艺术史走向的大师。
        </p>

        <h3 className="lesson-subsection-title">3.1 克劳德·莫奈 — 光的追猎者</h3>
        <p className="lesson-paragraph">
          <b>克劳德·莫奈</b>（Claude Monet, 1840—1926）是印象派最核心的人物，
          也是将"捕捉光线"这一理念贯彻得最彻底的画家。如果说印象派是一场关于光的宗教，
          那莫奈就是它最虔诚的教徒。他的一生可以被概括为一场<b>对光的无尽追猎</b>。
        </p>
        <p className="lesson-paragraph">
          莫奈最伟大的创新是<span className="term">系列绘画<span className="term-en">Series Painting</span></span>
          的概念。从1890年代开始，他不再满足于画一张风景，而是对<b>同一个母题</b>在不同时间、
          不同光线条件下反复描绘：<b>干草垛</b>（Haystacks）系列约30幅，<b>鲁昂大教堂</b>（Rouen Cathedral）
          系列约30幅，<b>睡莲</b>（Water Lilies）系列多达250余幅。通过这种近乎偏执的重复，
          莫奈证明了一个激进的观点：<b>绘画的主题不是物体，而是光本身</b>。
          同一座大教堂在清晨是蓝紫色的，在正午是金白色的，在夕阳中是橙红色的——
          它们是同一座建筑，却是完全不同的绘画。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fa%2Faa%2FClaude_Monet_-_Water_Lilies_-_1906%252C_Chicago.jpg"
            alt="睡莲"
          />
          <div className="artwork-caption">
            <div className="artwork-title">睡莲 (Water Lilies)</div>
            <div className="artwork-meta">克劳德·莫奈 · 1906 · 布面油画 · 芝加哥艺术博物馆</div>
            <div className="artwork-description">
              莫奈晚年的睡莲系列是印象派的终极成就。画面几乎消解了天空与水面的界限，
              睡莲漂浮在一片由倒影、波光和色彩构成的无限空间中。
              这些作品已经接近了抽象——如果你遮住标题，它们可以被看作纯粹的色彩场域。
              艺术史学家因此将晚年莫奈视为抽象表现主义的先驱。
            </div>
          </div>
        </div>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F6%2F6d%2FClaude_Monet_-_Rouen_Cathedral%252C_Facade_%2528Sunset%2529.jpg"
            alt="鲁昂大教堂 (日落)"
          />
          <div className="artwork-caption">
            <div className="artwork-title">鲁昂大教堂，正面（日落）(Rouen Cathedral, Facade (Sunset))</div>
            <div className="artwork-meta">克劳德·莫奈 · 1892-1894 · 布面油画 · 马蒙丹-莫奈美术馆</div>
            <div className="artwork-description">
              莫奈从同一个窗口观察鲁昂大教堂，在不同时间段反复绘制。在这幅日落版本中，
              哥特式建筑的石雕细节完全溶解在橙金色的光辉中，教堂变成了一面承载光线的屏幕。
              建筑的"实体"让位于光的"氛围"——这就是印象派的终极宣言。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.2 皮埃尔-奥古斯特·雷诺阿 — 光与欢愉的画家</h3>
        <p className="lesson-paragraph">
          <b>雷诺阿</b>（Pierre-Auguste Renoir, 1841—1919）是印象派中最温暖、最"人间"的画家。
          如果莫奈痴迷于自然光线，那雷诺阿的目光始终落在<b>人</b>身上——准确地说，
          是落在<b>被阳光沐浴的快乐的人们</b>身上。他画舞会、午餐聚会、划船郊游，
          画面中总是弥漫着一种不可抗拒的<b>生活之美</b>。
        </p>
        <p className="lesson-paragraph">
          雷诺阿最擅长的是<span className="term">斑驳光影<span className="term-en">Dappled Light</span></span>
          的表现——阳光穿过树叶投射在人物身上，形成流动的光斑和阴影。在他的代表作《煎饼磨坊的舞会》中，
          数十个人物在露天舞会上旋转，树影投下的光斑在他们的衣服、脸庞和地面上跳动，
          整个画面仿佛在呼吸。雷诺阿后来回忆说自己最关心的是"把颜色搞得像花一样灿烂"。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F2%2F21%2FPierre-Auguste_Renoir%252C_Le_Moulin_de_la_Galette.jpg"
            alt="煎饼磨坊的舞会"
          />
          <div className="artwork-caption">
            <div className="artwork-title">煎饼磨坊的舞会 (Bal du moulin de la Galette)</div>
            <div className="artwork-meta">皮埃尔-奥古斯特·雷诺阿 · 1876 · 布面油画 · 巴黎奥赛美术馆</div>
            <div className="artwork-description">
              这是印象派最伟大的人物画之一。雷诺阿在蒙马特山顶的露天舞场实地写生，
              捕捉了巴黎工人阶级周日午后的欢乐时光。注意阳光透过树叶在人物身上投下的蓝紫色斑点——
              这些色斑在当时被批评家嘲笑为"尸体上的腐烂痕迹"，但它们恰恰是雷诺阿对真实光线最敏锐的观察。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.3 埃德加·德加 — 非典型印象派</h3>
        <p className="lesson-paragraph">
          <b>德加</b>（Edgar Degas, 1834—1917）是印象派中最独特的存在。他几乎不画户外风景，
          偏爱<b>室内光线</b>——剧院的脚光、排练室的自然光、咖啡馆的煤气灯。
          他的题材也独树一帜：<b>芭蕾舞者、赛马、洗衣女工、浴女</b>。然而，他与印象派分享着
          对<b>瞬间、运动和非传统构图</b>的执着。
        </p>
        <p className="lesson-paragraph">
          德加深受日本版画和新兴摄影术的影响，他的构图常常采用<b>极端的裁切和不寻常的视角</b>：
          舞者被画面边缘截断一半，场景从高处或斜上方俯瞰，主体偏离中心。这种"快照式"的构图
          在当时看来粗糙而随意，但实际上是经过精心计算的——德加是一位<b>伪装成即兴的完美主义者</b>。
          他还是一位卓越的<span className="term">色粉画<span className="term-en">Pastel</span></span>大师，
          晚年的色粉作品以层层交织的色彩条纹创造出织锦般的华丽效果。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F9%2F98%2FEdgar_Degas_-_L%2527%25C3%2589toile_%2528La_danseuse_sur_la_sc%25C3%25A8ne%2529.jpg"
            alt="舞台上的舞者（明星）"
          />
          <div className="artwork-caption">
            <div className="artwork-title">舞台上的舞者 / 明星 (L'Étoile / The Star)</div>
            <div className="artwork-meta">埃德加·德加 · 约1878 · 色粉画 · 巴黎奥赛美术馆</div>
            <div className="artwork-description">
              德加标志性的芭蕾舞题材和非对称构图的典范。首席舞者独占前景右侧，
              而舞台后方的其他舞者和幕布间的黑衣男子（可能是赞助人）被推到暗处。
              注意极端的高视角——仿佛从包厢向下俯视。舞者的裙纱在脚光中闪烁，
              色粉的粉质肌理完美模拟了薄纱的轻盈感。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">3.4 卡米耶·毕沙罗 — 印象派之父</h3>
        <p className="lesson-paragraph">
          <b>毕沙罗</b>（Camille Pissarro, 1830—1903）是印象派中年龄最大、人格最受尊敬的画家，
          被后辈亲切地称为<b>"印象派之父"</b>。他是唯一参加了全部八次印象派展览（1874—1886）的画家。
          毕沙罗以<b>法国乡村的田园风景</b>为主题——犁地的农民、赶集的村民、果园中的农妇——
          用温和而坚定的笔触记录了一个即将被工业化吞没的田园世界。
        </p>
        <p className="lesson-paragraph">
          毕沙罗的伟大不仅在于他的画作，更在于他作为<b>导师和精神领袖</b>的角色。
          他指导过塞尚（"我们都出自毕沙罗"，塞尚如是说）、高更，以及后来的新印象派画家修拉和西涅克。
          他始终保持着开放的心态，晚年甚至一度采用了点彩技法来实验新的可能性。
        </p>

        <h3 className="lesson-subsection-title">3.5 贝尔特·莫里索 — 女性视角的先驱</h3>
        <p className="lesson-paragraph">
          <b>莫里索</b>（Berthe Morisot, 1841—1895）是印象派核心圈子中最重要的女性画家。
          在19世纪的法国，女性不被允许独自出入咖啡馆或公共场所，但莫里索将这种限制转化为独特的优势：
          她描绘了<b>家庭生活的亲密场景</b>——花园中的母女、窗前阅读的女人、摇篮旁的母亲。
          这些题材在男性画家的作品中几乎完全缺席。
        </p>
        <p className="lesson-paragraph">
          莫里索的笔触极为松散、灵动，甚至比莫奈和雷诺阿更大胆地留下<b>未完成的空白</b>，
          让画布的白底成为画面的一部分。她的作品充满了一种<b>空气流动的感觉</b>，
          仿佛画面本身也在呼吸。马奈（她的妯娌）曾评价她的用色"精致得让人嫉妒"。
        </p>

        <h3 className="lesson-subsection-title">3.6 阿尔弗雷德·西斯莱 — 纯粹的风景印象派</h3>
        <p className="lesson-paragraph">
          <b>西斯莱</b>（Alfred Sisley, 1839—1899）是印象派中最"纯粹"的风景画家——
          他一生几乎只画风景，从未像莫奈那样涉足人物，也不像雷诺阿那样转向古典主义。
          他钟爱<b>巴黎近郊的河流、运河和小镇</b>，尤其擅长表现法国冬季柔和的灰色天空和水面的倒影。
          西斯莱的画面有一种安静的诗意，不如莫奈那样激烈，却更加内敛和统一。
          他的《马尔利港洪水》系列是印象派风景画的巅峰之作。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F8%2F80%2FAlfred_Sisley_-_Flood_at_Port-Marly_-_Google_Art_Project.jpg"
            alt="马尔利港洪水"
          />
          <div className="artwork-caption">
            <div className="artwork-title">马尔利港洪水 (Flood at Port-Marly)</div>
            <div className="artwork-meta">阿尔弗雷德·西斯莱 · 1876 · 布面油画 · 巴黎奥赛美术馆</div>
            <div className="artwork-description">
              西斯莱以冷静而抒情的笔触记录了塞纳河畔小镇的洪水场景。
              水面倒映着天空和建筑，模糊了实体与倒影的界限。
              他的色调统一而微妙——灰蓝色的天空、褐黄色的建筑、银灰色的水面——
              一切都笼罩在同一个光线氛围中，体现了印象派对"光的包络"的极致追求。
            </div>
          </div>
        </div>

        {/* ==================== 4. 印象主义的技法革命 ==================== */}
        <h2 className="lesson-section-title">四、印象主义的技法革命 (The Technical Revolution)</h2>

        <h3 className="lesson-subsection-title">4.1 色彩理论的实践应用</h3>
        <p className="lesson-paragraph">
          印象派画家并非只是"凭感觉"画画的浪漫主义者——他们对<b>色彩科学</b>有着深刻的理解，
          尤其受到了法国化学家<b>米歇尔·欧仁·谢弗勒尔</b>（Michel Eugène Chevreul）
          关于<span className="term">同时对比<span className="term-en">Simultaneous Contrast</span></span>
          的色彩理论影响。谢弗勒尔发现，两种颜色并置时会相互影响：
          红色旁边的绿色看起来更绿，暖色旁边的冷色看起来更冷。
        </p>
        <p className="lesson-paragraph">
          印象派画家将这一原理转化为实践，最重要的创新是<b>互补色阴影</b>的发现：
          学院派传统认为阴影是深棕色或黑色的；但印象派画家通过户外观察发现，
          <b>阴影中充满了受光面颜色的互补色</b>——黄色阳光下的阴影是紫色的，
          橙色夕阳下的阴影是蓝色的。这一发现彻底改变了色彩实践。
        </p>

        <div className="lesson-info-box">
          <b>🔬 互补色阴影原理</b><br /><br />
          当阳光（暖黄色）照射在物体上时，阴影中不仅有光线缺失造成的暗度，
          还有视网膜对暖色的互补反应——产生冷紫/蓝色的视觉感受。印象派画家因此用
          <b>紫色和蓝色</b>取代了传统的黑色和棕色来画阴影，使画面即使在暗部也充满色彩。
          这就是为什么印象派的画作看起来比学院派的更"明亮"——他们从画面中彻底驱逐了无彩色的黑暗。
        </div>

        <h3 className="lesson-subsection-title">4.2 可见笔触作为美学宣言</h3>
        <p className="lesson-paragraph">
          在学院派的标准中，理想的画面表面应该<b>光洁如镜</b>，看不到任何笔触的痕迹。
          画家被训练去抹平一切笔触，让画面看起来像是自然的窗口而非人工的产物。
          印象派画家则<b>故意保留甚至强调笔触</b>，将每一道色痕视为<b>绘画行为本身的证据</b>。
        </p>
        <p className="lesson-paragraph">
          这种"未完成感"在当时被视为懒惰和无能，但对后世而言意义深远：它首次宣告了
          <b>绘画不仅仅是一扇透明的窗户——画布、颜料、笔触本身就是画面的组成部分</b>。
          这一观念直接通往了20世纪的现代主义：从塞尚的几何笔触到梵高的漩涡笔触，
          从野兽派的原始色块到抽象表现主义的行动绘画，画家的"手"——
          而非画家描绘的"对象"——成为了艺术关注的核心。
        </p>

        <h3 className="lesson-subsection-title">4.3 光的"包络"</h3>
        <p className="lesson-paragraph">
          莫奈使用过一个极为精妙的概念：
          <span className="term">光的包络<span className="term-en">Enveloppe</span></span>——
          即笼罩着所有物体的、统一的光线氛围。在户外，所有物体都浸泡在同一个光源（太阳）的光线中，
          它们的色调因此被统一在同一个色彩和谐之中。表现这种"包络"的关键在于：
        </p>
        <ul className="lesson-list">
          <li><b>色调统一</b>：整个画面被一种主导色调笼罩（如夕阳时的金橙色、阴天的银灰色）</li>
          <li><b>边缘柔化</b>：物体的轮廓在光线中模糊，与周围环境融为一体</li>
          <li><b>色彩反射</b>：物体的颜色相互影响——绿草的反射光会让白色裙子的下摆呈现淡绿色</li>
          <li><b>大气透视</b>：远处的物体在色彩和明度上趋向天空的颜色</li>
        </ul>

        <h3 className="lesson-subsection-title">4.4 学院派 vs 印象派：技法对照表</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>学院派 (Academic)</th>
                <th>印象派 (Impressionist)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>创作地点</td>
                <td>画室，依靠素描稿和模特</td>
                <td>户外写生，直接面对自然</td>
              </tr>
              <tr>
                <td>构图原则</td>
                <td>精心安排的古典构图</td>
                <td>快照式即兴构图，大胆裁切</td>
              </tr>
              <tr>
                <td>轮廓线</td>
                <td>清晰、精确的轮廓</td>
                <td>模糊的、溶解在色彩中的边缘</td>
              </tr>
              <tr>
                <td>色彩混合</td>
                <td>在调色板上充分混合</td>
                <td>在画布上并置纯色（碎色技法）</td>
              </tr>
              <tr>
                <td>阴影处理</td>
                <td>深棕色、黑色阴影</td>
                <td>紫色、蓝色等互补色阴影</td>
              </tr>
              <tr>
                <td>笔触</td>
                <td>隐藏、抹平，追求光洁表面</td>
                <td>可见的、有表现力的笔触</td>
              </tr>
              <tr>
                <td>题材等级</td>
                <td>历史画 &gt; 肖像 &gt; 风景 &gt; 静物</td>
                <td>无等级，日常生活同样值得描绘</td>
              </tr>
              <tr>
                <td>时间感</td>
                <td>永恒的、理想化的瞬间</td>
                <td>转瞬即逝的特定时刻</td>
              </tr>
              <tr>
                <td>完成度</td>
                <td>高度完成的"完美"画面</td>
                <td>"未完成"的、开放的画面</td>
              </tr>
              <tr>
                <td>美学追求</td>
                <td>再现的精确性和理想美</td>
                <td>视觉感受的真实性</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 5. 新印象主义 / 点彩派 ==================== */}
        <h2 className="lesson-section-title">五、新印象主义 / 点彩派 (Neo-Impressionism / Pointillism)</h2>

        <p className="lesson-paragraph">
          到了1880年代中期，一些年轻画家开始质疑印象派在色彩并置方面的"随意性"。
          他们认为印象派的碎色技法虽然方向正确，但<b>过于凭感觉和直觉</b>，
          缺乏系统的科学基础。由此诞生了一种更为严谨的色彩并置方法——
          <span className="term">新印象主义<span className="term-en">Neo-Impressionism</span></span>，
          又称<span className="term">点彩派<span className="term-en">Pointillism</span></span>
          或<span className="term">分色主义<span className="term-en">Divisionism</span></span>。
        </p>

        <h3 className="lesson-subsection-title">5.1 乔治·修拉 — 用科学改造印象派</h3>
        <p className="lesson-paragraph">
          <b>乔治·修拉</b>（Georges Seurat, 1859—1891）是新印象主义的创始人。
          他深入研究了谢弗勒尔的色彩理论、赫尔曼·冯·亥姆霍兹的光学理论和奥格登·鲁德的色彩科学著作，
          试图将印象派凭直觉实践的色彩并置建立在<b>严格的科学基础</b>之上。
        </p>
        <p className="lesson-paragraph">
          修拉的方法是将画面分解为<b>均匀的、极小的纯色圆点</b>，按照精确计算的色彩关系并列排列。
          他相信，当这些色点在观者视网膜上混合时，会产生比颜料直接混合<b>更纯净、更明亮</b>的色彩效果。
          这种技法被称为<span className="term">光学混色<span className="term-en">Optical Mixture</span></span>。
          每一幅画都需要数月甚至一两年的工作——这与印象派追求的即时性形成了鲜明对比。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F7%2F7d%2FA_Sunday_on_La_Grande_Jatte%252C_Georges_Seurat%252C_1884.jpg"
            alt="大碗岛的星期天下午"
          />
          <div className="artwork-caption">
            <div className="artwork-title">大碗岛的星期天下午 (A Sunday Afternoon on the Island of La Grande Jatte)</div>
            <div className="artwork-meta">乔治·修拉 · 1884-1886 · 布面油画 · 芝加哥艺术博物馆</div>
            <div className="artwork-description">
              这幅约2×3米的巨作花了修拉两年时间完成，是点彩技法最伟大的宣言。
              数以百万计的微小色点构成了塞纳河畔的周日休闲场景。
              尽管手法极度理性，画面却散发出一种奇特的静谧和永恒感——
              人物如同被凝固在琥珀中的雕像。修拉将印象派的瞬间性转化为了纪念碑式的庄严。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">5.2 保罗·西涅克 — 理论家与传播者</h3>
        <p className="lesson-paragraph">
          <b>保罗·西涅克</b>（Paul Signac, 1863—1935）是修拉的挚友和理论同道。
          在修拉于31岁英年早逝后，西涅克成为新印象主义的旗手和理论阐释者，
          他的著作《从欧仁·德拉克洛瓦到新印象主义》（1899）系统地论述了分色主义的原理和历史。
          与修拉微小而均匀的色点不同，西涅克后期的色块更大、更像马赛克方砖，
          色彩也更加明快艳丽，影响了后来的野兽派画家马蒂斯。
        </p>

        <div className="lesson-tip-box">
          <span className="tip-label">🔬 分色主义的原理与局限</span>
          <p>
            分色主义的理论基础是<b>加法混色</b>——不同颜色的光混合时会变得更亮。
            但颜料色点并非真正的光源，它们仍然遵循减法混色的部分规律，
            因此纯粹的光学混色效果实际上只能<b>部分实现</b>。
            修拉的画作之所以动人，不仅在于色彩科学的应用，更在于他对构图、对比和氛围的
            整体把控。<b>科学是起点，但诗意才是终点。</b>
          </p>
        </div>

        {/* ==================== 6. 后印象主义三杰 ==================== */}
        <h2 className="lesson-section-title">六、后印象主义三杰 (The Post-Impressionist Trinity)</h2>

        <p className="lesson-paragraph">
          <span className="term">后印象主义<span className="term-en">Post-Impressionism</span></span>
          是英国评论家<b>罗杰·弗莱</b>（Roger Fry）在1910年为伦敦一场展览创造的术语，
          用来概括那些<b>从印象派出发、却超越了印象派</b>的画家。后印象派不是一个统一的流派，
          而是三条截然不同的道路——塞尚通向结构，梵高通向情感，高更通向象征——
          这三条道路分别催生了20世纪的立体主义、表现主义和象征/原始主义。
        </p>

        <h3 className="lesson-subsection-title">6.1 保罗·塞尚 — 现代艺术之父</h3>
        <p className="lesson-paragraph">
          <b>保罗·塞尚</b>（Paul Cézanne, 1839—1906）是被毕加索称为<b>"我们所有人的父亲"</b>、
          被马蒂斯称为<b>"我们所有人的指路人"</b>的画家。如果只能选一位19世纪画家作为
          20世纪所有现代艺术运动的共同祖先，那一定是塞尚。他的伟大在于：在印象派解放了色彩之后，
          他重新为绘画找到了<b>结构</b>。
        </p>
        <p className="lesson-paragraph">
          塞尚对印象派有一个著名的不满：他认为印象派太过专注于光线的变幻，
          以至于丧失了自然界<b>内在的坚固和永恒</b>。他说自己要
          <b>"用印象主义创造出某种像美术馆中的艺术那样坚实和持久的东西"</b>。
          他的解决方案是双重的：
        </p>

        <h4 className="lesson-h4">几何简化：用圆柱、球体和圆锥处理自然</h4>
        <p className="lesson-paragraph">
          塞尚最著名的格言是：<b>"用圆柱体、球体和圆锥体来处理自然。"</b>
          这并不意味着他要把苹果画成几何体——而是说，他追求的是物体<b>潜在的几何本质</b>，
          是隐藏在表象之下的基本结构。在他的静物画中，苹果、盘子和桌布被简化为
          <b>坚实的体积</b>，但又不像学院派那样追求照相般的精确。
          每一笔都同时服务于两个目的：表现物体的三维形态<b>和</b>构建画面的二维结构。
        </p>

        <h4 className="lesson-h4">多视点：打破单一透视</h4>
        <p className="lesson-paragraph">
          塞尚的另一个革命性创新是在同一幅画中引入<b>多个视点</b>。
          在他的静物画中，桌子的前沿和后沿常常不在同一水平线上，瓶子的椭圆口似乎从不同角度观看——
          这不是"画错了"，而是塞尚有意为之。他相信，<b>真实的观看经验并非单点透视所能涵盖</b>，
          因为我们的目光始终在移动，从不同角度审视同一个物体。
          这种多视点的观念直接催生了毕加索和布拉克的立体主义。
        </p>

        <blockquote className="lesson-quote">
          <p>用圆柱体、球体和圆锥体来处理自然，让所有事物都被放置在适当的透视中，使物体的每一面都朝向一个中心点。</p>
          <div className="lesson-quote-source">—— 保罗·塞尚 (Paul Cézanne)，1904年致埃米尔·贝尔纳的信</div>
        </blockquote>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F6%2F67%2FPaul_C%25C3%25A9zanne_-_Mont_Sainte-Victoire_-_Google_Art_Project.jpg"
            alt="圣维克多山"
          />
          <div className="artwork-caption">
            <div className="artwork-title">圣维克多山 (Mont Sainte-Victoire)</div>
            <div className="artwork-meta">保罗·塞尚 · 约1887 · 布面油画 · 科陶德美术馆</div>
            <div className="artwork-description">
              塞尚一生反复描绘他家乡普罗旺斯的圣维克多山，留下了约60幅油画和水彩。
              在这幅中，山体、天空和前景的平原被分解为<b>色彩的平面和块体</b>，
              每一笔都像是一块小小的色彩砖石，共同砌筑出自然的"建筑"。
              塞尚不是在画一座山的外观，而是在构建一座山的结构——
              这正是他对印象派的超越和对立体主义的预言。
            </div>
          </div>
        </div>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F3%2F3a%2FPaul_C%25C3%25A9zanne_-_Still_Life_with_Apples_-_Google_Art_Project.jpg"
            alt="有苹果的静物"
          />
          <div className="artwork-caption">
            <div className="artwork-title">有苹果的静物 (Still Life with Apples)</div>
            <div className="artwork-meta">保罗·塞尚 · 约1895-1898 · 布面油画 · 纽约现代艺术博物馆</div>
            <div className="artwork-description">
              注意桌布如何以近乎雕塑般的体量感呈现，每一个苹果都像是用色彩雕凿出的圆形体积。
              如果仔细观察，你会发现桌面的透视并不"正确"——左侧和右侧似乎从不同角度观看。
              这种有意的"扭曲"正是塞尚多视点方法的体现，它预言了立体主义将物体
              从多个角度同时呈现的革命。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">6.2 文森特·梵高 — 以色彩燃烧的灵魂</h3>
        <p className="lesson-paragraph">
          <b>文森特·梵高</b>（Vincent van Gogh, 1853—1890）可能是历史上最广为人知的画家，
          也是艺术与生命交织最悲壮的传奇。他仅有短短十年的艺术生涯（1880—1890），
          却留下了约2100件作品，包括约860幅油画。他的画作在生前几乎无人问津，
          死后却成为了世界上最昂贵的艺术品。
        </p>
        <p className="lesson-paragraph">
          如果说塞尚在印象派之后追求<b>结构</b>，那么梵高追求的就是<b>情感</b>。
          他将色彩和笔触变成了<b>情感的直接传导媒介</b>——不是描述性的，而是表现性的。
          一片麦田在梵高笔下不只是"黄色的田野"，而是<b>焦虑、热烈、或狂喜的视觉等价物</b>。
        </p>

        <h4 className="lesson-h4">漩涡笔触：内在风暴的视觉化</h4>
        <p className="lesson-paragraph">
          梵高最具标志性的技法是那些<b>旋转、翻涌、厚重的笔触</b>。在《星夜》中，
          夜空化为一个巨大的漩涡，星辰像燃烧的光轮，月亮像一把金黄色的镰刀，
          柏树像一簇暗绿色的火焰直冲天际。这些笔触不是对自然外观的记录，
          而是梵高<b>内心感受</b>的物质化。每一笔都是一次情感的挤压和释放。
        </p>

        <h4 className="lesson-h4">色彩作为情感语言</h4>
        <p className="lesson-paragraph">
          梵高对色彩有着极为独特的理解。他不是在"观察"颜色然后"记录"它，
          而是用色彩来<b>表达情绪</b>。他在给弟弟提奥的信中详细阐述了自己的色彩理论：
          <b>黄色</b>象征爱、温暖、阳光和希望（《向日葵》）；<b>蓝色</b>象征无限、忧郁和超越
          （《星夜》）；<b>红色与绿色</b>的对比表达"人类可怕的激情"（《夜间咖啡馆》）。
          这种将色彩从描述功能解放为表达功能的做法，直接预言了表现主义和野兽派。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fe%2Fea%2FVan_Gogh_-_Starry_Night_-_Google_Art_Project.jpg%2F1280px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg"
            alt="星夜"
          />
          <div className="artwork-caption">
            <div className="artwork-title">星夜 (The Starry Night)</div>
            <div className="artwork-meta">文森特·梵高 · 1889 · 布面油画 · 纽约现代艺术博物馆</div>
            <div className="artwork-description">
              这也许是西方艺术史上被复制次数最多的画作。梵高在圣雷米疗养院的窗口画下了这片翻涌的夜空。
              巨大的螺旋状星云、闪烁如火的星辰、火焰般的柏树——一切都在运动，
              一切都被画家内心的力量所扭曲和放大。小镇和远山则保持着相对的平静，
              形成了动与静、天与地、狂野与安宁的戏剧性对比。
              这幅画标志着绘画从"再现"走向"表现"的关键转折。
            </div>
          </div>
        </div>

        <div className="artwork-grid">
          <div className="artwork-example">
            <ArtworkImage
              src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F4%2F46%2FVincent_Willem_van_Gogh_127.jpg"
              alt="向日葵"
            />
            <div className="artwork-caption">
              <div className="artwork-title">向日葵 (Sunflowers)</div>
              <div className="artwork-meta">文森特·梵高 · 1888 · 布面油画 · 伦敦国家美术馆</div>
              <div className="artwork-description">
                梵高在阿尔勒创作的向日葵系列是他用色彩表达情感的极致体现。
                整幅画几乎只用了黄色的不同变体——从柠檬黄到土黄到橙黄——
                创造出一种热烈而近乎灼人的视觉效果。
                花瓣的厚涂笔触赋予了画面雕塑般的物质感。
              </div>
            </div>
          </div>
          <div className="artwork-example">
            <ArtworkImage
              src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F7%2F76%2FVincent_van_Gogh_-_De_slaapkamer_-_Google_Art_Project.jpg"
              alt="阿尔勒的卧室"
            />
            <div className="artwork-caption">
              <div className="artwork-title">阿尔勒的卧室 (The Bedroom)</div>
              <div className="artwork-meta">文森特·梵高 · 1888 · 布面油画 · 阿姆斯特丹梵高美术馆</div>
              <div className="artwork-description">
                梵高在信中说这幅画要表达"绝对的平静与安宁"——通过大面积的平涂色彩和简化的形体。
                注意透视如何被刻意扭曲：地板向上倾斜，墙壁向内倾倒。
                色彩对比鲜明——蓝色的墙壁、黄色的床和椅子、红色的被单——
                每种颜色都是一种情感状态的编码。
              </div>
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">6.3 保罗·高更 — 走向原始的象征主义者</h3>
        <p className="lesson-paragraph">
          <b>保罗·高更</b>（Paul Gauguin, 1848—1903）是后印象派中最叛逆的灵魂。
          他原是巴黎股票经纪人，35岁放弃了富裕的中产阶级生活投身绘画，
          最终远走大溪地寻找"文明未曾污染的纯真"。如果说塞尚回答了"如何构建画面"，
          梵高回答了"如何表达情感"，那高更要回答的问题是：<b>"绘画如何承载意义"</b>。
        </p>
        <p className="lesson-paragraph">
          高更发展出一种被称为
          <span className="term">景泰蓝主义<span className="term-en">Cloisonnism</span></span>
          的风格——<b>平涂的大面积纯色被粗黑的轮廓线分隔</b>，像中世纪的彩色玻璃窗或景泰蓝珐琅器。
          这种手法彻底抛弃了印象派的光影真实感，转而追求<b>装饰性、象征性和原始性</b>。
          他的色彩选择不再基于自然观察，而是基于<b>情感和象征含义</b>——
          红色的沙滩、蓝色的树干、绿色的天空，这些"不正确"的色彩服务于画面的精神主题。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F7%2F76%2FPaul_Gauguin_-_D%2527ou_venons-nous.jpg"
            alt="我们从哪里来？我们是谁？我们往哪里去？"
          />
          <div className="artwork-caption">
            <div className="artwork-title">我们从哪里来？我们是谁？我们往哪里去？ (Where Do We Come From? What Are We? Where Are We Going?)</div>
            <div className="artwork-meta">保罗·高更 · 1897-1898 · 布面油画 · 波士顿美术馆</div>
            <div className="artwork-description">
              高更自认为的毕生杰作，也是后印象派最宏大的象征主义宣言。
              这幅约1.4×3.7米的巨作应从右向左"阅读"：右侧的婴儿象征"从哪里来"，
              中央采果的青年象征"是谁"，左侧蜷缩的老妇象征"往哪里去"。
              大溪地的热带景色和人物被笼罩在一层梦幻般的蓝绿色调中。
              高更在绝望中创作了这幅画——它既是遗嘱，也是终极的哲学追问。
            </div>
          </div>
        </div>

        <div className="lesson-info-box">
          <b>🔺 后印象派三杰的三条道路</b><br /><br />
          <b>塞尚 → 结构 → 立体主义（毕加索、布拉克）</b>：
          几何简化、多视点、色彩的建筑性使用<br /><br />
          <b>梵高 → 情感 → 表现主义（蒙克、基希纳、德国表现主义）</b>：
          扭曲的形体、强烈的色彩对比、笔触的情感表达<br /><br />
          <b>高更 → 象征 → 野兽派（马蒂斯）、象征主义、原始主义</b>：
          平涂色面、装饰性构图、非自然色彩的象征运用<br /><br />
          这三条道路汇聚在一起，构成了20世纪现代艺术的全部基因。
        </div>

        {/* ==================== 7. 纳比派与象征主义 ==================== */}
        <h2 className="lesson-section-title">七、纳比派与象征主义 (Nabis &amp; Symbolism)</h2>

        <p className="lesson-paragraph">
          在印象派和后印象派的波澜壮阔的主旋律之外，
          还有两条同样重要的支流在19世纪末汇入了现代艺术的大河：
          <span className="term">纳比派<span className="term-en">Nabis</span></span>和
          <span className="term">象征主义<span className="term-en">Symbolism</span></span>。
          它们从不同角度回应了印象派留下的问题，并为20世纪初的艺术爆发铺平了道路。
        </p>

        <h3 className="lesson-subsection-title">7.1 纳比派：绘画是装饰的平面</h3>
        <p className="lesson-paragraph">
          "纳比"一词源自希伯来语，意为<b>"先知"</b>。这个小型画家团体（约1888—1900）
          直接受到了高更在布列塔尼创作的启发。他们的核心信条来自画家
          <b>莫里斯·德尼</b>（Maurice Denis）的一句名言：
        </p>

        <blockquote className="lesson-quote">
          <p>
            记住，一幅画——在它是一匹战马、一个裸女或什么轶事之前——
            本质上是一个平面，上面按照某种秩序覆盖着色彩。
          </p>
          <div className="lesson-quote-source">—— 莫里斯·德尼 (Maurice Denis)，1890</div>
        </blockquote>

        <p className="lesson-paragraph">
          这句话被视为<b>现代主义形式主义</b>的奠基宣言——它首次明确宣告，
          绘画的首要身份不是对外部世界的模仿，而是一个<b>由色彩和形式构成的自足的平面对象</b>。
          纳比派的两位核心画家各有独特的贡献：
        </p>
        <p className="lesson-paragraph">
          <b>皮埃尔·博纳尔</b>（Pierre Bonnard, 1867—1947）被称为"日本纳比"，
          他的室内场景充满了缤纷的色彩和复杂的图案——花卉壁纸、格纹桌布、斑斓的花园光影——
          日常空间在他的画中变成了色彩的万花筒。<b>爱德华·维亚尔</b>（Édouard Vuillard, 1868—1940）
          则擅长<span className="term">亲密主义<span className="term-en">Intimisme</span></span>——
          描绘家庭生活中最私密、最安静的时刻：母亲缝纫、姐妹阅读、客厅中的午后。
          他的人物常常与背景的图案融为一体，仿佛人本身也变成了装饰纹样的一部分。
        </p>

        <h3 className="lesson-subsection-title">7.2 象征主义：可见世界之外</h3>
        <p className="lesson-paragraph">
          如果说印象派关注的是<b>眼睛看到的东西</b>，象征主义关注的则是<b>眼睛看不到的东西</b>——
          梦境、神话、内心的恐惧与渴望、死亡与超越。象征主义画家认为，
          可见的现实世界只是<b>更深层精神现实的面纱</b>，艺术家的任务是掀开这层面纱。
        </p>
        <p className="lesson-paragraph">
          <b>古斯塔夫·莫罗</b>（Gustave Moreau, 1826—1898）是象征主义绘画的先驱。
          他的画面充满了神话人物、珠宝般的色彩和梦幻般的细节——莎乐美、俄耳甫斯、
          斯芬克斯在他笔下成为永恒之谜的化身。莫罗担任巴黎美术学院的教授，
          在他的画室中培养了一批改变了20世纪艺术面貌的学生，其中最重要的是<b>亨利·马蒂斯</b>
          和<b>乔治·鲁奥</b>。
        </p>
        <p className="lesson-paragraph">
          <b>奥迪隆·雷东</b>（Odilon Redon, 1840—1916）则以更加梦幻和奇异的方式
          探索了想象力的疆域。他的黑色炭笔画和石版画世界里，巨大的眼球漂浮在空中，
          人头长在花茎上，蜘蛛露出微笑。晚年他转向了色彩，用炫目的色粉画和油画
          创造了一个花朵、蝴蝶和神秘面孔交织的奇幻世界。
          雷东的作品预言了超现实主义对潜意识和梦境的探索。
        </p>

        <div className="lesson-tip-box">
          <span className="tip-label">🌉 从印象派到现代主义的桥梁</span>
          <p>
            纳比派和象征主义看似边缘，但它们搭建了从19世纪到20世纪的关键桥梁：<br />
            • 纳比派的<b>"绘画即平面"</b>观念 → 野兽派和抽象艺术的形式自觉<br />
            • 博纳尔的色彩实验 → 影响了马蒂斯的色彩解放<br />
            • 象征主义的梦境探索 → 超现实主义（达利、恩斯特、玛格丽特）<br />
            • 莫罗作为教师 → 直接培养了马蒂斯和野兽派一代<br />
            这些"小传统"中的每一条，都是理解20世纪艺术爆发不可或缺的线索。
          </p>
        </div>

        {/* ==================== 8. 印象派的深远影响 ==================== */}
        <h2 className="lesson-section-title">八、印象派的深远影响 (The Lasting Legacy)</h2>

        <h3 className="lesson-subsection-title">8.1 从"画什么"到"怎么画"</h3>
        <p className="lesson-paragraph">
          印象派最深远的遗产不在于任何具体的技法或风格，而在于一次<b>根本性的观念转变</b>：
          从此以后，艺术的核心问题不再是"画什么"（题材的高贵等级），
          而变成了<b>"怎么画"</b>（视觉的独特方式）、甚至<b>"为什么画"</b>（艺术的自我意识）。
        </p>
        <p className="lesson-paragraph">
          在印象派之前，一幅画的价值主要取决于它的题材——画历史的比画风景的高尚，
          画风景的比画花瓶的高尚。印象派打破了这一等级制度：<b>一片睡莲池可以与最伟大的历史画比肩</b>。
          因为价值不在于你画了什么，而在于你<b>如何看</b>。
        </p>
        <p className="lesson-paragraph">
          这一观念的转变为20世纪的每一次艺术革命打开了大门：
        </p>
        <ul className="lesson-list">
          <li><b>野兽派</b>（Fauvism, 1905）：从印象派的碎色继续推进，将色彩从描述功能中完全解放</li>
          <li><b>立体主义</b>（Cubism, 1907）：从塞尚的几何简化和多视点出发，彻底重组了空间</li>
          <li><b>表现主义</b>（Expressionism, 1905—）：从梵高的情感笔触出发，将变形和夸张推向极致</li>
          <li><b>抽象艺术</b>（Abstract Art, 1910—）：当"怎么画"比"画什么"更重要时，"不画任何东西"就成了逻辑的终点</li>
          <li><b>抽象表现主义</b>（Abstract Expressionism, 1940s—）：莫奈晚年的睡莲直接启发了波洛克和罗斯科</li>
        </ul>

        <h3 className="lesson-subsection-title">8.2 视觉民主化：每个人的观看都有价值</h3>
        <p className="lesson-paragraph">
          印象派的另一个深远影响是<b>视觉经验的民主化</b>。在学院时代，
          只有经过学院训练的"正确"观看方式才被认为是有效的——理性的、解剖学的、几何学的。
          印象派宣告了<b>个人感知的合法性</b>：每个人在特定时刻对光线和色彩的感受都是独特的、真实的、
          值得记录的。莫奈画的不是"鲁昂大教堂"，而是<b>"我在这个早上看到的鲁昂大教堂"</b>——
          这个"我"和"这个早上"是不可替代的。
        </p>
        <p className="lesson-paragraph">
          这种对个体视觉经验的尊重，是现代艺术的基石。
          它最终导向了一个结论：<b>如果每个人的观看都是独特的，那么每种观看方式都可以催生一种艺术风格。</b>
          这就是为什么20世纪的艺术运动如此多元而分裂——不是因为艺术衰落了，
          而是因为印象派打开了一扇门，让每个人都有权利以自己的方式看世界。
        </p>

        <h3 className="lesson-subsection-title">8.3 各流派总览：从巴比松到象征主义</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>流派</th>
                <th>时间</th>
                <th>核心代表</th>
                <th>核心理念</th>
                <th>技法特征</th>
                <th>历史贡献</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>巴比松画派</td>
                <td>1830s—1870s</td>
                <td>柯罗、卢梭、多比尼</td>
                <td>走出画室，面对自然</td>
                <td>柔和的外光色调，诗意氛围</td>
                <td>开启户外写生传统</td>
              </tr>
              <tr>
                <td>印象派</td>
                <td>1860s—1880s</td>
                <td>莫奈、雷诺阿、德加、毕沙罗</td>
                <td>捕捉光线与瞬间</td>
                <td>碎色笔触、互补色阴影、快速写生</td>
                <td>打破学院传统，解放色彩</td>
              </tr>
              <tr>
                <td>新印象主义</td>
                <td>1884—1900s</td>
                <td>修拉、西涅克</td>
                <td>科学化的色彩并置</td>
                <td>点彩技法、光学混色</td>
                <td>色彩理论的系统应用</td>
              </tr>
              <tr>
                <td>后印象主义</td>
                <td>1880s—1900s</td>
                <td>塞尚、梵高、高更</td>
                <td>超越印象派的三条道路</td>
                <td>几何简化 / 表现笔触 / 平涂色面</td>
                <td>催生立体主义、表现主义、象征主义</td>
              </tr>
              <tr>
                <td>纳比派</td>
                <td>1888—1900</td>
                <td>博纳尔、维亚尔、德尼</td>
                <td>绘画即装饰性的平面</td>
                <td>平涂色彩、图案化、亲密场景</td>
                <td>形式主义理论的先驱</td>
              </tr>
              <tr>
                <td>象征主义</td>
                <td>1880s—1910s</td>
                <td>莫罗、雷东</td>
                <td>表现不可见的精神世界</td>
                <td>梦幻意象、神话题材、神秘色彩</td>
                <td>预言超现实主义</td>
              </tr>
            </tbody>
          </table>
        </div>

        <blockquote className="lesson-quote">
          <p>
            印象派是伟大的传统绘画的终结，也是一切我们所称之为"现代"的艺术的开端。
            它是一扇枢纽门——向过去关闭，向未来敞开。
          </p>
          <div className="lesson-quote-source">—— 约翰·雷华德 (John Rewald)，《印象主义史》</div>
        </blockquote>

        <div className="lesson-warning-box">
          <b>⚠️ 常见误解</b><br /><br />
          <b>误解一："印象派画家画得'不好'"</b>——
          事实上，莫奈、德加、雷诺阿都接受过严格的学院训练，有着扎实的素描和构图能力。
          他们选择"松散"的笔触不是因为无法画得精确，而是一种<b>有意识的美学选择</b>。<br /><br />
          <b>误解二："印象派只是画光线"</b>——
          德加几乎不画户外，但他是最核心的印象派画家之一。
          印象派的共同点不仅是对光线的兴趣，更是对<b>现代生活、瞬间感受和视觉真实</b>的共同追求。<br /><br />
          <b>误解三："后印象派是印象派的延续"</b>——
          后印象派恰恰是对印象派的<b>反思和批判</b>。塞尚嫌印象派太散漫，梵高嫌它太冷静，
          高更嫌它太表面。他们从印象派出发，但走向了完全不同的方向。<br /><br />
          <b>误解四："梵高是疯子"</b>——
          梵高确实患有精神疾病（可能是双相情感障碍或癫痫），
          但他的艺术创作是<b>极为清醒和自觉</b>的。他的书信展示了一个阅读广泛、思考深刻、
          对色彩理论有系统研究的知识分子形象。将天才简单等同于疯狂，是对他的不尊重。
        </div>

        <div className="lesson-info-box">
          <b>📖 本章要点回顾</b><br /><br />
          <b>1.</b> 巴比松画派和颜料管的发明为印象派的诞生准备了物质和观念基础。<br />
          <b>2.</b> 1874年的第一次独立展览标志着印象派的正式诞生，其核心是对光线、色彩和瞬间的追求。<br />
          <b>3.</b> 碎色技法和互补色阴影是印象派最重要的技术创新。<br />
          <b>4.</b> 莫奈、雷诺阿、德加、毕沙罗、莫里索、西斯莱各有独特的艺术关注和风格特征。<br />
          <b>5.</b> 新印象主义（修拉）试图将印象派的色彩直觉建立在科学基础之上。<br />
          <b>6.</b> 后印象派三杰——塞尚（结构）、梵高（情感）、高更（象征）——各自开辟了通往现代艺术的道路。<br />
          <b>7.</b> 纳比派和象征主义搭建了从19世纪到20世纪的桥梁。<br />
          <b>8.</b> 印象派最根本的遗产是将艺术的核心问题从"画什么"转变为"怎么画"和"怎么看"，
          为一切现代艺术运动打开了大门。
        </div>

      </div>
    </div>
  );
};

export default ImpressionismLesson;
