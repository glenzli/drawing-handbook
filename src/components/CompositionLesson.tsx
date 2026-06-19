import React from 'react';
import { CompositionOverlay } from './CompositionOverlay';
import { ArtworkImage } from './ArtworkImage';

export const CompositionLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">构图法则</h1>
        <div className="lesson-title-en">Rules of Composition — Orchestrating the Visual Stage</div>

        <p className="lesson-paragraph">
          如果把绘画比作一场交响乐，那么色彩是音色，明暗是力度，线条是旋律，而<b>构图</b>就是指挥——
          它决定了所有视觉元素何时出场、在哪里站位、以什么姿态与观者对话。
          一幅画的主题可以平庸，技法可以朴素，但如果构图精妙，它依然能牢牢抓住观者的目光。
          反之，再精湛的笔法、再华丽的色彩，若放置在混乱的构图中，也会沦为一盘散沙。
          本章将系统讲解从古典到现代的核心构图法则，帮助你建立"导演画面"的能力。
        </p>

        <blockquote className="lesson-quote">
          <p>构图是绘画中最重要的要素。一个不懂得构图的画家，就像一个不懂得将词语组合成句子的诗人。</p>
          <div className="lesson-quote-source">—— 埃德加·德加 (Edgar Degas)</div>
        </blockquote>

        {/* ==================== 1. 构图的定义与重要性 ==================== */}
        <h2 className="lesson-section-title">一、构图的定义与重要性 (Definition & Importance of Composition)</h2>

        <h3 className="lesson-subsection-title">1.1 什么是构图</h3>
        <p className="lesson-paragraph">
          <span className="term">构图<span className="term-en">Composition</span></span>，
          源自拉丁语 <em>componere</em>，意为"将各部分组合在一起"。在视觉艺术中，构图指的是
          <b>艺术家在画面的有限空间内，对形状、线条、色彩、明暗、纹理等视觉元素进行有意识的组织和安排</b>。
          它不是一个单独的技法，而是一种贯穿创作始终的<b>结构性思维</b>。
        </p>
        <p className="lesson-paragraph">
          构图的本质是<b>选择与取舍</b>。面对无限丰富的现实世界，画家必须决定：
          画什么、不画什么；什么放在中心、什么退到边缘；哪里密集、哪里留白；
          观者的视线从哪里进入、沿什么路径流动、最终停留在哪里。
          每一个决定都在塑造观者的视觉体验。
        </p>

        <div className="lesson-info-box">
          <p><b>构图 vs 主题 vs 技法</b></p>
          <p>
            初学者常把"画什么"（主题）和"怎么画"（技法）看得最重要，却忽略了"如何安排"（构图）。
            事实上，同一个苹果，放在画面正中央是一种感觉，放在右下角靠近边缘又是完全不同的意境。
            <b>构图是主题与技法之间的桥梁</b>——它决定了主题如何被呈现、技法如何被感知。
          </p>
        </div>

        <h3 className="lesson-subsection-title">1.2 构图为什么比技法更重要</h3>
        <p className="lesson-paragraph">
          摄影大师<b>亨利·卡蒂埃-布列松</b>（Henri Cartier-Bresson）曾说："构图是最先消失的东西。"
          他的意思是，在观看一张照片时，观者首先被构图引导的视觉路径所吸引——
          这个过程是无意识的、瞬间完成的。只有当构图成功地将视线引导到画面的核心，
          观者才会开始注意细节、色彩和技法。如果构图失败了，观者的目光会在画面中游移不定，
          找不到重点，进而失去兴趣。
        </p>
        <p className="lesson-paragraph">
          日本浮世绘大师<b>葛饰北斋</b>晚年作品技法日益精简，但构图的力量却愈发强大——
          《神奈川冲浪里》仅用几根弧线和一个锥形的富士山就创造了永恒的视觉张力。
          这说明<b>伟大的构图可以超越技法的限制</b>。
        </p>

        <h3 className="lesson-subsection-title">1.3 主题与构图的区别</h3>
        <p className="lesson-paragraph">
          "我要画一棵树"——这是<b>主题</b>（Subject）。
          "我要让树干偏左三分之一处，树冠延伸到画面右上方，地平线压低在下方五分之一位置，
          天空占据大面积留白"——这是<b>构图</b>（Composition）。
          同一个主题可以产生无数种构图方案，每种方案传达不同的情绪和叙事。
          优秀的画家在落笔之前，会花大量时间做
          <span className="term">缩略草图<span className="term-en">Thumbnail Sketch</span></span>，
          快速探索不同的构图可能性。
        </p>

        <div className="lesson-tip-box">
          <span className="tip-label">实践建议</span>
          <p>
            在正式作画前，用铅笔画 6-8 个火柴盒大小的缩略草图（Thumbnail Sketches），
            每个只用 1-2 分钟。不要在意细节，只关注大形状的分布、明暗的分块、视觉焦点的位置。
            比较这些方案，选出最有力量的一个再深入发展。<b>这个习惯能显著提升你的构图能力。</b>
          </p>
        </div>

        {/* ==================== 2. 三分法 ==================== */}
        <h2 className="lesson-section-title">二、三分法 (Rule of Thirds)</h2>

        <h3 className="lesson-subsection-title">2.1 三分法网格与趣味点</h3>
        <p className="lesson-paragraph">
          <span className="term">三分法<span className="term-en">Rule of Thirds</span></span>是最广为人知、
          也是最实用的构图法则之一。它的规则极为简洁：用两条等距的水平线和两条等距的垂直线
          将画面分为 <b>3×3 = 9 个等面积的格子</b>。四条线产生了<b>四个交叉点</b>，
          这些交叉点被称为<span className="term">趣味点<span className="term-en">Power Points</span></span>或
          <span className="term">视觉焦点<span className="term-en">Points of Interest</span></span>。
        </p>
        <p className="lesson-paragraph">
          三分法的核心原则是：<b>将画面中最重要的元素放置在四个趣味点之一上，或沿着四条分割线排列</b>。
          例如，风景画中将地平线放在上方三分之一处（强调地面）或下方三分之一处（强调天空），
          而非正中央。肖像画中将人物的眼睛对齐上方三分之一横线。
        </p>

        <div className="lesson-info-box">
          <p><b>三分法的历史渊源</b></p>
          <p>
            三分法的概念最早由英国画家<b>约翰·托马斯·史密斯</b>（John Thomas Smith）在 1797 年出版的
            《乡村风景画备忘录》（<em>Remarks on Rural Scenery</em>）中正式提出。
            但实际上，文艺复兴时期的画家们早已在实践中使用类似的构图原则——
            只是没有将其明确地公式化为"三分法"。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.2 偏离中心为何产生视觉趣味</h3>
        <p className="lesson-paragraph">
          为什么不把主体放在正中央？因为<b>正中央放置创造的是静态的、对称的、"完成了"的感觉</b>——
          它缺乏张力。观者看到中心的主体后，没有动力再去探索画面的其余部分。
          而偏离中心的放置会制造一种微妙的<b>不平衡感</b>，激发观者的视觉好奇心，
          促使目光在画面中游走以寻找"平衡"，这个过程就是所谓的
          <span className="term">视觉动线<span className="term-en">Visual Flow</span></span>。
        </p>
        <p className="lesson-paragraph">
          心理学研究表明，人类的视觉系统天生倾向于寻找<b>秩序中的变化</b>——
          完全对称太无聊，完全混乱又太焦虑。三分法恰好提供了一个"有秩序的偏移"，
          兼具和谐感与动态感。这也是为什么几乎所有相机和手机的取景器都内置了三分法网格线。
        </p>

        <h3 className="lesson-subsection-title">2.3 何时打破三分法</h3>
        <p className="lesson-paragraph">
          三分法是一个极好的<b>起点</b>，但绝非不可打破的铁律。以下情况下，刻意违反三分法反而更有效：
        </p>
        <ul className="lesson-list">
          <li><b>追求仪式感或庄严感</b>：正中央放置主体可以传达权威、宁静或神圣感。韦斯·安德森的电影构图几乎全部使用严格居中对称，创造出独特的"仪式感美学"。</li>
          <li><b>极端对称的主题</b>：建筑正面、倒影、蝴蝶翅膀等本身就是对称的主题，居中构图是最自然的选择。</li>
          <li><b>制造紧张感</b>：将主体推到画面边缘、留出大面积空白，可以制造压迫感或孤独感。</li>
          <li><b>填满画面</b>：特写构图（如乔治亚·奥基弗的花卉画）完全不考虑三分法，通过让主体溢出画框来创造沉浸感。</li>
        </ul>

        <div className="lesson-tip-box">
          <span className="tip-label">关键理念</span>
          <p>
            <b>先学会规则，再学会打破规则。</b>有意识的"破格"与无意识的"乱放"截然不同。
            大师打破三分法时，他们清楚地知道自己在做什么、为什么这么做。
            建议在前 100 幅练习中严格遵守三分法，之后再开始有目的的实验。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.4 三分法在经典画作中的体现</h3>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F0%2F04%2FJohannes_Vermeer_-_The_Milkmaid_-_Google_Art_Project.jpg%2F800px-Johannes_Vermeer_-_The_Milkmaid_-_Google_Art_Project.jpg"
            alt="维米尔《倒牛奶的女仆》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">倒牛奶的女仆 (The Milkmaid)</div>
            <div className="artwork-meta">约翰内斯·维米尔 · 约1658年 · 布面油画 · 阿姆斯特丹国立博物馆</div>
            <div className="artwork-description">
              女仆的头部和倒奶的双手精确地落在左侧三分线与上方三分线的交叉点附近。
              右侧三分之二的空间用墙面和桌面的静物填充，创造出从左到右的视觉流动。
              窗户的光线从左上方进入，沿三分法网格对角线引导视线至倒奶的动作中心。
            </div>
          </div>
        </div>

        {/* ==================== 3. 黄金比例与黄金螺旋 ==================== */}
        <h2 className="lesson-section-title">三、黄金比例与黄金螺旋 (Golden Ratio & Golden Spiral)</h2>

        <h3 className="lesson-subsection-title">3.1 数学基础：φ = 1.618...</h3>
        <p className="lesson-paragraph">
          <span className="term">黄金比例<span className="term-en">Golden Ratio</span></span>，
          记作希腊字母 <b>φ（phi）</b>，其值约为 <b>1.6180339887...</b>，
          是一个无理数。它的定义优雅而简洁：将一条线段分为两部分 a 和 b（a &gt; b），
          使得 <b>a/b = (a+b)/a = φ</b>。换言之，较长部分与较短部分的比值，
          等于整体与较长部分的比值。这种"部分之于部分，如同整体之于部分"的自相似性，
          赋予了黄金比例一种数学上的"完美"感。
        </p>

        <h3 className="lesson-subsection-title">3.2 斐波那契数列与自然界</h3>
        <p className="lesson-paragraph">
          <span className="term">斐波那契数列<span className="term-en">Fibonacci Sequence</span></span>——
          1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89...——每个数是前两个数之和。
          令人惊奇的是，相邻两数之比随着数列延伸，会越来越接近黄金比例 φ：
          8/5 = 1.6，13/8 = 1.625，21/13 = 1.615...极限正是 1.618...。
        </p>
        <p className="lesson-paragraph">
          斐波那契数列和黄金比例在自然界中广泛出现：向日葵花盘的种子排列、鹦鹉螺的壳层曲线、
          松果和菠萝表面的螺旋数、银河系的旋臂形态，甚至人体比例（肚脐到脚底与身高之比接近 1:1.618）。
          这种无处不在的"自然之美"让艺术家和设计师对黄金比例产生了近乎崇拜的热情。
        </p>

        <h3 className="lesson-subsection-title">3.3 黄金矩形与黄金螺旋</h3>
        <p className="lesson-paragraph">
          <span className="term">黄金矩形<span className="term-en">Golden Rectangle</span></span>是
          长宽比为 φ:1（约 1.618:1）的矩形。从黄金矩形中切去一个正方形，
          剩下的小矩形仍然是黄金矩形——这个过程可以无限进行。
          如果在每个正方形中画一个四分之一圆弧，将它们连接起来，
          就得到了著名的<span className="term">黄金螺旋<span className="term-en">Golden Spiral</span></span>——
          一种等角螺旋（Logarithmic Spiral），每转四分之一圈，半径就增大 φ 倍。
        </p>
        <p className="lesson-paragraph">
          在构图中，黄金螺旋被用作<b>引导视线的路径</b>：将画面的主要元素沿螺旋线排列，
          螺旋的"眼"（最小的方块中心）放在视觉焦点上。比三分法更为精细，
          黄金螺旋不仅指定了焦点位置，还暗示了视线流动的<b>方向和节奏</b>。
        </p>

        <h3 className="lesson-subsection-title">3.4 神话还是事实？大师真的用了黄金比例吗？</h3>
        <p className="lesson-paragraph">
          关于黄金比例在艺术中的应用，存在大量的<b>争议和过度解读</b>。
          许多流行文章声称帕特农神庙的立面、达芬奇的《蒙娜丽莎》、波提切利的《维纳斯的诞生》
          都严格遵循了黄金比例，但当代数学家和艺术史学家对此提出了质疑：
        </p>
        <ul className="lesson-list">
          <li><b>测量偏差</b>：在复杂的画面中，通过微调测量起点和终点，几乎可以在任何地方"找到"黄金比例。这是一种<b>确认偏误</b>（Confirmation Bias）。</li>
          <li><b>缺乏文献证据</b>：在文艺复兴画家的手稿和笔记中，几乎没有明确提及使用 φ 值来安排构图的记录。达芬奇确实为卢卡·帕乔利的《神圣比例》画过插图，但这不意味着他将其系统性地应用于绑画。</li>
          <li><b>三分法的近似</b>：三分法的分割比 1:2（= 0.5）和黄金比例的分割比 1:1.618（≈ 0.618）相差仅约 12%。在实际画面中，这个差异极其微小，肉眼几乎无法分辨。</li>
          <li><b>审美偏好研究不一致</b>：有些心理学实验显示人们确实偏好黄金矩形，但也有大量实验无法复制这一结果。</li>
        </ul>

        <div className="lesson-warning-box">
          <p><b>警惕"黄金比例万能论"</b></p>
          <p>
            黄金比例是一个优美的数学概念，也是有用的构图参考工具——但它不是魔法。
            不要陷入"所有好作品都遵循黄金比例"的迷思，也不要刻板地在每幅画中强行套用螺旋线。
            <b>理解其原理，灵活运用，用眼睛和直觉去判断</b>——这才是成熟画家的态度。
          </p>
        </div>

        <h3 className="lesson-subsection-title">3.5 互动：构图叠加分析工具</h3>
        <p className="lesson-paragraph">
          使用下面的互动工具，在达芬奇的《蒙娜丽莎》上叠加不同的构图辅助线。
          切换"三分法"、"黄金分割"、"黄金螺旋"等模式，观察画面元素与构图线的对应关系。
          注意蒙娜丽莎的眼睛、双手和画面的金字塔结构如何与这些几何图式互动。
        </p>

        <CompositionOverlay imageSrc="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fe%2Fec%2FMona_Lisa%252C_by_Leonardo_da_Vinci%252C_from_C2RMF_retouched.jpg%2F800px-Mona_Lisa%252C_by_Leonardo_da_Vinci%252C_from_C2RMF_retouched.jpg" />

        {/* ==================== 4. 对称与不对称平衡 ==================== */}
        <h2 className="lesson-section-title">四、对称与不对称平衡 (Symmetry & Asymmetric Balance)</h2>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/composition_balance.png"
            alt="构图的对称与不对称平衡"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">平衡的两种形式：对称平衡（左侧）庄重稳定，而不对称平衡（右侧）利用视觉重量的等效原理，显得更加灵动自然。</div>
        </div>

        <h3 className="lesson-subsection-title">4.1 形式对称 (Formal Symmetry)</h3>
        <p className="lesson-paragraph">
          <span className="term">形式对称<span className="term-en">Formal / Bilateral Symmetry</span></span>
          是最古老、最直观的构图方式：画面沿中轴线左右（或上下）基本镜像。
          它传达的情绪是<b>稳定、庄严、神圣、权威</b>。
          从古埃及神庙浮雕到拜占庭圣像画，从伊斯兰清真寺的几何装饰到文艺复兴的祭坛画，
          对称构图在人类文明的"神圣叙事"中占据了绝对主导地位。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fd%2Fd2%2FRaffaello_Sanzio_-_The_School_of_Athens_-_Google_Art_Project_edit.jpg%2F1280px-Raffaello_Sanzio_-_The_School_of_Athens_-_Google_Art_Project_edit.jpg"
            alt="拉斐尔《雅典学院》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">雅典学院 (The School of Athens)</div>
            <div className="artwork-meta">拉斐尔 · 1509-1511年 · 湿壁画 · 梵蒂冈宗座宫</div>
            <div className="artwork-description">
              拉斐尔用严格的中心对称架构了这幅巨作：柏拉图与亚里士多德站在正中央的消失点上，
              拱形建筑沿透视线向纵深延伸，左右两侧的哲学家群像大致对称分布。
              对称的建筑框架赋予画面一种宏大的秩序感，暗示哲学与知识的永恒庄严。
              但注意人物的姿态和表情并非完全对称——这种"对称框架中的微妙变化"
              避免了画面沦为僵硬的图案。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">4.2 非对称平衡 (Informal / Asymmetric Balance)</h3>
        <p className="lesson-paragraph">
          <span className="term">非对称平衡<span className="term-en">Asymmetric Balance</span></span>
          不依赖镜像，而是通过调整视觉元素的"重量"来达到<b>动态的均衡</b>。
          想象一个跷跷板：一侧坐着一个大人，另一侧可以让两个小孩来平衡。
          在构图中，一个大面积的暗色块可以被另一侧的一小片高饱和色彩所平衡；
          一个巨大的沉静区域可以被一个微小但引人注目的细节所制衡。
        </p>
        <p className="lesson-paragraph">
          日本美学中的<span className="term">侘寂<span className="term-en">Wabi-Sabi</span></span>
          精神深刻影响了不对称构图的发展。日本传统绘画和园林设计中，
          刻意避免完美对称，追求<b>不完整中的完整、不平衡中的平衡</b>。
          一枝斜伸的梅花、一块偏置的石头、大面积的留白中一个小小的印章——
          这种"偏"的美学在中国宋代山水画中也有深远的传统（后文将详述"马一角夏半边"）。
        </p>

        <h3 className="lesson-subsection-title">4.3 影响视觉重量的因素</h3>
        <p className="lesson-paragraph">
          要实现非对称平衡，必须理解什么因素让一个视觉元素显得"重"或"轻"：
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>因素</th>
                <th>视觉上更"重"</th>
                <th>视觉上更"轻"</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>尺寸</b></td>
                <td>大物体</td>
                <td>小物体</td>
              </tr>
              <tr>
                <td><b>色彩</b></td>
                <td>暖色、高饱和度</td>
                <td>冷色、低饱和度</td>
              </tr>
              <tr>
                <td><b>明度</b></td>
                <td>深色</td>
                <td>浅色</td>
              </tr>
              <tr>
                <td><b>对比度</b></td>
                <td>高对比区域</td>
                <td>低对比区域</td>
              </tr>
              <tr>
                <td><b>位置</b></td>
                <td>画面边缘/底部</td>
                <td>画面中心/顶部</td>
              </tr>
              <tr>
                <td><b>孤立性</b></td>
                <td>被大面积空白包围的孤立物</td>
                <td>密集群组中的个体</td>
              </tr>
              <tr>
                <td><b>复杂度</b></td>
                <td>纹理丰富、细节复杂</td>
                <td>简洁、平滑</td>
              </tr>
              <tr>
                <td><b>内容</b></td>
                <td>人脸、文字、视线方向</td>
                <td>抽象形状、空白区域</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">4.4 放射对称与曼陀罗构图</h3>
        <p className="lesson-paragraph">
          <span className="term">放射对称<span className="term-en">Radial Symmetry</span></span>
          从一个中心点向外辐射，所有方向都大致等价。哥特式教堂的玫瑰窗、
          伊斯兰艺术的阿拉伯式花纹（Arabesque）、藏传佛教的
          <span className="term">曼陀罗<span className="term-en">Mandala</span></span>
          都是放射对称的杰出代表。
          这种构图形式引导视线从外围向中心聚焦，创造一种<b>冥想般的向心力</b>，
          常用于表达宇宙秩序、精神修行等主题。
        </p>

        <div className="lesson-tip-box">
          <span className="tip-label">对称的选择策略</span>
          <p>
            <b>需要传达稳定、权威、神圣感</b>时，选择形式对称。
            <b>需要传达生命力、日常感、叙事性</b>时，选择非对称平衡。
            <b>需要传达宇宙感、灵性、催眠效果</b>时，选择放射对称。
            没有"最好"的方式，只有"最合适"的方式。
          </p>
        </div>

        {/* ==================== 5. 引导线与视觉动线 ==================== */}
        <h2 className="lesson-section-title">五、引导线与视觉动线 (Leading Lines & Visual Flow)</h2>

        <h3 className="lesson-subsection-title">5.1 眼睛如何在画面中移动</h3>
        <p className="lesson-paragraph">
          当我们观看一幅画时，<b>眼睛并不是均匀扫描整个画面的</b>，而是沿着一条（或几条）
          路径快速跳跃——从一个吸引注意力的"锚点"跳到下一个。
          这种路径被称为<span className="term">视觉动线<span className="term-en">Visual Flow / Eye Path</span></span>。
          优秀的构图会<b>主动设计</b>这条路径，引导观者按照画家希望的顺序和节奏探索画面。
        </p>
        <p className="lesson-paragraph">
          <span className="term">引导线<span className="term-en">Leading Lines</span></span>
          是构建视觉动线的最强工具：道路、河流、栏杆、树枝、阴影边缘、手臂的指向——
          任何具有方向性的线性元素都可以成为引导线。它们像箭头一样把观者的目光"推"向特定方向。
        </p>

        <h3 className="lesson-subsection-title">5.2 引导线的类型</h3>

        <h4 className="lesson-h4">对角线 (Diagonal Lines)</h4>
        <p className="lesson-paragraph">
          对角线是最具动感的引导线类型。从左下到右上的对角线（在西方文化中符合阅读方向）
          传达<b>上升、进步、活力</b>；从左上到右下则暗示<b>下降、衰落、重力</b>。
          卡拉瓦乔极度擅长用对角线构图制造戏剧张力——
          光线、手臂、剑的方向往往沿强烈的对角线排列。
        </p>

        <h4 className="lesson-h4">S 形曲线 (S-Curve)</h4>
        <p className="lesson-paragraph">
          S 形曲线是最优雅的引导线。蜿蜒的河流、曲折的山路、人体的
          <span className="term">对立平衡姿态<span className="term-en">Contrapposto</span></span>
          都呈现 S 形。它引导视线缓慢地、有节奏地穿过画面，
          创造<b>流动感、优雅感和深度感</b>。
          威廉·荷加斯（William Hogarth）将 S 曲线称为"美的线条"（Line of Beauty）。
        </p>

        <h4 className="lesson-h4">C 形曲线 (C-Curve)</h4>
        <p className="lesson-paragraph">
          C 形曲线像一个弧形的怀抱，将观者的视线引入画面又弹回来，
          形成一种<b>环绕、包容</b>的感觉。
          很多肖像画中的手臂姿态和身体曲线构成了 C 形，
          创造出亲密感和自我封闭的构图。
        </p>

        <h4 className="lesson-h4">Z 字形 / 之字形 (Zigzag)</h4>
        <p className="lesson-paragraph">
          Z 字形引导线让视线急剧转折，制造<b>紧张、动荡、能量</b>的视觉效果。
          山脉的锯齿轮廓、闪电的形态、战争场面中交叉的武器——
          都利用了 Z 字形的视觉冲击力。
        </p>

        <h3 className="lesson-subsection-title">5.3 入口与出口</h3>
        <p className="lesson-paragraph">
          在西方绘画传统中（受从左到右阅读习惯的影响），视线通常从<b>画面左下角</b>进入，
          沿引导线移动，最终到达视觉焦点。理想情况下，构图应避免视线从画面边缘"泄出"——
          可以用树干、建筑边缘或暗色块在画面边缘形成"视觉挡板"，
          将目光留在画面之内。不过，现代和当代艺术常常故意让构图元素延伸到画框之外，
          暗示画面之外的更大世界。
        </p>

        <h3 className="lesson-subsection-title">5.4 案例：《神奈川冲浪里》的视觉动线</h3>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fa%2Fa5%2FTsunami_by_hokusai_19th_century.jpg%2F1280px-Tsunami_by_hokusai_19th_century.jpg"
            alt="葛饰北斋《神奈川冲浪里》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">神奈川冲浪里 (The Great Wave off Kanagawa)</div>
            <div className="artwork-meta">葛饰北斋 · 约1831年 · 木版画 · 大都会艺术博物馆等多处收藏</div>
            <div className="artwork-description">
              这幅作品是引导线和视觉动线的大师课。巨浪的曲线形成一个巨大的 C 形弧线，
              从左下角升起，越过画面顶部，弯向右侧的富士山。浪花的"爪指"
              指向画面中心，与小船上船夫的身体方向形成呼应。富士山虽然只占画面极小的面积，
              却因其三角形的稳定形态和被波浪框住的位置而成为不可忽视的焦点。
              整个构图制造了一种"动与静"的极致对比：狂暴的海浪 vs 沉静的富士山。
            </div>
          </div>
        </div>

        {/* ==================== 6. 经典构图形式 ==================== */}
        <h2 className="lesson-section-title">六、经典构图形式 (Classic Composition Patterns)</h2>

        <p className="lesson-paragraph">
          经过数百年的艺术实践，前辈画家们总结出了一系列经典的构图"模式"。
          它们不是僵化的模板，而是经过检验的<b>起点和参考框架</b>。
          了解这些模式可以帮你在面对空白画布时迅速找到方向。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/composition_rules.png"
            alt="六种经典构图模式"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">六种经典构图模式：三分法、黄金螺旋、三角形、对角线、S形曲线、对称构图</div>
        </div>

        <h3 className="lesson-subsection-title">6.1 三角形构图 (Triangular Composition)</h3>
        <p className="lesson-paragraph">
          <span className="term">三角形构图<span className="term-en">Triangular / Pyramidal Composition</span></span>
          是文艺复兴时期最受欢迎的构图形式。
          将主体安排在一个（实际的或隐含的）三角形内，底边宽阔稳定，顶点向上收拢。
          这种构图传达<b>稳定、庄严、层次分明</b>的感觉。
          达芬奇的《岩间圣母》和拉斐尔的《草地上的圣母》都是三角形构图的典范。
        </p>

        <h3 className="lesson-subsection-title">6.2 对角线构图 (Diagonal Composition)</h3>
        <p className="lesson-paragraph">
          将主要元素沿画面的对角线排列，创造强烈的<b>动感、纵深和戏剧性</b>。
          巴洛克时期的画家（鲁本斯、卡拉瓦乔、伦勃朗）大量使用对角线构图
          来表现激烈的宗教场景和人物冲突。
        </p>

        <h3 className="lesson-subsection-title">6.3 S 形构图 (S-Curve Composition)</h3>
        <p className="lesson-paragraph">
          主要元素沿 S 形曲线分布，常见于风景画中的河流、道路和人体姿态。
          S 形构图能引导视线深入画面，创造优雅的<b>节奏感和纵深感</b>。
          中国山水画中的"之"字形山路就是 S 形构图的变体。
        </p>

        <h3 className="lesson-subsection-title">6.4 C 形构图 (C-Curve Composition)</h3>
        <p className="lesson-paragraph">
          元素沿 C 形弧线排列，形成一个半开放的"怀抱"或"框架"，
          常用于<b>环绕主体、创造亲密感或引导视线从一端流向另一端</b>。
          很多圣母子画中，圣母的手臂和头部倾斜构成 C 形，将婴儿基督包裹在弧线之内。
        </p>

        <h3 className="lesson-subsection-title">6.5 十字形与放射形构图</h3>
        <p className="lesson-paragraph">
          <b>十字形构图</b>将主要元素沿水平线和垂直线的交叉排列，
          传达<b>秩序、严肃、宗教感</b>——十字架本身就是基督教最核心的视觉符号。
          <b>放射形构图</b>则让元素从一个中心点向四周放射，
          传达<b>爆发、扩散、向心或离心的力量</b>。
          印象派画家在描绘阳光和烟花时常用放射构图。
        </p>

        <h3 className="lesson-subsection-title">6.6 构图形式总览表</h3>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>构图形式</th>
                <th>基本形态</th>
                <th>传达的情绪</th>
                <th>典型应用</th>
                <th>代表画家/作品</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>三角形</b></td>
                <td>底宽顶窄的金字塔</td>
                <td>稳定、庄严、层次</td>
                <td>肖像、宗教画、群像</td>
                <td>达芬奇《岩间圣母》</td>
              </tr>
              <tr>
                <td><b>对角线</b></td>
                <td>从一角到对角</td>
                <td>动感、紧张、戏剧</td>
                <td>战斗场面、运动、冲突</td>
                <td>德拉克洛瓦《自由引导人民》</td>
              </tr>
              <tr>
                <td><b>S 形</b></td>
                <td>蛇行曲线</td>
                <td>优雅、流动、纵深</td>
                <td>风景、河流、人体</td>
                <td>康斯特布尔《干草车》</td>
              </tr>
              <tr>
                <td><b>C 形</b></td>
                <td>半圆弧线</td>
                <td>包容、亲密、柔和</td>
                <td>肖像、母子像、静物</td>
                <td>拉斐尔《西斯廷圣母》</td>
              </tr>
              <tr>
                <td><b>居中对称</b></td>
                <td>左右镜像</td>
                <td>庄严、仪式、秩序</td>
                <td>建筑、宗教画、官方肖像</td>
                <td>拉斐尔《雅典学院》</td>
              </tr>
              <tr>
                <td><b>十字形</b></td>
                <td>水平+垂直交叉</td>
                <td>严肃、宗教感、平衡</td>
                <td>宗教画、纪念碑式构图</td>
                <td>格吕内瓦尔德《伊森海姆祭坛画》</td>
              </tr>
              <tr>
                <td><b>放射形</b></td>
                <td>由中心向外扩散</td>
                <td>能量、爆发、集中</td>
                <td>光效、爆炸、旋转场景</td>
                <td>特纳《风暴中的蒸汽船》</td>
              </tr>
              <tr>
                <td><b>框中框</b></td>
                <td>用前景元素形成框架</td>
                <td>聚焦、纵深、窥视</td>
                <td>风景、建筑、舞台场景</td>
                <td>弗里德里希《窗前的女人》</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-tip-box">
          <span className="tip-label">实用建议</span>
          <p>
            不要机械地"套模板"。在实际创作中，多种构图形式往往<b>叠加使用</b>：
            一幅画可以同时有三角形构图的稳定主结构和 S 形曲线的视觉动线。
            将构图形式视为"词汇"而非"公式"——词汇量越大，表达就越丰富灵活。
          </p>
        </div>

        {/* ==================== 7. 画面裁切与留白 ==================== */}
        <h2 className="lesson-section-title">七、画面裁切与留白 (Cropping & Negative Space)</h2>

        <h3 className="lesson-subsection-title">7.1 裁切的戏剧力量</h3>
        <p className="lesson-paragraph">
          <span className="term">裁切<span className="term-en">Cropping</span></span>
          决定了画面的边界在哪里——也就是说，它决定了什么被包含在画面内、什么被排除在外。
          紧凑的裁切（Close Crop）可以创造<b>亲密感、戏剧性和紧迫感</b>——
          肖像摄影中从眉毛到下巴的极端裁切会让观者感到与模特面对面。
          宽松的裁切（Wide Shot）则可以创造<b>环境感、孤独感或壮阔感</b>。
        </p>

        <h3 className="lesson-subsection-title">7.2 留白的力量</h3>
        <p className="lesson-paragraph">
          <span className="term">留白<span className="term-en">Negative Space</span></span>
          ——画面中"没有东西"的区域——往往比"有东西"的区域更有表现力。
          在中国传统绘画哲学中，留白是一个核心概念：
          <b>"计白当黑"</b>——空白处要像有墨的地方一样经过精心设计。
          南宋画家马远和夏圭将这一理念推到了极致：
          山水景象只占画面的一角或一边，其余全是空白——
          这些空白不是"没画完"，而是<b>弥漫的雾气、无尽的水面、深远的意境</b>。
        </p>

        <blockquote className="lesson-quote">
          <p>画留三分空，生气随之活。</p>
          <div className="lesson-quote-source">—— 中国画论</div>
        </blockquote>

        <p className="lesson-paragraph">
          留白在现代设计中同样至关重要。苹果公司的产品设计和广告以大量留白著称——
          一个产品图像周围环绕着大面积的空白，不仅让产品更突出，
          还传达了一种<b>极简、高级、从容</b>的品牌气质。
          在绘画中，留白可以起到以下作用：
        </p>
        <ul className="lesson-list">
          <li><b>呼吸空间</b>：避免画面拥挤，给观者的眼睛"休息"的地方</li>
          <li><b>强调主体</b>：大面积留白中的一个小物体会极为突出（孤立性产生视觉重量）</li>
          <li><b>暗示空间</b>：留白可以暗示雾、水面、天空等无形但存在的空间</li>
          <li><b>情绪渲染</b>：留白常与孤独、寂静、冥思的情绪相关联</li>
        </ul>

        <h3 className="lesson-subsection-title">7.3 边缘关系与切线问题</h3>
        <p className="lesson-paragraph">
          画面中物体与边框、以及物体之间的边缘关系，是构图中最容易被忽视的细节之一。
          最常见的问题是<span className="term">切线<span className="term-en">Tangent</span></span>——
          两个形状的轮廓线恰好相切（刚好碰到但不重叠），
          这会造成<b>视觉上的"粘连"</b>，让观者分不清两个物体的空间关系。
        </p>
        <p className="lesson-paragraph">
          解决方案很简单：<b>要么清晰地重叠（overlapping），要么清晰地分离</b>，
          绝不要让两个形状的轮廓线恰好相切。同样，避免让物体的轮廓线刚好与画面边框相切——
          要么让物体离边框远一些，要么大胆地让物体裁切出画面之外。
        </p>

        <h3 className="lesson-subsection-title">7.4 德加：摄影术对构图的革命</h3>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F9%2F9b%2FEdgar_Degas_-_L%2527Absinthe_-_Google_Art_Project.jpg%2F800px-Edgar_Degas_-_L%2527Absinthe_-_Google_Art_Project.jpg"
            alt="德加《苦艾酒》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">苦艾酒 (L'Absinthe)</div>
            <div className="artwork-meta">埃德加·德加 · 1876年 · 布面油画 · 奥赛博物馆</div>
            <div className="artwork-description">
              德加是最早将摄影的"随机裁切"感带入绘画的画家之一。在《苦艾酒》中，
              前景的桌面被大胆裁切，人物偏向画面右侧，左侧留出大面积空桌面。
              这种"不完美"的构图模拟了一个偷窥者在咖啡馆角落随意扫视的瞬间感——
              完全打破了学院派将主体居中、完整呈现的传统。
              画面中人物的目光涣散、姿态松弛，与边缘化的构图共同营造出一种
              深刻的孤独和疏离感。
            </div>
          </div>
        </div>

        <div className="lesson-info-box">
          <p><b>摄影对绘画构图的影响</b></p>
          <p>
            19世纪中叶摄影术的发明深刻改变了画家们对构图的理解。
            快照（Snapshot）捕捉到的偶然性裁切、倾斜角度和不完整的人体——
            这些在传统绘画中被视为"错误"的东西，启发了德加、图卢兹-洛特雷克等印象派画家
            探索全新的构图可能性。他们意识到，<b>"不完美"的构图反而能传达更真实、更生动的生活感</b>。
          </p>
        </div>

        {/* ==================== 8. 构图大师赏析 ==================== */}
        <h2 className="lesson-section-title">八、构图大师赏析 (Masters of Composition)</h2>

        <p className="lesson-paragraph">
          理论需要通过伟大作品来验证和深化。以下我们将分析几位在构图方面有突出贡献的大师，
          观察他们如何将抽象的法则转化为打动人心的画面。
        </p>

        <h3 className="lesson-subsection-title">8.1 维米尔 — 几何的诗意</h3>
        <p className="lesson-paragraph">
          <b>约翰内斯·维米尔</b>（Johannes Vermeer，1632-1675）是荷兰黄金时代最神秘的画家之一。
          他留存于世的作品仅约 35 幅，但每一幅都展现了对构图的极致掌控。
          维米尔的画面表面看是日常生活的安静瞬间——读信的女人、倒牛奶的女仆、
          弹琴的少女——但底层是<b>精密的几何结构</b>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fd%2Fd7%2FMeisje_met_de_parel.jpg%2F800px-Meisje_met_de_parel.jpg"
            alt="维米尔《戴珍珠耳环的少女》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">戴珍珠耳环的少女 (Girl with a Pearl Earring)</div>
            <div className="artwork-meta">约翰内斯·维米尔 · 约1665年 · 布面油画 · 莫瑞泰斯皇家美术馆</div>
            <div className="artwork-description">
              这幅肖像采用了极简的构图：深黑的背景前，少女的面部和头巾占据画面中心偏左的位置。
              画面没有任何背景物体，所有视觉重量集中在面部。
              注意构图的精妙之处：少女的回眸动作创造了从右肩到左眼的对角线，
              而珍珠耳环——画面最小但最亮的元素——
              恰好落在这条对角线与下方三分线的交叉区域，成为无可争议的视觉焦点。
              大面积暗色背景包围小面积亮色面部，形成强烈的"孤立性"视觉重量。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">8.2 葛饰北斋 — 动态的对角线</h3>
        <p className="lesson-paragraph">
          <b>葛饰北斋</b>（Katsushika Hokusai，1760-1849）的构图风格与同时代的欧洲画家截然不同。
          他不追求文艺复兴式的静态平衡，而是运用<b>大胆的对角线、极端的透视和不对称的张力</b>
          来创造充满生命力的画面。他的《富岳三十六景》系列是构图创新的百科全书——
          同一座富士山在 36 幅画中扮演了截然不同的角色：
          有时巨大地占据画面中央，有时渺小地出现在远景一角；
          有时被浪花、木桶、桥洞所"框取"，有时半隐半现于云雾之中。
        </p>
        <p className="lesson-paragraph">
          北斋最重要的构图贡献是展示了<b>尺度对比和框架意识</b>：
          在《神奈川冲浪里》中，近景的巨浪与远景的小富士形成了极端的尺度对比，
          颠覆了观者对"主体"和"背景"的预期。浪花的弧线同时充当了自然的"框架"，
          将远景的富士山嵌入其中。这种大胆的构图在当时的日本和后来的欧洲都产生了深远影响。
        </p>

        <h3 className="lesson-subsection-title">8.3 马远与夏圭 — 极致留白的"边角之景"</h3>
        <p className="lesson-paragraph">
          南宋画家<b>马远</b>（约1160-1225）和<b>夏圭</b>（约1195-1264）
          代表了中国山水画构图的一个极端：他们大胆地放弃了北宋时期
          全景式、满构图的山水传统（如范宽《溪山行旅图》），
          转而将景物集中在画面的一角或半边，其余留白。
          后人因此称马远为<b>"马一角"</b>，夏圭为<b>"夏半边"</b>。
        </p>

        <div className="artwork-grid">
          <div className="artwork-example">
            <ArtworkImage
              src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F6%2F6e%2FMa_Yuan_-_Water_Album_-_The_Yellow_River_Breaches_its_Course.jpg%2F800px-Ma_Yuan_-_Water_Album_-_The_Yellow_River_Breaches_its_Course.jpg"
              alt="马远《水图》之一"
            />
            <div className="artwork-caption">
              <div className="artwork-title">水图·黄河逆流 (Water Album)</div>
              <div className="artwork-meta">马远 · 南宋 · 绢本设色 · 故宫博物院</div>
              <div className="artwork-description">
                马远的《水图》十二段是纯粹以水的不同形态为主题的系列作品——
                没有山、没有树、没有人，只有水和大面积的绢面留白。
                这种极端的减法构图在世界美术史上都极为罕见。
                水纹用精练的线条描绘，占据画面底部或一角，
                其余空间是空白——但这空白是天空、是雾气、是无限的延伸。
              </div>
            </div>
          </div>
          <div className="artwork-example">
            <ArtworkImage
              src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F4e%2FXia_Gui_-_Twelve_Views_of_Landscape_-_Nelson-Atkins.jpg%2F1280px-Xia_Gui_-_Twelve_Views_of_Landscape_-_Nelson-Atkins.jpg"
              alt="夏圭《溪山清远图》局部"
            />
            <div className="artwork-caption">
              <div className="artwork-title">溪山清远图 (Pure and Remote Views of Streams and Mountains)</div>
              <div className="artwork-meta">夏圭 · 南宋 · 纸本水墨 · 台北故宫博物院</div>
              <div className="artwork-description">
                这幅长卷是夏圭"半边"构图的代表作。
                山石树木集中在画面的下半部和一侧，上方和远处大面积留白。
                水墨的浓淡变化从实到虚渐变过渡，景物仿佛从雾中浮现又隐入虚空。
                这种构图传达了南宋文人独特的审美——
                以少胜多、以虚写实、以无声传有声。
              </div>
            </div>
          </div>
        </div>

        <div className="lesson-info-box">
          <p><b>"马一角夏半边"的美学意义</b></p>
          <p>
            马远和夏圭的边角构图不仅是形式创新，更反映了南宋特有的时代心理：
            偏安江南的朝廷、山河破碎的国运、文人内心的忧郁与超脱——
            这些复杂的情感在"以偏概全"的构图中找到了完美的视觉隐喻。
            画面中被留出的空白，既是物理的虚空，也是心灵的留白，
            邀请观者在空处"填入"自己的想象和情感。
            这种理念深刻影响了后世的日本水墨画、禅画，乃至现代极简主义设计。
          </p>
        </div>

        <h3 className="lesson-subsection-title">8.4 卡拉瓦乔 — 戏剧性的对角线</h3>
        <p className="lesson-paragraph">
          <b>米开朗基罗·梅里西·达·卡拉瓦乔</b>（Caravaggio，1571-1610）
          以强烈的明暗对比（<span className="term">明暗法<span className="term-en">Chiaroscuro</span></span>）
          和戏剧化的对角线构图闻名。他的画面常常是一个暗黑的背景前，
          一束强烈的光线从某个角度射入，照亮人物的部分身体，
          形成极端的明暗对比和对角线方向。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F48%2FThe_Calling_of_Saint_Matthew-Caravaggo_%25281599-1600%2529.jpg%2F1280px-The_Calling_of_Saint_Matthew-Caravaggo_%25281599-1600%2529.jpg"
            alt="卡拉瓦乔《圣马太蒙召》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">圣马太蒙召 (The Calling of Saint Matthew)</div>
            <div className="artwork-meta">卡拉瓦乔 · 1599-1600年 · 布面油画 · 罗马圣王路易堂</div>
            <div className="artwork-description">
              这幅画的构图围绕一条从右上角到左下角的戏剧性对角线展开。
              光线从画面右上方射入（暗示窗户外的神圣之光），
              沿对角线照亮坐在桌前的税吏马太和他的同伴。
              基督站在右侧暗影中，伸出的手臂——直接引用了米开朗基罗《创造亚当》的手势——
              形成了一条水平的引导线，指向画面左侧的马太。
              明与暗、神圣与世俗、动作与静止，全部通过对角线构图被组织成
              一个充满张力的视觉叙事。
            </div>
          </div>
        </div>

        <blockquote className="lesson-quote">
          <p>我看到许多画家在画面中填满了各种元素，却没有一个画家敢于在画面中留出空白。</p>
          <div className="lesson-quote-source">—— 齐白石</div>
        </blockquote>

        {/* ==================== 总结 ==================== */}
        <h2 className="lesson-section-title">总结：构图的心法</h2>

        <p className="lesson-paragraph">
          构图法则不是限制，而是<b>自由的基础</b>。正如音乐家必须先学会和声与对位法
          才能自如地即兴演奏，画家必须先内化构图的基本原则，
          才能在创作中做出自信的、有意识的选择。
        </p>

        <div className="lesson-info-box">
          <p><b>构图核心心法</b></p>
          <ol className="lesson-list">
            <li><b>先减后加</b>：优秀的构图是做减法的艺术。问自己"这个元素可以去掉吗？"——如果去掉之后画面更好，就去掉。</li>
            <li><b>制造层次</b>：每幅画应有一个明确的视觉焦点（Primary）、一到两个次要关注点（Secondary）和背景（Background）。</li>
            <li><b>设计路径</b>：用引导线和视觉重量控制观者的目光在画面中的行走路线。</li>
            <li><b>控制边缘</b>：画面边框不是事后的裁切线，而是构图的组成部分。注意物体与边框的关系。</li>
            <li><b>拥抱留白</b>：空白不是"没画"，而是与实体同等重要的视觉元素。</li>
            <li><b>用缩略图试错</b>：在小尺寸上快速实验，比在大画布上犹豫要高效得多。</li>
          </ol>
        </div>

        <div className="lesson-tip-box">
          <span className="tip-label">进阶练习</span>
          <p>
            找一幅你喜欢的大师作品，用半透明纸蒙在上面，只描出主要形状的轮廓和明暗分块。
            忽略所有细节，只看大结构。然后分析：画面的视觉焦点在哪里？
            你的目光是沿什么路径移动的？使用了哪种构图形式？
            平衡是对称的还是不对称的？留白扮演了什么角色？
            做这个练习 20 次，你的构图直觉会发生质的飞跃。
          </p>
        </div>

      </div>
    </div>
  );
};
