import React from 'react';
import { ContrastStudy } from '../studies/color/ContrastStudy';
import { MonetStudy } from '../studies/color/MonetStudy';
import { ColorWheel } from './ColorWheel';
import { ColorMixer } from './ColorMixer';
import { ArtworkImage } from './ArtworkImage';

export const ColorTheoryLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">色彩理论</h1>
        <div className="lesson-title-en">Color Theory — The Language of Light and Pigment</div>

        <p className="lesson-paragraph">
          在一幅画里，白墙的背光面可能比深色屋顶的受光面还暗。写生时，先遮住物体的轮廓，
          把墙和屋顶当作两块色纸，问自己哪一块亮、哪一块暖。<b>比较相邻的颜色</b>，是这一章的第一课。
        </p>

        <ContrastStudy />

        {/* ==================== 1. 色彩的本质 ==================== */}
        <h2 className="lesson-section-title">一、色彩的本质 (The Nature of Color)</h2>

        <h3 className="lesson-subsection-title">1.1 牛顿的棱镜实验</h3>
        <p className="lesson-paragraph">
          十七世纪六十年代，牛顿让一束阳光穿过暗室里的三棱镜，在墙上投出一条从红到紫的
          <span className="term">光谱<span className="term-en">Spectrum</span></span>。
          玻璃对不同波长的光折射程度不同，阳光中的各部分因此分开。红、橙、黄、绿、蓝、靛、紫
          是给连续色带划的七段，相邻两段之间很难画出一条分界线。
        </p>
        <p className="lesson-paragraph">
          牛顿又从色带中选出很窄的一束，让它通过第二块棱镜。它改变方向，却没有重新展开成整条彩虹。
          这些<a href="https://wwwe.lib.cam.ac.uk/CUL/exhibitions/Footprints_of_the_Lion/hand_brain.html">棱镜实验</a>说明，阳光里原已包含折射程度不同的光。
        </p>
        <figure className="spectrum-study">
          <svg viewBox="0 0 580 220" role="img" aria-label="白光从左侧进入三棱镜，离开棱镜时展开成光谱。红光偏折较少，紫光偏折较多。">
            <path d="M100 200 L205 18 L310 200 Z" fill="#bbd4c6" fillOpacity=".14" stroke="#b2c4be" />
            <path d="M18 144 L163 91" stroke="white" strokeWidth="4" />
            {Array.from({ length: 101 }, (_, i) => {
              const hue = i * 2.8;
              return <path key={i} d={`M163 91 L${246 + i * 0.02} ${89 + i * 0.04} L489 ${122 + i * 0.76}`}
                fill="none" stroke={`hsl(${hue}, 85%, 62%)`} strokeWidth="1.6" />;
            })}
            <path d="M162 91 L247 91" stroke="white" strokeOpacity=".85" strokeWidth="3" />
            <g fill="#fbf8eb" fontSize="20" textAnchor="middle">
              <text x="61" y="105">阳光</text>
              <text x="205" y="167">三棱镜</text>
              <text x="533" y="128">红光</text>
              <text x="533" y="201">紫光</text>
            </g>
          </svg>
          <figcaption>色散示意。为便于比较，图中放大了各色光之间的夹角。</figcaption>
        </figure>

        <h3 className="lesson-subsection-title">1.2 电磁波谱与可见光</h3>
        <p className="lesson-paragraph">
          人眼能看到的光约占电磁波谱中 380 至 780 纳米的一小段，界限会随观察者与光强而变化。
          看一块布时，光源照来哪些光、布面反射哪些光、眼睛怎样响应，都会影响我们看到的颜色。
          画布上能调出的紫红色，未必能在一条光谱上找出对应的单一波长。
        </p>

        <div className="lesson-info-box">
          <p><b>两块布为什么在店里配得上，到窗前却不同？</b></p>
          <p>两种光谱不同的刺激，在给定的观察条件下可以匹配成同一种颜色，这叫
          <a href="https://cie.co.at/eilvterm/17-23-006">同色异谱</a>（Metamerism）。
          换了照明，原来相配的两块布可能显出差别。调色比样时，把色卡和静物放到同一光源下看。</p>
        </div>

        <h3 className="lesson-subsection-title">1.3 人眼如何感知色彩</h3>
        <p className="lesson-paragraph">
          人眼在暗处主要依赖视杆细胞分辨明暗。光线充足时，视锥细胞参与辨色。
          典型的三色视觉有三类视锥细胞，分别对较长、中等、较短的波长相对敏感，记作 L、M、S。
          它们的感光范围大幅重叠，视觉系统通过比较各类信号来辨别颜色。
        </p>
        <p className="lesson-paragraph">
          屏幕能用红、绿、蓝三种基色配出许多颜色，靠的正是这种匹配。每台设备能显示的颜色有一定范围，称为<b>色域</b>。
          画室里荧光颜料的鲜艳程度，未必能从一张屏幕照片中还原。
        </p>

        <h3 className="lesson-subsection-title">1.4 加色混合与减色混合</h3>
        <p className="lesson-paragraph">
          比较舞台上重叠的两束灯光和灯前重叠的两片滤色片。前者增加照到幕布的光，后者筛去部分光。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>特征</th>
                <th>加色混合 (Additive)</th>
                <th>减色混合 (Subtractive)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>原理</b></td>
                <td>不同色光叠加，能量累加</td>
                <td>滤色片或色层选择性吸收部分光</td>
              </tr>
              <tr>
                <td><b>三原色</b></td>
                <td>红 (R)、绿 (G)、蓝 (B)</td>
                <td>青 (C)、品红 (M)、黄 (Y)</td>
              </tr>
              <tr>
                <td><b>全部混合</b></td>
                <td>按适当强度配比可得到白光</td>
                <td>理想的青、品红、黄滤色片叠合时近黑</td>
              </tr>
              <tr>
                <td><b>应用场景</b></td>
                <td>屏幕、投影、舞台灯光</td>
                <td>绘画颜料、印刷油墨</td>
              </tr>
              <tr>
                <td><b>混合后亮度</b></td>
                <td>增加一束光通常更亮</td>
                <td>增加吸收层通常更暗</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-tip-box">
          <div className="tip-label">从透明色层到不透明颜料</div>
          <p>透明水彩罩染容易观察到减色效果。调色板上的颜料还会散射光，混入钛白往往能提亮颜色。
          试着把一笔红色分成两份，一份加白，另一份加水薄涂在白纸上，干后比较覆盖力和色调。</p>
        </div>

        {/* ==================== 2. 色彩三属性 ==================== */}
        <h2 className="lesson-section-title">二、色彩三属性 (The Three Properties of Color)</h2>

        <p className="lesson-paragraph">
          画一只橘子时，可以分三次比较它和背景。它偏红还是偏黄？更亮还是更暗？更鲜艳还是更接近灰色？
          这三个问题分别指向色相、明度和纯度。
        </p>

        <h3 className="lesson-subsection-title">2.1 色相 (Hue)</h3>
        <p className="lesson-paragraph">
          <span className="term">色相<span className="term-en">Hue</span></span>描述颜色偏红、偏黄、偏绿、偏蓝等性质。
          把这些颜色围成一圈，就可以用角度标记位置。读角度前先看采用哪种色轮，例如在屏幕 HSL 色轮里，
          红在 0°，黄在 60°，绿在 120°，青在 180°，蓝在 240°，品红在 300°。中性灰没有可辨的色相。
        </p>

        <h3 className="lesson-subsection-title">2.2 明度 (Value)</h3>
        <p className="lesson-paragraph">
          <span className="term">明度<span className="term-en">Value</span></span>描述颜色在黑与白之间的明暗位置。
          眯眼看静物，把颜色分别归进亮、中、暗三组，先安排体积和空间。换成灰度图也能检查这些分组，
          但转换算法会影响结果。
        </p>
        <p className="lesson-paragraph">
          同一张灰纸从窗前移到室内，朝我们这个方向反射的光减少了，仪器测得的<b>亮度</b>（Luminance）下降。
          让一张白纸也随它移动，比较两张纸的<a href="https://cie.co.at/eilvterm/17-22-063">相对明暗</a>，
          灰纸的深浅看起来却可能变化很小。
        </p>
        <p className="lesson-paragraph">
          再看屏幕上的
          <a href="https://www.w3.org/TR/css-color-4/#the-hsl-notation">HSL 色彩模型</a>，
          它的 L 值由 RGB 通道的最大值与最小值取平均得到。纯黄和纯蓝的 L 都是 50%，视觉上黄却通常亮得多。
        </p>

        <h3 className="lesson-subsection-title">2.3 纯度与彩度 (Saturation and Chroma)</h3>
        <p className="lesson-paragraph">
          画室里常把颜色的鲜灰程度称为<b>纯度</b>。比较两块明度相近的红，一块更艳，另一块更接近中性灰。
          孟塞尔系统用彩度（Chroma）描述这种差异。屏幕 HSL 模型用饱和度 S 调整颜色向灰色靠近的程度，
          两种尺度的数值不能直接互换。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead><tr><th>观察对象</th><th>试一笔</th><th>检查</th></tr></thead>
            <tbody>
              <tr><td>色相</td><td>给橙色加少许红</td><td>向红偏了多少？</td></tr>
              <tr><td>明度</td><td>分两次加入少许白</td><td>哪一笔接近受光面？</td></tr>
              <tr><td>纯度</td><td>加入明度相近的中性灰</td><td>退后看，橙色还突出吗？</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">2.4 孟塞尔色彩系统</h3>
        <p className="lesson-paragraph">
          <span className="term">孟塞尔色彩系统<span className="term-en">Munsell Color System</span></span>
          把色样按色相、明度和彩度排列。想象一根从黑到白的竖轴，沿轴向上越来越亮。
          绕轴一周，色相改变。由轴心向外，彩度逐渐增加。不同色相和明度所能达到的最大彩度不一样，
          所以这套色样围出的形体会有起伏。它力求让相邻色样的视觉差异大致均匀，便于比色。
        </p>

        {/* ==================== 3. 色轮 ==================== */}
        <h2 className="lesson-section-title">三、色轮 (The Color Wheel)</h2>

        <h3 className="lesson-subsection-title">3.1 色轮的历史演变</h3>
        <p className="lesson-paragraph">
          牛顿在《光学》中用圆图讨论光的混合，歌德在《色彩论》中更关注眼睛如何感受颜色。
          十九世纪的谢弗勒尔研究了相邻颜色之间的影响。回想开篇的纸片实验，同一张灰纸换一块底色，
          就可能显出不同的明暗与冷暖。
        </p>
        <p className="lesson-paragraph">
          二十世纪，伊顿用十二色色轮讲授配色。把纸盘等分成十二格，在最上方涂红色，
          顺时针走四格涂黄，再走四格涂蓝，先确定一个等边三角形。
        </p>

        <h3 className="lesson-subsection-title">3.2 原色、二次色与三次色</h3>
        <h4 className="lesson-h4">三原色 (Primary Colors)</h4>
        <p className="lesson-paragraph">
          在一套混色方法里，先选定一组基础色，再用它们配出其他颜色。传统绘画练习常选
          红、黄、蓝（RYB）。印刷分色常用青、品红、黄（CMY），并另加黑墨。屏幕以红、绿、蓝（RGB）发光。
          这三种用法各有目的。
        </p>

        <h4 className="lesson-h4">二次色 (Secondary Colors)</h4>
        <p className="lesson-paragraph">
          在原色之间填入<span className="term">二次色<span className="term-en">Secondary Colors</span></span>。
          在传统绘画色轮中，红黄之间填<b>橙</b>，黄蓝之间填<b>绿</b>，蓝红之间填<b>紫</b>。
          调色时，两种颜料的实际用量还要看各自的着色力。
        </p>

        <h4 className="lesson-h4">三次色 (Tertiary Colors)</h4>
        <p className="lesson-paragraph">
          一种原色与相邻的一种二次色混合，产生<span className="term">三次色<span className="term-en">Tertiary Colors</span></span>。
          例如，红与橙之间填红橙，黄与绿之间填黄绿，蓝与紫之间填蓝紫。
          在六个空格里填上这类中间色，就得到了<b>十二色色轮</b>。
        </p>

        <div className="lesson-info-box">
          <p><b>12 色色轮的构成</b></p>
          <p>从顶端顺时针数一圈，依次是红、红橙、橙、黄橙、黄、黄绿、绿、蓝绿、蓝、蓝紫、紫、红紫。
          用手指沿直径找相对的一对色，再用下图核对。</p>
        </div>

        {/* === COLOR WHEEL INTERACTIVE COMPONENT === */}
        <ColorWheel />

        {/* ==================== 4. 色彩关系 ==================== */}
        <h2 className="lesson-section-title">四、色彩关系 (Color Relationships / Harmony)</h2>

        <p className="lesson-paragraph">
          固定上图的基准色，依次选择互补色、类似色和三角色。在纸上画三组小色块，每次只改配色关系。
          哪一组看起来最平静？如果只缩小其中一个色块，效果会怎样？
        </p>

        <h3 className="lesson-subsection-title">4.1 互补色 (Complementary)</h3>
        <p className="lesson-paragraph">
          <span className="term">互补色<span className="term-en">Complementary Colors</span></span>
          在这里指色轮上<b>正对面</b>（180°）的两种颜色。绘画色轮里有红与绿、蓝与橙、黄与紫。屏幕 HSL 色轮里则是红与青、蓝与黄、绿与品红。
          两种颜色并置可以加强彼此的<b>色相对比</b>。
          当它们都很鲜艳、明度接近时，交界处有时会显得晃动。
        </p>
        <p className="lesson-paragraph">
          想让画面平静些，可以让一种颜色占主导，另一种作为点缀。梵高在《夜间咖啡馆》中
          大面积使用红与绿的互补对比，刻意制造不安与紧张的氛围。
        </p>

        <h3 className="lesson-subsection-title">4.2 类似色 (Analogous)</h3>
        <p className="lesson-paragraph">
          <span className="term">类似色<span className="term-en">Analogous Colors</span></span>
          是色轮上<b>相邻</b>的 2–4 种颜色（通常跨越 30°–90°）。例如黄色、黄绿、绿色。
          类似色常给人统一的印象。试着在自然界找出几组，如
          秋天的黄橙红、海洋的蓝绿青、夕阳的橙红品红。
        </p>
        <p className="lesson-paragraph">
          类似色方案的风险是<b>缺乏对比</b>，画面可能显得单调。解决方法是加入一小块对比色作为
          <b>视觉焦点</b>，或通过明度和纯度的变化制造层次。
        </p>

        <h3 className="lesson-subsection-title">4.3 三角色 (Triadic)</h3>
        <p className="lesson-paragraph">
          <span className="term">三角色<span className="term-en">Triadic Colors</span></span>
          是色轮上等距分布的三种颜色（各相隔 120°），如绘画色轮里的红、黄、蓝。三角色配色活泼、丰富，
          具有很强的视觉吸引力。蒙德里安的新造型主义作品就是三角色配色的经典范例——
          他用纯红、纯黄、纯蓝加上黑白灰，创造出极具节奏感的构图。
        </p>

        <h3 className="lesson-subsection-title">4.4 分裂互补 (Split-Complementary)</h3>
        <p className="lesson-paragraph">
          <span className="term">分裂互补<span className="term-en">Split-Complementary</span></span>
          是互补色的变体，保留基准色，再取它的互补色<b>两侧相邻</b>的两种颜色。
          例如在绘画色轮上选蓝色（240°），与它相对的是橙色（60°），两旁的邻色为红橙（30°）和黄橙（90°）。
          这种方案保留了互补色的对比感，但张力稍弱、更容易和谐。
        </p>

        <h3 className="lesson-subsection-title">4.5 矩形/双互补 (Tetradic)</h3>
        <p className="lesson-paragraph">
          <span className="term">矩形配色<span className="term-en">Tetradic / Rectangle</span></span>
          使用两对互补色，形成色轮上的矩形。若四条边相等，就是正方形配色。
          把其中一种用作背景，其余三种分配给近景和细节，再换一次背景色，看看画面重心如何变化。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>色彩关系</th>
                <th>色轮角度</th>
                <th>视觉特征</th>
                <th>情绪倾向</th>
                <th>使用建议</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>互补色</b></td>
                <td>180°</td>
                <td>色相相距半圈</td>
                <td>激烈、戏剧性、紧张</td>
                <td>用于需要强调对比的焦点区域</td>
              </tr>
              <tr>
                <td><b>类似色</b></td>
                <td>30°–90°</td>
                <td>自然和谐，柔和过渡</td>
                <td>宁静、优雅、统一</td>
                <td>适合表现自然风景和柔和氛围</td>
              </tr>
              <tr>
                <td><b>三角色</b></td>
                <td>120°</td>
                <td>丰富活泼，动态平衡</td>
                <td>欢快、充满活力</td>
                <td>选一色主导，另两色辅助</td>
              </tr>
              <tr>
                <td><b>分裂互补</b></td>
                <td>150° + 210°</td>
                <td>对比中的微妙和谐</td>
                <td>有张力但不激烈</td>
                <td>初学者友好的对比方案</td>
              </tr>
              <tr>
                <td><b>矩形色</b></td>
                <td>两对互补</td>
                <td>两组相对色呼应</td>
                <td>复杂、热闹、华丽</td>
                <td>缩小其中一组的面积，再比较</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 5. 冷暖色温 ==================== */}
        <h2 className="lesson-section-title">五、色彩的冷暖 (Warm and Cool Colors)</h2>

        <h3 className="lesson-subsection-title">5.1 在两种颜色之间比较冷暖</h3>
        <p className="lesson-paragraph">
          画家说一块颜色“偏暖”，通常是在与旁边的颜色作比较。橙红和紫红都属于红色，
          放在一起，前者往往显得暖些。回到开篇的纸片实验，选“冷暖”，观察中间的纸片随背景产生的变化。
        </p>
        <p className="lesson-paragraph">
          照明中的<b>色温</b>用开尔文（K）描述，是另一种用法。两盏白炽灯中，
          灯丝温度较低的那盏往往偏黄、看起来更暖。写生时直接比较色块的冷暖，能更好地判断该添哪一笔。
        </p>

        <h3 className="lesson-subsection-title">5.2 风景中的空间</h3>
        <p className="lesson-paragraph">
          晴天里，远山和树林有时显得偏蓝、偏灰，近处的土地却是暖赭色。
          画家常用<b>近暖远冷</b>概括这种景象。若太阳落到远山背后，天边可能最暖，眼前的树丛却笼罩在冷色阴影里。
          这时还可以比较前后景的明暗反差和边缘清晰度。
        </p>

        <h3 className="lesson-subsection-title">5.3 印象派怎样观察阴影</h3>
        <p className="lesson-paragraph">
          在暖阳下，建筑的背光处仍能接收到蓝天散射的光，因而显得偏冷。若附近有一堵红砖墙，
          反射光也可能把阴影染暖。看莫奈的
          <a href="https://www.nga.gov/artworks/46654-rouen-cathedral-west-facade-sunlight">《鲁昂大教堂，西立面，阳光》</a>，
          沿一圈拱门比较浅黄与蓝灰的笔触。只用黑色加深，能留下哪些明暗变化？又会丢掉哪些颜色？
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://uploads7.wikiart.org/images/claude-monet/rouen-cathedral-west-facade-sunlight-1894.jpg"
            alt="莫奈《鲁昂大教堂，西立面，阳光》" loading="lazy"
          />
          <div className="artwork-caption">
            <div className="artwork-title">鲁昂大教堂，西立面，阳光（Rouen Cathedral, West Façade, Sunlight）</div>
            <div className="artwork-meta">克劳德·莫奈 · 1894 年 · 布面油画 · 华盛顿国家美术馆</div>
            <div className="artwork-description">
              从门洞向外比较层层拱线。留意偏冷的浅色与偏暖的深色，它们各自出现在什么地方？
            </div>
          </div>
        </div>

        <MonetStudy />

        <div className="lesson-tip-box">
          <div className="tip-label">接着做第三章的静物练习</div>
          <p>用同一盏灯照着白球或白杯。先让暗面朝向白纸，画一小块反光样色，再把白纸换成红纸。
          保持视点不变，另画一块。将两块样色并在一起，看暗部哪里变暖了，哪里仍接近灰色。</p>
        </div>

        {/* ==================== 6. 色彩的混合 ==================== */}
        <h2 className="lesson-section-title">六、色彩的混合 (Color Mixing)</h2>

        <h3 className="lesson-subsection-title">6.1 物理混合（颜料混合）</h3>
        <p className="lesson-paragraph">
          <span className="term">物理混合<span className="term-en">Physical Mixing</span></span>
          指把两种或多种颜料调在一起。以蓝加黄为例，两种颜料若都能反射较多绿光，
          其他波段又被明显吸收，就可能调出鲜绿。换一种蓝或黄，吸收和散射随之改变，绿色也可能偏灰。
        </p>

        <h3 className="lesson-subsection-title">6.2 光学混合（视觉混合）</h3>
        <p className="lesson-paragraph">
          <span className="term">光学混合<span className="term-en">Optical Mixing</span></span>
          可以从观看距离理解。近看，两笔颜色各占一小块地方。退后，细小笔触渐渐难以区分，
          它们在视觉上形成整体色调。保留多少跳动的色点，可以由笔触的大小和间距来控制。
        </p>
        <p className="lesson-paragraph">
          乔治·修拉（Georges Seurat）的
          <a href="https://archive.artic.edu/irvingpennarchives/pointillism/">点彩法</a>（Pointillism）
          提供了一个观察这种现象的机会。先看草地上日照与树荫的分界，再看人物衣服边缘的小色点。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/downloads/1280px-A_Sunday_on_La_Grande_Jatte__Georges_Seurat__1884.jpg"
            alt="修拉《大碗岛的星期日下午》，画中明亮的草地与树下深色阴影相接"
            loading="lazy" width={1280} height={852}
          />
          <div className="artwork-caption">
            <div className="artwork-title">大碗岛的星期日下午 (A Sunday Afternoon on the Island of La Grande Jatte)</div>
            <div className="artwork-meta">乔治·修拉 · 1884–1886 年 · 布面油画 · 约 208 × 308 厘米 · 芝加哥艺术学院</div>
            <div className="artwork-description">
              右侧深衣女子的轮廓衬着明亮的草地，左下方斜卧的人物却与树荫融在一起。
              把图稍微拿远，看看哪几个色块仍能一眼认出，哪些笔触已经消失。
              可在<a href="#impressionism/study">第十四章的远近观察</a>继续比较。
            </div>
          </div>
        </div>

        <ColorMixer />

        <h3 className="lesson-subsection-title">6.3 罩染法（透明叠加）</h3>
        <p className="lesson-paragraph">
          <span className="term">罩染<span className="term-en">Glazing</span></span>是古典油画大师常用的技法：
          在已干的不透明底色上，薄薄覆盖一层<b>透明颜色</b>。光线穿过透明色层，
          在底色上反射后再次穿过透明层返回观者眼中，产生一种深邃而光润的视觉效果。
          用一块已经干透的浅黄底色做练习。一半罩一层透明蓝，另一半涂上预先调好的绿。
          待两边全干，在同一光线下看哪一半还透得出底层的明暗变化。
        </p>

        <h3 className="lesson-subsection-title">6.4 怎样调出有倾向的灰色</h3>
        <p className="lesson-paragraph">
          把少量橙色慢慢掺进蓝色，观察鲜明的蓝怎样转向偏蓝的灰，再到偏暖的灰或棕。
          传统色轮上的一对互补色，在调色板上未必恰好能调成中性灰。手边的具体颜料和用量决定了能走多远。
        </p>

        <div className="lesson-warning-box">
          <p><b>颜色太浑时，先看调色板。</b>用干净的笔另起一小堆，只取两种颜色。每次加一点，在纸上留一格色样。
          把它与原来的混合色比较，检查是明度不对、色相偏了，还是混入了笔腹里残留的颜色。</p>
        </div>

        <h3 className="lesson-subsection-title">6.5 限制调色板</h3>
        <p className="lesson-paragraph">
          只用几种颜色，反而容易看清色与色之间的差别。以瑞典画家安德斯·佐恩（Anders Zorn）命名的
          <span className="term">佐恩调色板<span className="term-en">Zorn Palette</span></span>
          有一种常见的现代练习配法，选黄赭、暖红、象牙黑和钛白。
        </p>
        <p className="lesson-paragraph">
          先调出一排从黑到白的灰。在灰色旁边铺一块黄赭和一块暖红，看看灰色会不会显得偏蓝。
          它可以在这幅暖调画里承担冷色的作用。若想画出鲜明的蓝天，这套颜料就不够了。
        </p>

        {/* ==================== 7. 配色方案 ==================== */}
        <h2 className="lesson-section-title">七、配色方案 (Color Schemes in Practice)</h2>

        <h3 className="lesson-subsection-title">7.1 单色方案 (Monochromatic)</h3>
        <p className="lesson-paragraph">
          <span className="term">单色方案<span className="term-en">Monochromatic</span></span>
          使用<b>单一色相</b>，通过明度和纯度的变化组织画面。试着只用赭石和白色画一只白杯，
          先把受光面、暗面和投影区别开，再观察杯沿与背景在哪里接近同一明度。
        </p>

        <h3 className="lesson-subsection-title">7.2 高调与低调 (High-key & Low-key)</h3>
        <p className="lesson-paragraph">
          <span className="term">高调<span className="term-en">High-key</span></span>配色整体偏亮，
          以浅色和柔和的中间调为主，暗色极少——给人轻快、梦幻、开放的感觉。
          <span className="term">低调<span className="term-en">Low-key</span></span>配色整体偏暗，
          以深色和浓郁色调为主，亮色极少——给人深沉、神秘、戏剧化的感觉。
          选择高调还是低调，应该由作品的<b>主题和情感方向</b>决定，而非随意为之。
        </p>

        <h3 className="lesson-subsection-title">7.3 主色调与面积分配</h3>
        <p className="lesson-paragraph">
          画三张小稿，试着按 <b>60%、30%、10%</b> 分配蓝灰、暖赭石和鲜红的面积。
          第一张蓝灰最多，第二张暖赭石最多，第三张鲜红最多。对照三张，哪一张最容易看出焦点？
        </p>
        <p className="lesson-paragraph">
          这组比例只用来帮助起稿。若一小笔鲜红已经很显眼，可以把它缩到更小。
          面积、明度差和纯度都会改变一种颜色在画面里的分量。
        </p>

        {/* ==================== 8. 色彩心理学 ==================== */}
        <h2 className="lesson-section-title">八、色彩心理学 (Color Psychology)</h2>

        <p className="lesson-paragraph">
          在庆典里看到的红绸与警示牌上的红色，带给人的感受大不相同。读画时，先看颜色出现在哪里，
          再看画家怎样安排它，最后结合时代、地域和作品题材理解可能的象征意义。
        </p>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead><tr><th>颜色</th><th>可能的联想</th><th>回到画面找证据</th></tr></thead>
            <tbody>
              <tr><td>红</td><td>喜庆、紧迫、热烈</td><td>是成片的帷幕，还是一处突然跳出的标记？</td></tr>
              <tr><td>蓝</td><td>清凉、宁静、疏离</td><td>边缘柔和还是锋利？邻近有没有暖色？</td></tr>
              <tr><td>黄</td><td>光照、温暖、警醒</td><td>与白色相接，还是紧挨着深黑？</td></tr>
              <tr><td>绿</td><td>萌发、清新、不安</td><td>它落在草木上，还是出现在意外的肤色里？</td></tr>
              <tr><td>紫</td><td>华贵、沉静、神秘</td><td>与金色织物呼应，还是隐在暮色中？</td></tr>
              <tr><td>橙</td><td>活力、热度、迟暮</td><td>它来自人物服饰，还是没入地平线的落日？</td></tr>
              <tr><td>黑</td><td>庄重、压迫、寂静</td><td>是墨线、一件衣服，还是覆盖画面的阴影？</td></tr>
              <tr><td>白</td><td>空旷、纯净、哀思</td><td>是礼仪服饰，还是特意留下的纸面？</td></tr>
            </tbody>
          </table>
        </div>

        {/* ==================== 9. 色彩大师赏析 ==================== */}
        <h2 className="lesson-section-title">九、色彩大师赏析 (Color Masters)</h2>

        <p className="lesson-paragraph">
          先从画中挑两块相邻的颜色，在纸上记下它们的明暗、冷暖和面积。
          再对照下面的观察提示，试着说出这些关系怎样支持了你的第一印象。
        </p>

        {/* --- Matisse --- */}
        <h3 className="lesson-subsection-title">9.1 亨利·马蒂斯 — 解放的色彩</h3>
        <p className="lesson-paragraph">
          <b>亨利·马蒂斯</b>（Henri Matisse, 1869–1954）是
          <span className="term">野兽派<span className="term-en">Fauvism</span></span>的领袖人物。
          1905 年秋季沙龙上，他和同伴的作品因使用极端强烈、非自然的色彩而被评论家嘲讽为
          “野兽”（les fauves）。在
          <a href="https://www.sfmoma.org/artwork/91.161/">《戴帽子的女人》</a>里，
          沿着面颊找出几笔偏绿的颜色。把画拿远看，这些绿色怎样和相邻的红、黄一起表现面部转折？
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://uploads4.wikiart.org/images/henri-matisse/woman-with-hat-1905.jpg"
            alt="马蒂斯《戴帽子的女人》" loading="lazy"
          />
          <div className="artwork-caption">
            <div className="artwork-title">戴帽子的女人（Femme au chapeau）</div>
            <div className="artwork-meta">亨利·马蒂斯 · 1905 年 · 布面油画 · 80.8 × 59.7 厘米 · 旧金山现代艺术博物馆</div>
            <div className="artwork-description">
              留意帽沿下的暗色和脸颊上的亮色。假如帽子和脸颊的明暗关系颠倒，两种形体还能分开吗？
            </div>
          </div>
        </div>

        {/* --- Rothko --- */}
        <h3 className="lesson-subsection-title">9.2 马克·罗斯科 — 色块的边缘</h3>
        <p className="lesson-paragraph">
          马克·罗斯科（Mark Rothko，1903–1970）的大幅画布常被几块边缘松散的颜色占据。
          看洛杉矶当代艺术博物馆收藏的
          <a href="https://www.moca.org/artworks/no-61-rust-and-blue-brown-blue-brown-on-blue">《第 61 号（锈红与蓝）》</a>。
          先沿一个色块的边缘看它在哪些地方渗进底色，再后退看整幅画。试着把同一对颜色画成两组，
          一组边缘清楚，一组让颜色逐渐过渡，比较它们的距离感。
        </p>

        {/* --- Bonnard --- */}
        <h3 className="lesson-subsection-title">9.3 皮埃尔·波纳尔 — 亲密的色彩和声</h3>
        <p className="lesson-paragraph">
          皮埃尔·波纳尔（Pierre Bonnard，1867–1947）的室内画里，窗外的光与屋内的颜色相互渗透。
          看他的<a href="https://www.moma.org/interactives/exhibitions/1998/bonnard/paintings/in1_left.html">《俯瞰花园的餐室》</a>，
          若把窗外的花园暂时遮住，屋里的颜色看起来会怎样改变？
          再移开遮挡，看看屋里哪一片颜色最能使你想到窗外。
        </p>

        {/* --- Zhang Daqian --- */}
        <h3 className="lesson-subsection-title">9.4 张大千 — 泼墨泼彩的东方色韵</h3>
        <p className="lesson-paragraph">
          张大千（1899–1983）晚年的
          <span className="term">泼墨泼彩<span className="term-en">Splashed Ink and Color</span></span>
          常把大面积渗化的墨色和细笔勾出的屋宇、树木放在一起。
          看大都会艺术博物馆收藏的
          <a href="https://www.metmuseum.org/art/collection/search/73163">《峰晴隔雨图》</a>（约 1965–1970 年），
          先追踪青绿与墨色交接处的深浅，再寻找小片屋舍。添上这几笔之后，抽象的色斑怎样变成了可以行走的山间？
        </p>

        {/* --- Turner --- */}
        <h3 className="lesson-subsection-title">9.5 J.M.W. 透纳 — 大气中的色彩</h3>
        <p className="lesson-paragraph">
          透纳（J. M. W. Turner，1775–1851）在
          <a href="https://www.nationalgallery.org.uk/paintings/joseph-mallord-william-turner-the-fighting-temeraire">《战舰无畏号被拖往最后的泊位拆解》</a>
          （1839 年）里，把右侧的橙红夕阳和左侧的蓝灰天空放在一起。
          只用四块颜色概括天空、河面、浅色大船和深色拖轮，看看哪两块靠明度分开，哪两块主要靠冷暖分开。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://uploads0.wikiart.org/images/william-turner/the-fighting-temeraire-tugged-to-her-last-berth-to-be-broken-up-1839.jpg"
            alt="透纳《战舰无畏号被拖往最后的泊位拆解》" loading="lazy"
          />
          <div className="artwork-caption">
            <div className="artwork-title">战舰无畏号被拖往最后的泊位拆解（The Fighting Temeraire）</div>
            <div className="artwork-meta">J. M. W. 透纳 · 1839 年 · 布面油画 · 伦敦国家美术馆</div>
            <div className="artwork-description">
              把目光从夕阳移到水中的倒影。橙红在水面占了多大面积？若拿一片蓝灰色纸遮住它，画面的重心会移到哪里？
            </div>
          </div>
        </div>

        {/* ==================== 10. 从理论到实践 ==================== */}
        <h2 className="lesson-section-title">十、从理论到实践 (Theory to Practice)</h2>

        <p className="lesson-paragraph">
          用一张纸完成以下四步，最后把色卡和小稿一起夹进速写本，下次调色时取出来比一比。
        </p>

        <h3 className="lesson-subsection-title">10.1 从限制调色板开始</h3>
        <p className="lesson-paragraph">
          选黄、红、蓝各一种。不透明画法可以加白，透明水彩可以保留纸白。先把每种颜色单独涂在纸边，
          记下名称和日期，等颜色干透再看一次。
        </p>

        <h3 className="lesson-subsection-title">10.2 制作混色色卡</h3>
        <p className="lesson-paragraph">
          画三行，每行五格，分别试黄与红、红与蓝、蓝与黄。两端涂原色，中间三格逐渐增加第二种颜料。
          圈出最鲜明的一格，也找找哪两格明度接近、色相却相差很远。
        </p>

        <h3 className="lesson-subsection-title">10.3 临摹大师的色彩</h3>
        <p className="lesson-paragraph">
          回看莫奈的《睡莲》，选水面、倒影、浮叶和花朵各一块。在纸上画一张手掌大的小稿，
          只保留四块色，尽量接近原画的面积关系。最后再补两三笔细色，看它们改变了什么。
        </p>

        <h3 className="lesson-subsection-title">10.4 观察眼前的颜色</h3>
        <p className="lesson-paragraph">
          把白杯放在窗边，分上午和傍晚画两张小稿。沿杯沿和投影比较两次的颜色，用自己的话写下
          哪一块变暖、哪一块变暗、哪一块变化最小。不要急着替阴影选蓝色，先看光从哪里来，又照到了什么东西。
        </p>

        <div className="lesson-info-box">
          <p><b>收笔前的三问</b></p>
          <p>遮住相邻的颜色，刚调好的灰还像原来那样亮吗？</p>
          <p>把色稿拿远，画面的明暗分组是否仍然清楚？</p>
          <p>色轮提示的搭配到了调色板上，有哪些意外？把实际调出的颜色留在色卡上。</p>
        </div>
      </div>
    </div>
  );
};
