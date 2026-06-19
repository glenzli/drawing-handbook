import React from 'react';
import { ArtworkImage } from './ArtworkImage';

/**
 * Chapter 7 — 人体与动态 (Figure & Gesture)
 *
 * A comprehensive lesson on drawing the human figure: proportions,
 * anatomy for artists, gesture drawing, and expressive figure work.
 */
export const FigureLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        {/* ======== Title ======== */}
        <h1 className="lesson-title">人体与动态</h1>
        <div className="lesson-title-en">Figure &amp; Gesture — Drawing the Living Form</div>

        <p className="lesson-paragraph">
          人体是绘画中最古老、最复杂、也最令人着迷的题材。从旧石器时代洞穴壁画中粗犷的人形轮廓，
          到古希腊雕塑中完美的理想化躯体，再到文艺复兴大师对解剖学的深入研究——
          <b>人体绘画</b>始终是衡量艺术家造型能力的最高标准。人体拥有超过 200 块骨骼和 600 多块肌肉，
          它们在皮肤之下构成了一个精密而美丽的机械系统。但绘画人体的目标并非机械地复制解剖结构，
          而是要理解<b>结构如何产生形态，形态如何传递动态与情感</b>。
        </p>

        <p className="lesson-paragraph">
          本章将从<b>人体比例</b>的经典法则出发，依次介绍骨骼系统、主要肌群、重心与平衡、
          动态速写等核心知识，再深入手部与面部的细节处理，最后通过对东西方人体大师的作品赏析，
          帮助你建立一个完整的人体绘画知识框架。无论你的目标是严谨的写实素描、动感的插画设计，
          还是自由奔放的速写表达，<b>对人体结构的深入理解</b>都将是你最坚实的基础。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>本章核心：</b>人体绘画的精髓不在于死记硬背每一块肌肉的名称，而在于理解
            <b>比例→骨骼→肌肉→动态</b>这条从内到外的逻辑链。当你能够感受到骨骼如何支撑、
            肌肉如何拉伸、重心如何偏移时，你画出的人物才会真正"活"过来。
          </p>
        </div>

        {/* ================================================================
            SECTION 1: 人体比例
            ================================================================ */}
        <h2 className="lesson-section-title">一、人体比例</h2>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/human_proportions.png"
            alt="人体比例·八头身"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">人体比例 · 八头身法则：以头高为基准单位，标注关键骨骼标记点与比例关系</div>
        </div>

        <h3 className="lesson-subsection-title">1.1 七个半至八个头身的经典法则</h3>

        <p className="lesson-paragraph">
          <span className="term">头身比<span className="term-en">Head-to-Body Ratio</span></span>
          是人体比例中最基本的度量单位。以头部的高度（从头顶到下巴底部）作为一个基准单位，
          正常成年人的身高约为<b>7.5 个头高</b>。然而在艺术实践中，为了让人物看起来更加挺拔优美，
          画家们通常会使用<b>8 个头高</b>的理想化比例——这被称为
          <span className="term">理想化法则<span className="term-en">Ideal Canon</span></span>。
        </p>

        <p className="lesson-paragraph">
          在 8 头身的体系中，各标记点依次为：<b>第 1 个头</b>——头顶到下巴；<b>第 2 个头</b>——下巴到胸线（约在乳头连线处）；
          <b>第 3 个头</b>——胸线到肚脐；<b>第 4 个头</b>——肚脐到耻骨联合（身体正中点）；
          <b>第 5 个头</b>——耻骨到大腿中段；<b>第 6 个头</b>——大腿中段到膝盖下方；
          <b>第 7 个头</b>——膝下到小腿中段；<b>第 8 个头</b>——小腿中段到脚底。
          值得注意的是，<b>耻骨联合恰好位于全身高度的二分之一处</b>，这是最重要的比例锚点之一。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 实用提示</div>
          <p>
            一个简便的记忆方法：站立时手臂自然下垂，<b>指尖大约位于大腿中段</b>（约第 5 个头高处）；
            <b>肘关节大约位于腰线高度</b>（第 3 个头高处）；<b>两臂展开的距离约等于身高</b>（即"臂展 ≈ 身高"）。
            这些简单的对应关系能帮助你在速写中快速检验比例是否正确。
          </p>
        </div>

        <h3 className="lesson-subsection-title">1.2 历史上的人体法则</h3>

        <h4 className="lesson-h4">古埃及方格法</h4>
        <p className="lesson-paragraph">
          早在公元前 2500 年，古埃及艺术家就发展出了一套严格的
          <span className="term">方格比例系统<span className="term-en">Grid Canon</span></span>。
          他们在绘画表面划出方格，站立人物从脚底到发际线为 18 个格高。这套体系保持了惊人的一致性，
          横跨近三千年的埃及艺术史。它并非基于观察写实，而是服务于宗教和仪式的象征需要——
          人物以最"可辨识"的角度呈现（头部侧面、躯干正面、腿部侧面），
          即所谓的<span className="term">正面律<span className="term-en">Frontalism</span></span>。
        </p>

        <h4 className="lesson-h4">波利克里托斯与《法则》</h4>
        <p className="lesson-paragraph">
          公元前 5 世纪，古希腊雕塑家
          <span className="term">波利克里托斯<span className="term-en">Polykleitos</span></span>
          撰写了影响深远的理论著作《法则》（<em>Kanon</em>），并以雕塑《持矛者》（<em>Doryphoros</em>）
          作为其理论的实体范例。他提出人体的美来自各部分之间精确的数学比例关系——
          手指与手掌、手掌与前臂、前臂与上臂……每一层级都遵循和谐的比例。
          波利克里托斯同时也是<span className="term">对立平衡<span className="term-en">Contrapposto</span></span>
          的奠基者，这一概念我们将在第四节详细讨论。
        </p>

        <h4 className="lesson-h4">达·芬奇的《维特鲁威人》</h4>
        <p className="lesson-paragraph">
          <b>莱奥纳多·达·芬奇</b>（Leonardo da Vinci）约在 1490 年绘制了举世闻名的
          <span className="term">维特鲁威人<span className="term-en">Vitruvian Man</span></span>。
          这幅素描的灵感来源于古罗马建筑师维特鲁威（Vitruvius）的著作——维特鲁威认为，
          理想的人体可以同时内接于圆形和正方形。达·芬奇以精确的测量验证了这一理论，
          并在画面中展示了人体比例的完美数学关系：
        </p>

        <ul className="lesson-list">
          <li><b>臂展等于身高</b>——双臂平伸形成的宽度恰好等于身体的高度</li>
          <li><b>头顶到下巴 = 身高的 1/8</b></li>
          <li><b>下巴到乳头 = 身高的 1/8</b></li>
          <li><b>肩宽 = 身高的 1/4</b></li>
          <li><b>肘到指尖 = 身高的 1/4</b></li>
          <li><b>肘到腋窝 = 身高的 1/8</b></li>
          <li>人体的<b>中心点</b>（圆心）位于<b>肚脐</b></li>
          <li>正方形的底边在脚底、顶边在头顶；圆形以肚脐为圆心</li>
        </ul>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F2%2F22%2FDa_Vinci_Vitruve_Luc_Viatour.jpg%2F800px-Da_Vinci_Vitruve_Luc_Viatour.jpg"
            alt="达·芬奇《维特鲁威人》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">维特鲁威人 (Vitruvian Man)</div>
            <div className="artwork-meta">莱奥纳多·达·芬奇 · 约 1490 年 · 钢笔墨水 · 威尼斯学院美术馆</div>
            <div className="artwork-description">
              这幅素描是人体比例研究的巅峰之作。达·芬奇将人体同时内接于圆形和正方形，
              证明了维特鲁威关于人体与几何完美契合的理论。注意两组手臂和腿部的不同姿态——
              当手臂水平伸展时，人体恰好内接于正方形；当四肢张开时，人体内接于圆形。
              肚脐是圆的中心，而耻骨是正方形的中心。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">1.3 Loomis 与 Bridgman 比例体系</h3>

        <p className="lesson-paragraph">
          20 世纪的两位美术教育大师——<b>安德鲁·路米斯</b>（Andrew Loomis）和
          <b>乔治·布里奇曼</b>（George Bridgman）——各自发展了极具影响力的人体比例教学体系。
        </p>

        <p className="lesson-paragraph">
          <b>路米斯</b>在其经典著作《人体素描》（<em>Figure Drawing for All It's Worth</em>）中，
          系统化了 8 头身的理想比例体系，并将人体划分为简单的几何形体——头部为球体加楔形下巴，
          躯干为梯形加圆柱体组合，四肢为渐细的圆柱体。这种<b>"先简化，再添加细节"</b>的方法，
          至今仍是全球美术学院人体素描教学的基本范式。路米斯还特别强调了不同年龄段的头身比变化
          （见下文的比例差异部分）。
        </p>

        <p className="lesson-paragraph">
          <b>布里奇曼</b>则采用更加动态的方法。在其《构造解剖学》（<em>Constructive Anatomy</em>）中，
          他将人体视为一系列<b>穿插的方块与楔形体</b>——躯干不是一个整体，而是由胸廓方块和骨盆方块
          两个独立的体量通过腰部连接。这种理解方式特别有助于把握人体在扭转和运动中的三维形态关系。
          布里奇曼强调的是<b>结构性思维</b>：不要画"皮肤表面"，而要画"内部的建筑"。
        </p>

        <div className="lesson-quote">
          <p>"构造，而非轮廓——当你理解了人体内部的建筑结构，外部的形体自然会正确。"</p>
          <div className="lesson-quote-source">—— 乔治·布里奇曼 (George Bridgman)</div>
        </div>

        <h3 className="lesson-subsection-title">1.4 比例差异：性别与年龄</h3>

        <p className="lesson-paragraph">
          8 头身的理想比例主要适用于成年男性。在实际绘画中，<b>男性与女性</b>、
          <b>成人与儿童</b>的比例存在显著差异，理解这些差异是画出令人信服的人物的关键：
        </p>

        <p className="lesson-paragraph">
          <b>男女差异：</b>女性的典型比例约为<b>7-7.5 个头高</b>，肩膀较窄（约 2 个头宽），
          臀部较宽（接近 2 个头宽）；而男性肩膀更宽（约 2.5 个头宽），臀部较窄。
          女性的腰线位置略高于男性，四肢相对躯干的比例也略短。此外，女性身体的轮廓线
          更加柔和圆润，而男性轮廓更加方正有角度。
        </p>

        <p className="lesson-paragraph">
          <b>年龄差异：</b>儿童的头身比与成人完全不同。新生儿仅有<b>4 个头高</b>，
          头部占全身的四分之一——这就是为什么婴儿看起来"头大身小"。随着年龄增长，
          头身比逐渐增加：2 岁约 5 头身，6 岁约 6 头身，12 岁约 7 头身，
          到成年后达到 7.5-8 头身。儿童的四肢较短、躯干相对较长，身体中点位于肚脐以上。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>比例关系</th>
                <th>成年男性 (8头身)</th>
                <th>成年女性 (7.5头身)</th>
                <th>儿童 (6头身/约6岁)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>身体中点</td>
                <td>耻骨联合</td>
                <td>耻骨联合略上方</td>
                <td>肚脐附近</td>
              </tr>
              <tr>
                <td>肩宽</td>
                <td>约 2-2.5 个头宽</td>
                <td>约 1.5-2 个头宽</td>
                <td>约 1.5 个头宽</td>
              </tr>
              <tr>
                <td>臀宽</td>
                <td>约 1.5 个头宽</td>
                <td>约 2 个头宽</td>
                <td>与肩同宽</td>
              </tr>
              <tr>
                <td>臂展</td>
                <td>≈ 身高</td>
                <td>≈ 身高</td>
                <td>略小于身高</td>
              </tr>
              <tr>
                <td>手长</td>
                <td>≈ 脸长 (下巴到发际线)</td>
                <td>略小于脸长</td>
                <td>明显小于脸长</td>
              </tr>
              <tr>
                <td>脚长</td>
                <td>≈ 前臂长</td>
                <td>略小于前臂长</td>
                <td>相对身体更短</td>
              </tr>
              <tr>
                <td>腿部占比</td>
                <td>约身高的 1/2</td>
                <td>约身高的 1/2 弱</td>
                <td>不足身高的 1/2</td>
              </tr>
              <tr>
                <td>整体特征</td>
                <td>宽肩窄臀、肌肉明显</td>
                <td>窄肩宽臀、曲线柔和</td>
                <td>头大、四肢短、身体圆润</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="lesson-warning-box">
          <p>
            <b>常见错误：</b>初学者最常见的比例错误是把<b>头画得太大</b>（尤其是画成人时），
            以及把<b>手和脚画得太小</b>。另一个高频错误是将膝盖位置画得太低——
            实际上膝盖位于腿部的中点偏上位置，大约在第 6 个头高处。
            建议每次画人体前先用轻线标出主要的比例标记点再开始添加细节。
          </p>
        </div>

        {/* ================================================================
            SECTION 2: 骨骼系统概览
            ================================================================ */}
        <h2 className="lesson-section-title">二、骨骼系统概览</h2>

        <p className="lesson-paragraph">
          骨骼是人体的框架结构，它决定了身体的基本轮廓和运动可能性。对于画家而言，
          你不需要记住所有 206 块骨骼的名称，但必须了解那些<b>直接影响外部形态</b>的关键骨骼结构。
          可以这样理解：<b>骨骼决定了人体的"硬件架构"</b>——在哪里转折，在哪里突出，
          在哪些位置不会有柔软的变形。
        </p>

        <h3 className="lesson-subsection-title">2.1 关键骨骼结构</h3>

        <h4 className="lesson-h4">头骨 (Skull)</h4>
        <p className="lesson-paragraph">
          <span className="term">头骨<span className="term-en">Skull / Cranium</span></span>
          是一个由颅骨和面骨组成的复杂结构。对画家来说，最重要的是理解头骨的基本形态——
          它并非一个完美的球体，而更像是一个<b>侧面略扁的蛋形</b>，前方附加了面部结构。
          颅骨的体积约占头部的三分之二，面部仅占三分之一。眉弓、颧骨、下颌骨是面部最突出的
          骨性标志，它们决定了面部的基本形状和光影转折。
        </p>

        <h4 className="lesson-h4">脊柱 (Spine)</h4>
        <p className="lesson-paragraph">
          <span className="term">脊柱<span className="term-en">Spine / Vertebral Column</span></span>
          是人体的中轴线，但它绝不是一根笔直的柱子。从侧面看，健康的脊柱呈现优美的
          <b>S 形曲线</b>：颈椎段向前凸（颈曲），胸椎段向后凸（胸曲），
          腰椎段再次向前凸（腰曲），骶骨段向后凸。这条 S 曲线赋予了人体站立时的弹性和优雅——
          它也是画侧面人体时最关键的结构线之一。
        </p>

        <p className="lesson-paragraph">
          脊柱的 S 曲线直接影响了人体的姿态特征：<b>挺胸时腰曲加大、弯腰时胸曲增大、
          老年人因骨质疏松而胸曲过度（驼背）</b>。理解脊柱的曲线变化，
          是画出不同年龄、体态和情绪状态人物的基础。
        </p>

        <h4 className="lesson-h4">胸廓 (Ribcage)</h4>
        <p className="lesson-paragraph">
          <span className="term">胸廓<span className="term-en">Ribcage / Thorax</span></span>
          是由 12 对肋骨、胸骨和胸椎构成的笼状结构。它保护着心肺等重要器官，
          同时也是上半身形态的主要决定者。从正面看，胸廓呈上窄下宽的<b>蛋形</b>；
          从侧面看，它的前后厚度几乎与左右宽度相当。胸廓的底部边缘——即肋弓（<em>Costal Arch</em>）——
          在体表清晰可见，呈倒 V 字形，是判断躯干角度的重要标志。
        </p>

        <h4 className="lesson-h4">骨盆 (Pelvis)</h4>
        <p className="lesson-paragraph">
          <span className="term">骨盆<span className="term-en">Pelvis</span></span>
          是连接脊柱与下肢的枢纽，也是人体的"底座"。它由两块髋骨和一块骶骨组成，
          形成一个类似<b>蝴蝶形或碗形</b>的结构。男性骨盆较窄而深，女性骨盆较宽而浅——
          这是造成男女体型差异的根本骨骼原因。骨盆顶部的髂嵴（<em>Iliac Crest</em>）
          在体表清晰可触，是画腰臀分界的重要参照。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>核心概念——胸廓与骨盆的关系：</b>在布里奇曼的体系中，人体躯干可以简化为
            <b>两个方块</b>——上方的胸廓方块和下方的骨盆方块，由灵活的腰椎连接。
            当人体做出各种动作时，这两个方块会发生相对的倾斜、旋转和侧弯。
            掌握这个"双方块"模型，是理解躯干动态变化的关键。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.2 关节与运动范围</h3>

        <p className="lesson-paragraph">
          关节是骨骼之间的连接点，它们决定了身体各部分的运动可能性。
          不同类型的关节有不同的运动自由度：
        </p>

        <ul className="lesson-list">
          <li>
            <b>球窝关节</b>（<em>Ball-and-Socket Joint</em>）——如肩关节和髋关节，
            可以进行几乎所有方向的运动（前后、左右、旋转），活动范围最大
          </li>
          <li>
            <b>铰链关节</b>（<em>Hinge Joint</em>）——如肘关节和膝关节，
            只能在一个平面内做屈伸运动，像门的合页一样
          </li>
          <li>
            <b>车轴关节</b>（<em>Pivot Joint</em>）——如前臂的桡尺关节，
            允许前臂做旋转（旋前/旋后）运动，使手掌可以朝上或朝下
          </li>
          <li>
            <b>鞍状关节</b>（<em>Saddle Joint</em>）——如拇指根部的腕掌关节，
            允许拇指做出独特的对掌运动
          </li>
        </ul>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 画家必知的关节规则</div>
          <p>
            <b>肘部只能弯曲到约 145°</b>，不能反向弯曲；<b>膝盖只能弯曲到约 135°</b>，
            同样不能反向。如果你画的人物出现了关节"反关节"弯曲的情况，
            那一定是比例或结构出了问题。另一个常见错误是忽略<b>前臂的旋转</b>——
            当手掌朝下时，前臂的桡骨和尺骨交叉；当手掌朝上时，它们平行。
            这种交叉会改变前臂肌肉的外形轮廓。
          </p>
        </div>

        <h3 className="lesson-subsection-title">2.3 体表骨性标志</h3>

        <p className="lesson-paragraph">
          某些骨骼在皮肤表面清晰可见或可触摸到，这些被称为
          <span className="term">骨性标志<span className="term-en">Bony Landmarks</span></span>，
          是画家定位人体结构的"锚点"。最重要的骨性标志包括：
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>骨性标志</th>
                <th>英文名</th>
                <th>位置与特征</th>
                <th>绘画意义</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>锁骨</td>
                <td>Clavicle</td>
                <td>颈部到肩部的横向骨头</td>
                <td>定义肩部宽度与倾斜</td>
              </tr>
              <tr>
                <td>肩峰</td>
                <td>Acromion</td>
                <td>肩膀最高外侧突起</td>
                <td>肩宽的外端标记</td>
              </tr>
              <tr>
                <td>第七颈椎棘突</td>
                <td>C7 Spinous Process</td>
                <td>低头时颈后最突出的骨点</td>
                <td>定位背部中线上端</td>
              </tr>
              <tr>
                <td>肩胛骨内缘</td>
                <td>Medial Border of Scapula</td>
                <td>背部两侧翼状突起</td>
                <td>手臂动作时形态变化大</td>
              </tr>
              <tr>
                <td>髂嵴</td>
                <td>Iliac Crest</td>
                <td>腰部两侧骨盆上缘</td>
                <td>腰线与臀部的分界</td>
              </tr>
              <tr>
                <td>大转子</td>
                <td>Greater Trochanter</td>
                <td>大腿外侧上端突起</td>
                <td>确定臀部宽度与腿部起始</td>
              </tr>
              <tr>
                <td>膝盖骨</td>
                <td>Patella</td>
                <td>膝盖前方浮动骨</td>
                <td>定位腿部中间转折点</td>
              </tr>
              <tr>
                <td>内外踝</td>
                <td>Malleoli</td>
                <td>脚踝两侧突起（内高外低）</td>
                <td>定义脚踝形态与腿部结束</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ================================================================
            SECTION 3: 主要肌群
            ================================================================ */}
        <h2 className="lesson-section-title">三、主要肌群</h2>

        <p className="lesson-paragraph">
          如果说骨骼是人体的"硬件框架"，那么<b>肌肉就是覆盖其上的"软件外壳"</b>——
          它们决定了体表的隆起、凹陷、轮廓线的走向。画家不需要像医学生那样记住每一条肌肉的
          起止点和神经支配，但必须理解那些<b>直接塑造体表形态</b>的主要肌群。
        </p>

        <h3 className="lesson-subsection-title">3.1 躯干肌群</h3>

        <h4 className="lesson-h4">三角肌 (Deltoid)</h4>
        <p className="lesson-paragraph">
          <span className="term">三角肌<span className="term-en">Deltoid</span></span>
          覆盖肩关节，形成肩膀的圆润外形。它分为前束、中束、后束三部分，
          从锁骨、肩峰和肩胛冈起始，汇聚附着于上臂外侧的三角肌粗隆。
          三角肌是决定肩部宽度和立体感的关键肌肉——<b>肌肉发达的人物，
          三角肌呈现饱满的倒三角形</b>；纤细的人物则肩部轮廓更加平直。
        </p>

        <h4 className="lesson-h4">胸大肌 (Pectoralis Major)</h4>
        <p className="lesson-paragraph">
          <span className="term">胸大肌<span className="term-en">Pectoralis Major</span></span>
          是胸部最大的扇形肌肉，从胸骨和锁骨起始，汇聚附着于上臂。
          它在男性体表形成明显的方形胸肌轮廓。当手臂抬起时，胸大肌被拉伸，
          下缘的轮廓线会发生明显变化——这种变化是检验人体素描是否理解结构的关键细节。
          女性的胸大肌被乳房组织覆盖，外形差异很大，但底层的肌肉走向对乳房的形态仍有影响。
        </p>

        <h4 className="lesson-h4">腹直肌 (Rectus Abdominis)</h4>
        <p className="lesson-paragraph">
          <span className="term">腹直肌<span className="term-en">Rectus Abdominis</span></span>
          是"六块腹肌"的本体，从耻骨延伸到肋弓，被数条腱划（<em>Tendinous Intersections</em>）
          分隔成若干块。需要注意的是：腹直肌的分块并不完全对称，这种不对称性在很多健美运动员
          和雕塑中都能观察到。腹直肌的两侧是<b>腹外斜肌</b>（<em>External Oblique</em>），
          它们从肋骨下缘斜向骨盆，形成腰部两侧的肌肉轮廓。
        </p>

        <h4 className="lesson-h4">背阔肌 (Latissimus Dorsi)</h4>
        <p className="lesson-paragraph">
          <span className="term">背阔肌<span className="term-en">Latissimus Dorsi</span></span>
          是人体最大的扁平肌肉，从脊柱中下段和骨盆后方起始，向外上方汇聚，
          穿过腋下附着于上臂内侧。它决定了背部的"倒三角"外形，
          尤其在<b>双手上举或拉伸</b>的动作中最为显著。在侧面观察时，
          背阔肌在腋下形成的厚度是前方胸大肌的对应结构。
        </p>

        <h3 className="lesson-subsection-title">3.2 上肢肌群</h3>

        <p className="lesson-paragraph">
          手臂的外形主要由以下几组肌肉决定：
        </p>

        <ul className="lesson-list">
          <li>
            <b>肱二头肌</b>（<em>Biceps Brachii</em>）——上臂前方，弯曲手肘时隆起，
            形成经典的"鼓起的二头肌"形态
          </li>
          <li>
            <b>肱三头肌</b>（<em>Triceps Brachii</em>）——上臂后方，面积实际上比二头肌更大，
            有三个头（长头、外侧头、内侧头），手臂伸直时在肘部上方形成明显的体积
          </li>
          <li>
            <b>前臂屈肌群</b>（<em>Forearm Flexors</em>）——前臂内侧（掌侧），
            负责弯曲手腕和手指，从肘关节内侧（内上髁）起始向下延伸
          </li>
          <li>
            <b>前臂伸肌群</b>（<em>Forearm Extensors</em>）——前臂外侧（背侧），
            负责伸展手腕和手指，从肘关节外侧（外上髁）起始
          </li>
        </ul>

        <p className="lesson-paragraph">
          <b>重要的形态规律：</b>上臂最宽的横截面在中段偏上（二头肌与三角肌的交界处），
          向下逐渐变窄直到肘部。前臂最粗的部分在上三分之一处，然后向手腕方向逐渐细窄。
          这种<b>上粗下细的锥形</b>是四肢的共同特征——忽略这一规律会使手臂看起来像僵硬的圆柱体。
        </p>

        <h3 className="lesson-subsection-title">3.3 下肢肌群</h3>

        <ul className="lesson-list">
          <li>
            <b>股四头肌</b>（<em>Quadriceps Femoris</em>）——大腿前方最大的肌群，
            由四块肌肉组成，负责伸展膝盖。从正面看，它形成大腿前方饱满的隆起，
            下端收束于膝盖骨上方
          </li>
          <li>
            <b>腘绳肌群</b>（<em>Hamstrings</em>）——大腿后方，由三块肌肉组成，
            负责弯曲膝盖。膝盖后方（腘窝）两侧可以看到它们的肌腱
          </li>
          <li>
            <b>腓肠肌</b>（<em>Gastrocnemius</em>）——小腿后方最显眼的肌肉，
            也就是"小腿肚"。它有内侧头和外侧头两个突起，<b>内侧头更低、更饱满</b>，
            这种不对称性在侧面观察时尤为重要
          </li>
          <li>
            <b>胫骨前肌</b>（<em>Tibialis Anterior</em>）——小腿前外侧的长条形肌肉，
            与胫骨的锐利前缘形成小腿正面"一硬一软"的对比
          </li>
        </ul>

        <h3 className="lesson-subsection-title">3.4 肌肉如何塑造体表形态</h3>

        <p className="lesson-paragraph">
          理解肌肉的关键不在于死记名称，而在于观察<b>肌肉在不同状态下如何改变体表形态</b>。
          当一块肌肉<b>收缩</b>（发力）时，它会变短变粗，体表相应隆起；
          当它<b>拉伸</b>（放松）时，变长变平，轮廓变得柔和。对应的拮抗肌则呈现相反状态——
          例如，当肱二头肌收缩（弯曲手肘）时，肱三头肌被拉长；反之亦然。
        </p>

        <p className="lesson-paragraph">
          一个极其重要的视觉规律是：<b>肌肉之间的"沟"和"界限"</b>在瘦削或肌肉发达的身体上
          比在脂肪层较厚的身体上更加明显。画家需要根据人物的体型来调整肌肉细节的可见程度——
          过度强调肌肉轮廓会使正常体型的人物看起来像健美运动员，
          而完全忽略肌肉结构则会使人物看起来像充了气的橡皮人偶。
        </p>

        <h3 className="lesson-subsection-title">3.5 米开朗基罗的解剖学造诣</h3>

        <p className="lesson-paragraph">
          在人体解剖学与艺术的结合方面，没有人能超越
          <b>米开朗基罗·布奥纳罗蒂</b>（Michelangelo Buonarroti, 1475-1564）。
          他从十几岁起就在佛罗伦萨的圣灵教堂太平间进行尸体解剖研究，
          积累了远超同时代画家的解剖学知识。这种深厚的解剖功底，
          使他的人物具有一种无与伦比的<b>力量感和生命力</b>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fa%2Fa0%2F%2527David%2527_by_Michelangelo_Fir_JBU013.jpg%2F800px-%2527David%2527_by_Michelangelo_Fir_JBU013.jpg"
            alt="米开朗基罗《大卫》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">大卫 (David)</div>
            <div className="artwork-meta">米开朗基罗 · 1501-1504 · 大理石 · 高 5.17 米 · 佛罗伦萨学院美术馆</div>
            <div className="artwork-description">
              《大卫》展示了米开朗基罗对人体解剖学的精湛理解。注意手部过大的比例处理——
              这是米开朗基罗有意为之的夸张，强调了即将投石的力量感。
              躯干的肌肉在对立平衡（contrapposto）姿态下呈现出自然的张弛对比：
              承重腿一侧的腹外斜肌收缩压缩，非承重腿一侧则舒展拉长。
              颈部的胸锁乳突肌、腹部的腹直肌和腹外斜肌、手臂的静脉走向，
              每一处解剖细节都经过精确推敲。
            </div>
          </div>
        </div>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F5%2F5b%2FMichelangelo_-_Creation_of_Adam_%2528cropped%2529.jpg%2F1280px-Michelangelo_-_Creation_of_Adam_%2528cropped%2529.jpg"
            alt="米开朗基罗《创造亚当》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">创造亚当 (The Creation of Adam)</div>
            <div className="artwork-meta">米开朗基罗 · 1508-1512 · 湿壁画 · 梵蒂冈西斯廷礼拜堂</div>
            <div className="artwork-description">
              西斯廷天顶画中最著名的一幕。亚当的身体以斜倚的姿态展现，
              呈现出一种慵懒而优美的 S 形曲线。即使在这样放松的姿态中，
              米开朗基罗仍然精确地描绘了每一组肌肉的走向和体积关系——
              从三角肌到胸大肌、从腹直肌到股四头肌。上帝与亚当即将触碰的两只手
              成为了整个西方艺术史上最具象征意义的图像之一。
            </div>
          </div>
        </div>

        <div className="lesson-quote">
          <p>"我在大理石中看到了被囚禁的天使，于是我不停地雕琢，直到将他释放。"</p>
          <div className="lesson-quote-source">—— 米开朗基罗 (Michelangelo)</div>
        </div>

        {/* ================================================================
            SECTION 4: 重心与平衡
            ================================================================ */}
        <h2 className="lesson-section-title">四、重心与平衡</h2>

        <p className="lesson-paragraph">
          一个人物形象是否令人信服，很大程度上取决于它是否有正确的
          <span className="term">重心<span className="term-en">Center of Gravity</span></span>
          和<span className="term">平衡<span className="term-en">Balance</span></span>。
          即使比例和解剖都没有错误，如果重心处理不当，人物也会看起来像是要摔倒——
          这种"不安定感"会立刻让观者感到违和。
        </p>

        <h3 className="lesson-subsection-title">4.1 铅垂线法则</h3>

        <p className="lesson-paragraph">
          判断站立人物平衡性的最简单方法是使用
          <span className="term">铅垂线<span className="term-en">Plumb Line</span></span>。
          从站立人物的<b>颈窝</b>（两锁骨之间的凹陷处，又称胸骨上窝）垂直向下画一条直线，
          这条线应该落在<b>承重脚的脚跟附近</b>（单脚承重时）或<b>两脚之间</b>（双脚均匀承重时）。
          如果铅垂线落在支撑面之外，人物就处于失衡状态——除非你要表达的正是奔跑、跳跃或倒下的瞬间。
        </p>

        <p className="lesson-paragraph">
          <b>实际操作：</b>在画速写时，你可以在纸上先轻轻画一条垂直的铅垂线，
          然后围绕这条线来构建人物的姿态。这条线不一定出现在最终画面中，
          但它是确保人物看起来"站得稳"的隐形骨架。当人物背着重物、扛着包或弯腰时，
          身体会自动调整姿态使重心保持在支撑面上方——画家需要捕捉这种微妙的补偿动作。
        </p>

        <h3 className="lesson-subsection-title">4.2 对立平衡 (Contrapposto)</h3>

        <p className="lesson-paragraph">
          <span className="term">对立平衡<span className="term-en">Contrapposto</span></span>
          是西方人体艺术中最优美、最重要的姿态概念之一。这个意大利语词汇字面意思是"对立的"，
          指的是人体在单腿承重时产生的一系列连锁反应：
        </p>

        <ol className="lesson-list">
          <li>一条腿承重（站立腿），另一条腿放松（游离腿）</li>
          <li>承重侧的臀部<b>抬高</b>，非承重侧臀部<b>下降</b>——骨盆向承重侧倾斜</li>
          <li>为了保持平衡，肩膀<b>向相反方向倾斜</b>——承重侧肩膀下降，非承重侧肩膀抬高</li>
          <li>脊柱因此呈现出优美的<b>S 形曲线</b></li>
          <li>承重侧的躯干肌肉被<b>压缩</b>，非承重侧被<b>拉伸</b></li>
        </ol>

        <p className="lesson-paragraph">
          Contrapposto 的发现是古希腊艺术从僵硬的古风时期（<em>Archaic</em>）
          过渡到生动的古典时期（<em>Classical</em>）的标志性转折。在公元前 5 世纪之前，
          希腊雕塑中的人物都以正面对称、双腿并拢的僵硬姿态站立（所谓的 <em>Kouros</em> 式）。
          波利克里托斯通过《持矛者》首次系统地展示了 contrapposto 的力量——
          人物不再是一尊对称的柱子，而成为了充满生命感的有机体。
        </p>

        <p className="lesson-paragraph">
          这一发现在文艺复兴时期被重新发扬光大。米开朗基罗的《大卫》、
          多纳泰罗的青铜《大卫》、波提切利的《维纳斯的诞生》中的维纳斯——
          这些杰作都以不同方式运用了 contrapposto。到了巴洛克时期，
          贝尼尼将 contrapposto 推向极致，他的雕塑中人体扭转的幅度和动态感远超文艺复兴。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>如何在速写中应用 contrapposto：</b>当你画站立人物时，先确定哪条腿是承重腿，
            然后画出骨盆的倾斜方向。接着画出反向倾斜的肩线。最后用一条 S 形的线连接肩线中点和骨盆中点——
            这就是脊柱的大致走向。这个简单的步骤就能让你的人物立刻从"僵尸站姿"变成自然优美的站姿。
          </p>
        </div>

        <h3 className="lesson-subsection-title">4.3 稳定姿态与动态姿态</h3>

        <p className="lesson-paragraph">
          根据重心与支撑面的关系，人体姿态可以分为<b>稳定姿态</b>和<b>动态姿态</b>两大类：
        </p>

        <p className="lesson-paragraph">
          <b>稳定姿态</b>（<em>Stable Pose</em>）：重心位于支撑面（两脚之间的区域）正上方。
          双脚分开站立、盘腿而坐、双手撑地等都属于稳定姿态。稳定姿态传达出平静、力量、庄严的感觉。
        </p>

        <p className="lesson-paragraph">
          <b>动态姿态</b>（<em>Dynamic Pose</em>）：重心即将或已经偏离支撑面。
          跑步、跳跃、舞蹈、倾倒等都属于动态姿态。在这些姿态中，
          身体处于一种"受控的失衡"状态——正是这种即将失衡又被下一步动作"接住"的瞬间感，
          赋予了动态人物以能量和生命力。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 动态感的秘密</div>
          <p>
            想要画出充满动态感的人物，关键不在于让四肢做出夸张的姿态，
            而在于让<b>重心偏离支撑面</b>。一个微微前倾的站姿就比一个两脚稳稳站立的人物
            更有"即将行动"的能量感。德加笔下的芭蕾舞者之所以充满动感，
            正是因为她们的身体总是处于精心控制的"失衡"之中。
          </p>
        </div>

        {/* ================================================================
            SECTION 5: 动态线与姿态速写
            ================================================================ */}
        <h2 className="lesson-section-title">五、动态线与姿态速写</h2>

        <h3 className="lesson-subsection-title">5.1 什么是姿态速写？</h3>

        <p className="lesson-paragraph">
          <span className="term">姿态速写<span className="term-en">Gesture Drawing</span></span>
          是一种快速捕捉人体动态和能量的绘画练习。与精细的解剖素描不同，
          姿态速写的目标不是画出准确的肌肉轮廓或精确的比例关系，
          而是要在<b>极短的时间内</b>（通常 30 秒到 5 分钟）捕捉到人体姿态的
          <b>整体节奏、能量流动和情感态势</b>。
        </p>

        <p className="lesson-paragraph">
          姿态速写可以说是人体绘画中最基础也最重要的训练。每一幅精细的人体作品，
          都应该从一个好的姿态速写开始——它就像建筑的地基，如果姿态的能量和节奏对了，
          后续添加解剖细节和光影就会水到渠成；反之，如果姿态僵硬死板，
          再精确的解剖知识也无法拯救这幅画。
        </p>

        <div className="lesson-quote">
          <p>"不是肌肉、不是骨骼——是运动。你要画的是运动本身。"</p>
          <div className="lesson-quote-source">—— 基蒙·尼克莱代斯 (Kimon Nicolaïdes)，《自然的绘画方式》</div>
        </div>

        <h3 className="lesson-subsection-title">5.2 动态线 (Line of Action)</h3>

        <p className="lesson-paragraph">
          <span className="term">动态线<span className="term-en">Line of Action</span></span>
          是姿态速写的核心概念。它是一条贯穿人体的想象曲线，从头顶沿着脊柱方向延伸到承重脚，
          捕捉了整个姿态的<b>主要运动趋势</b>。动态线不是解剖上的真实结构，
          而是一种<b>感知到的能量流动方向</b>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/gesture_action_line.png"
            alt="动态线与重心"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">动态线与重心：一条贯穿全身的主导曲线决定了人物的运动趋势（动态线），而垂直落下的重心线决定了姿态的平衡</div>
        </div>

        <p className="lesson-paragraph">
          好的动态线有几个特征：<b>简洁</b>（通常只是一条 C 形或 S 形曲线）、
          <b>流畅</b>（没有突兀的转折）、<b>富有张力</b>（弯曲程度反映了姿态的动态强度）。
          直线型的动态线暗示僵硬和紧张；弯曲的动态线暗示柔软和活力；
          扭转的 S 形动态线则暗示复杂的三维运动。
        </p>

        <p className="lesson-paragraph">
          画动态线的步骤极其简单：<b>观察模特的整体姿态——找到主要的运动方向——
          一笔画下这条线</b>。不要犹豫，不要修改，用身体的直觉去感受而不是用大脑去分析。
          动态线应该是你在画面上留下的<b>第一笔</b>，整个人物的结构都将围绕这条线展开。
        </p>

        <h3 className="lesson-subsection-title">5.3 计时姿态练习</h3>

        <h4 className="lesson-h4">30 秒速写</h4>
        <p className="lesson-paragraph">
          30 秒的速写几乎只允许你画出<b>一条动态线加上最简单的体块暗示</b>。
          这是训练直觉反应的极佳方式——你必须在一瞬间抓住整个姿态的精髓，
          没有时间纠结于任何细节。很多经验丰富的画家仍然坚持做 30 秒速写热身，
          因为它能最有效地训练"整体观察"的能力。
        </p>

        <h4 className="lesson-h4">1-2 分钟速写</h4>
        <p className="lesson-paragraph">
          在一到两分钟内，你可以在动态线的基础上添加<b>躯干的体块</b>（胸廓和骨盆的大致形状）、
          <b>四肢的方向和比例</b>，以及<b>头部的位置和朝向</b>。这个时间段的练习
          训练的是在姿态和结构之间找到平衡——你必须同时关注整体的动态和基本的比例。
        </p>

        <h4 className="lesson-h4">5 分钟速写</h4>
        <p className="lesson-paragraph">
          五分钟足以在正确的姿态基础上添加一些<b>解剖暗示</b>——主要肌群的大致体积、
          关节的位置、甚至一些简单的光影。但即使时间更充裕，也要始终<b>保持姿态速写的精神</b>：
          流畅、果断、整体优先于局部。五分钟速写是从纯粹的姿态向细节素描过渡的桥梁。
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>时长</th>
                <th>目标</th>
                <th>应画内容</th>
                <th>训练重点</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>30 秒</td>
                <td>捕捉能量</td>
                <td>动态线 + 体块暗示</td>
                <td>直觉反应、整体感知</td>
              </tr>
              <tr>
                <td>1-2 分钟</td>
                <td>建立结构</td>
                <td>动态线 + 躯干/四肢体块 + 头部</td>
                <td>姿态与比例的平衡</td>
              </tr>
              <tr>
                <td>5 分钟</td>
                <td>暗示解剖</td>
                <td>上述 + 主要肌群/关节/简单光影</td>
                <td>从姿态到结构的过渡</td>
              </tr>
              <tr>
                <td>10-20 分钟</td>
                <td>深入细节</td>
                <td>完整的人体素描</td>
                <td>解剖准确性与表现力</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">5.4 姿态速写的关键技巧</h3>

        <ol className="lesson-list">
          <li>
            <b>从核心开始：</b>永远从躯干（胸廓-腰-骨盆）开始画，而不是从头或脚开始。
            躯干是人体的核心，它的朝向和扭转决定了整个姿态的性格
          </li>
          <li>
            <b>夸张曲线：</b>如果模特的身体有 10° 的倾斜，你可以在速写中画成 15° 甚至 20°。
            适度的夸张会让姿态更加生动有力，而平淡的忠实还原反而会显得呆板
          </li>
          <li>
            <b>追求流动，而非细节：</b>线条应该是流畅的、连续的，像水流一样从一个身体部位
            流向下一个。避免短促的碎线条和反复描画的轮廓
          </li>
          <li>
            <b>画"穿过"身体：</b>不要只画可见的轮廓线，而要感受线条如何在身体内部流动和穿越。
            一条从左肩经过胸口流向右臀的线，比分别画左肩和右臀的轮廓更能传达身体的连贯性
          </li>
          <li>
            <b>用整只手臂画：</b>姿态速写应该动用肩膀和整只手臂的运动，而不是只靠手腕和手指。
            大幅度的手臂运动能产生更加流畅有力的线条
          </li>
        </ol>

        <h3 className="lesson-subsection-title">5.5 节奏与韵律</h3>

        <p className="lesson-paragraph">
          <span className="term">节奏<span className="term-en">Rhythm</span></span>
          是姿态速写中一个进阶但极其重要的概念。人体并不是一系列孤立部件的简单组装，
          而是由<b>一连串流畅的曲线相互交织</b>而成的整体。这些曲线在身体的不同部位
          交替出现凸面和凹面，就像音乐中的节拍一样产生韵律感。
        </p>

        <p className="lesson-paragraph">
          例如，从正面观察一条站立的腿：外侧轮廓从大腿外侧的凸线流到膝盖外侧的凹线，
          再到小腿肚外侧的凸线，最后到脚踝的凹线——凸、凹、凸、凹，交替出现。
          内侧轮廓则正好相反。这种<b>凸凹交替的节奏</b>赋予了人体轮廓以生命力和动感。
          当你在速写中有意识地捕捉这种节奏时，你的线条会自然而然地变得更加优美和生动。
        </p>

        <div className="lesson-warning-box">
          <p>
            <b>初学者常见陷阱：</b>不要被"快速"二字迷惑而草率对待姿态速写。
            30 秒的速写虽然看起来简单，但它要求极高的观察力和表现力。
            很多初学者在做速写练习时会不自觉地"慢下来描细节"——
            如果你发现自己在 30 秒速写中还在画手指或五官，说明你还没有学会"看到整体"。
            始终记住：<b>姿态速写不是缩水版的精细素描</b>，它是一种完全不同的观察和表达方式。
          </p>
        </div>

        {/* ================================================================
            SECTION 6: 手部与面部
            ================================================================ */}
        <h2 className="lesson-section-title">六、手部与面部</h2>

        <p className="lesson-paragraph">
          手和脸是人体中最难画、也最具表现力的两个部位。它们面积虽小，
          但承载着丰富的情感信息和角色特征。一双握紧的拳头传达愤怒，
          一张微微上扬的嘴角暗示狡黠——<b>手和脸是人物"说话"的器官</b>。
        </p>

        <h3 className="lesson-subsection-title">6.1 手部比例与结构</h3>

        <p className="lesson-paragraph">
          手部的基本比例关系：<b>手掌的长度约等于手指的长度</b>（从手腕到指根 ≈ 从指根到指尖）。
          中指最长，无名指与食指约等长（无名指略长），小指指尖约在无名指末节关节的高度。
          <b>拇指</b>是手部最特殊的部分——它的根部连接于手掌的侧面而非上缘，
          当拇指自然伸展时，指尖大约到达食指第一节的中部。
        </p>

        <p className="lesson-paragraph">
          理解手部结构的关键是认识到它包含<b>三个功能区域</b>：
        </p>

        <ul className="lesson-list">
          <li>
            <b>手掌</b>——由掌骨构成的扁平方块，正面凹陷（形成握持空间），背面微凸。
            可以简化为一个<b>略呈梯形的扁平体块</b>
          </li>
          <li>
            <b>手指</b>——四根手指从手掌上缘发出，各有三个关节（指掌关节、近端指间关节、远端指间关节）。
            从侧面看，手指呈渐细的锥形，每一节都比上一节略短
          </li>
          <li>
            <b>拇指</b>——从手掌侧面的鱼际肌群（Thenar Eminence）发出，
            只有两个关节，活动范围最大。拇指的运动平面与其他四指不同——
            它可以做出"对掌"（opposing）动作与其他手指对捏
          </li>
        </ul>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 手部速画技巧</div>
          <p>
            画手部时，先将手掌简化为一个<b>扁平的五边形或梯形</b>体块，
            再从上缘添加手指的方向线，最后加上拇指。不要一开始就画单根手指——
            先画出整个手的"大形"，确认比例和角度正确后再细化。
            另一个实用方法是：<b>将四根手指视为一个整体</b>（"手套"形），
            先画这个整体的形状，再在需要时分出单根手指。
          </p>
        </div>

        <h3 className="lesson-subsection-title">6.2 常见手部姿态</h3>

        <p className="lesson-paragraph">
          手部可以做出无穷无尽的姿态，但有几种基本姿态是最常见也最值得练习的：
        </p>

        <ul className="lesson-list">
          <li><b>自然放松</b>——手指微微弯曲，拇指轻靠食指侧面，这是最自然也最常见的手部状态</li>
          <li><b>握拳</b>——四指卷入掌心，拇指压在食指和中指外侧。注意握拳时指节会形成一排突出的"山峰"</li>
          <li><b>指向</b>——食指伸出，其余三指弯曲，拇指通常压在中指侧面</li>
          <li><b>张开</b>——五指完全伸展张开，手掌面积最大化。注意手指之间并非等距分布</li>
          <li><b>握持</b>——手指环绕某个物体（杯子、画笔等），手指的弯曲弧度随物体形状而变化</li>
        </ul>

        <h3 className="lesson-subsection-title">6.3 面部比例：三庭五眼</h3>

        <p className="lesson-paragraph">
          面部比例中最经典的法则是
          <span className="term">三庭<span className="term-en">Rule of Thirds</span></span>：
          从正面看，面部可以被两条水平线等分为三个区域——<b>发际线到眉弓</b>（上庭）、
          <b>眉弓到鼻底</b>（中庭）、<b>鼻底到下巴</b>（下庭）。
          这三个区域在理想比例中高度大致相等。
        </p>

        <p className="lesson-paragraph">
          在宽度方向上，中国古代相术提出了
          <span className="term">五眼<span className="term-en">Five-Eye Width</span></span>
          的概念：面部的宽度等于五个眼睛的宽度。两眼之间的距离恰好等于一个眼睛的宽度。
          虽然现实中个体差异很大，但"三庭五眼"作为一个理想化的起始参照仍然非常有用。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="/images/face_proportions.png"
            alt="三庭五眼面部比例"
            className="artwork-img"
            loading="lazy"
          />
          <div className="artwork-caption">三庭五眼：面部纵向三等分（发际线-眉-鼻底-下巴），横向宽度等于五个眼宽</div>
        </div>

        <h4 className="lesson-h4">五官定位详解</h4>
        <ul className="lesson-list">
          <li>
            <b>眼睛</b>——位于头部高度的<b>正中间</b>（注意：是整个头部的中线，不是面部的中线）。
            初学者最常犯的错误就是把眼睛画得太高——因为下意识地忽略了头顶到发际线这段头发覆盖的颅骨
          </li>
          <li>
            <b>鼻子</b>——鼻底位于眼线到下巴之间的中点。鼻翼的宽度约等于两眼内眼角之间的距离
          </li>
          <li>
            <b>嘴巴</b>——嘴缝线位于鼻底到下巴之间的上三分之一处。嘴角与瞳孔垂线大致对齐
          </li>
          <li>
            <b>耳朵</b>——从侧面看，耳朵的顶部大约与眉弓齐平，底部与鼻底齐平。
            耳朵位于头部侧面的后半部分
          </li>
          <li>
            <b>头发与发际线</b>——发际线位于头顶到眉弓之间的约三分之二处。
            不同的发际线形状（方形、圆形、M 形、美人尖）是区分人物特征的重要元素
          </li>
        </ul>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>面部标志</th>
                <th>垂直位置</th>
                <th>水平位置</th>
                <th>常见错误</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>眼睛</td>
                <td>头高中线</td>
                <td>面部五等分的第2和第4格</td>
                <td>画得太高（忽视颅骨体积）</td>
              </tr>
              <tr>
                <td>鼻底</td>
                <td>眼线到下巴的中点</td>
                <td>面部中心</td>
                <td>鼻子画得太长或太短</td>
              </tr>
              <tr>
                <td>嘴缝</td>
                <td>鼻底到下巴的上1/3处</td>
                <td>与瞳孔垂线之间</td>
                <td>嘴巴画得太低</td>
              </tr>
              <tr>
                <td>耳朵</td>
                <td>眉弓到鼻底之间</td>
                <td>头部后半侧面</td>
                <td>画得太小或位置太前</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="lesson-subsection-title">6.4 布里奇曼的构造法</h3>

        <p className="lesson-paragraph">
          布里奇曼对手和面部的处理方式与他处理全身的方式一致——<b>用方块和楔形体来构造</b>。
          他将头部视为一个<b>球形颅骨加上楔形的面部结构</b>：球体是基底，
          面部像一个"面具"附加在球体的前下方。这个面部楔形从眉弓到下巴呈楔形收窄，
          侧面由颧骨的平面和下颌角的平面构成。
        </p>

        <p className="lesson-paragraph">
          对于手部，布里奇曼强调将每一个关节都视为<b>方块的转折面</b>。
          手指不是圆柱体，而是有明确上面、侧面和底面的<b>方棱柱</b>，
          每个关节处发生角度变化。这种"方块化"的思维方式看似简单粗暴，
          但它能有效解决初学者常见的"面条手指"和"橡皮脸"问题——
          因为它迫使你去思考三维形体的转折和透视关系，而不是简单地画轮廓线。
        </p>

        {/* ================================================================
            SECTION 7: 人体大师赏析
            ================================================================ */}
        <h2 className="lesson-section-title">七、人体大师赏析</h2>

        <p className="lesson-paragraph">
          人体绘画的历史就是一部风格与观念的变迁史。不同时代、不同文化的艺术家
          以截然不同的方式诠释人体，从理想化的完美到表现主义的扭曲，
          从严谨的解剖到写意的墨痕——每一种方式都揭示了人体作为绘画题材的无穷可能性。
        </p>

        <h3 className="lesson-subsection-title">7.1 米开朗基罗——肌肉的理想主义</h3>

        <p className="lesson-paragraph">
          我们已经在前文讨论了米开朗基罗的解剖学造诣。在此补充的是他的<b>艺术哲学</b>——
          米开朗基罗并非简单地"照搬解剖学"，而是将人体推向一种超越现实的<b>理想化状态</b>。
          他的人物无论男女老幼，都拥有极其发达的肌肉组织和充沛的力量感。
          西斯廷天顶画中的女先知和女预言者同样拥有运动员般的体格——
          这是米开朗基罗将人体作为表达<b>精神力量和神圣能量</b>的载体。
          对他而言，完美的肉体是灵魂崇高的外在显现。
        </p>

        <h3 className="lesson-subsection-title">7.2 德加——捕捉运动的瞬间</h3>

        <p className="lesson-paragraph">
          <b>埃德加·德加</b>（Edgar Degas, 1834-1917）以其对芭蕾舞者、浴女和赛马的描绘闻名。
          与米开朗基罗的英雄主义风格截然不同，德加关注的是<b>日常生活中的人体动态</b>——
          舞者在后台伸展、浴女弯腰擦背、洗衣女工弓着腰劳作。
        </p>

        <p className="lesson-paragraph">
          德加的革命性在于他的<b>构图和视角</b>。受日本浮世绘和新兴摄影技术的影响，
          他采用大胆的裁切、偏离中心的构图和俯瞰/仰视等非传统视角。
          他的人物经常被画布边缘"截断"，仿佛是用相机抓拍到的一个随机瞬间。
          这种手法赋予了画面以强烈的<b>即时感和现场感</b>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F4a%2FEdgar_Degas_-_The_Star_-_Google_Art_Project.jpg%2F800px-Edgar_Degas_-_The_Star_-_Google_Art_Project.jpg"
            alt="德加《舞台上的舞者》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">舞台上的舞者 (L'Étoile / The Star)</div>
            <div className="artwork-meta">埃德加·德加 · 约 1878 · 粉彩 · 奥赛博物馆</div>
            <div className="artwork-description">
              这幅粉彩画展示了德加捕捉运动瞬间的天才能力。舞者以单脚着地的不稳定姿态
              呈现在舞台灯光下，身体的重心略微偏离支撑面，裙纱在旋转的惯性下飘散。
              俯瞰的视角让观者仿佛从包厢向下注视，背景中的其他舞者被画面边缘裁切——
              这种瞬间抓拍式的构图打破了传统绘画中央对称的构图范式。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">7.3 席勒——扭曲的表现主义</h3>

        <p className="lesson-paragraph">
          <b>埃贡·席勒</b>（Egon Schiele, 1890-1918）是奥地利表现主义的代表人物。
          他的人体绘画是对古典理想美的彻底颠覆——人物身体被刻意拉长、扭曲，
          关节突出如枯枝，皮肤呈现病态的灰绿色调，姿态充满紧张和不安。
        </p>

        <p className="lesson-paragraph">
          席勒的线条是<b>锐利而痉挛的</b>，与德加的流畅优美形成鲜明对比。
          他笔下的人体不再是美的载体，而是<b>焦虑、欲望和孤独的容器</b>。
          手指像爪子一样张开，脊柱以不自然的角度弯折，眼睛空洞地凝视观者。
          然而，正是这种"丑陋"中蕴含着巨大的表现力——席勒证明了人体绘画不必服务于美，
          它同样可以服务于<b>真实的情感表达</b>。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F5%2F55%2FEgon_Schiele_-_Self-Portrait_with_Physalis_-_Google_Art_Project.jpg%2F800px-Egon_Schiele_-_Self-Portrait_with_Physalis_-_Google_Art_Project.jpg"
            alt="席勒《手持酸浆果的自画像》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">手持酸浆果的自画像 (Self-Portrait with Physalis)</div>
            <div className="artwork-meta">埃贡·席勒 · 1912 · 油画与不透明水彩 · 利奥波德博物馆</div>
            <div className="artwork-description">
              席勒的自画像展示了他独特的人体表现方式。人物的身体以扭曲而紧张的姿态呈现，
              手指夸张地张开，瘦削的体型被进一步拉长，轮廓线锐利而断续。
              与古典人体艺术追求和谐与理想化不同，席勒用人体来传达内心的焦虑与不安。
              注意他如何使用粗犷的轮廓线和不自然的色彩来打破传统的人体美学范式。
            </div>
          </div>
        </div>

        <h3 className="lesson-subsection-title">7.4 罗丹素描——流动的姿态</h3>

        <p className="lesson-paragraph">
          <b>奥古斯特·罗丹</b>（Auguste Rodin, 1840-1917）虽然以雕塑闻名于世，
          但他留下了数千幅速写和水彩人体素描，这些作品展示了另一种
          捕捉人体动态的卓越方式。罗丹的素描有一个著名的特点：
          <b>他在画的时候几乎不看纸面，而是将全部注意力集中在模特身上</b>。
        </p>

        <p className="lesson-paragraph">
          这种方法产生了一种独特的线条品质——线条看似"不准确"，
          比例有时也会偏差，但它们捕捉到了一种<b>不可思议的生命力和流动感</b>。
          罗丹的每一笔都承载着模特那个瞬间的能量，线条像水流一样自然而不可预测。
          他后来会在这些铅笔速写上覆盖淡淡的水彩，为形体增添体积感和温暖的肤色。
        </p>

        <div className="lesson-quote">
          <p>"画线条时不要看你的纸——看你的模特。让你的笔跟随你眼睛所见，
            而不是你的大脑所想。"</p>
          <div className="lesson-quote-source">—— 奥古斯特·罗丹 (Auguste Rodin)</div>
        </div>

        <h3 className="lesson-subsection-title">7.5 梁楷——东方人物画的至简境界</h3>

        <p className="lesson-paragraph">
          在东方绘画传统中，<b>梁楷</b>（约活跃于 13 世纪初）是人物画的巅峰之作者。
          作为南宋画院待诏，他擅长多种绘画风格，但最为后世称道的是他晚年发展出的
          <span className="term">泼墨<span className="term-en">Splashed Ink</span></span>减笔人物画——
          以极其精简的笔墨捕捉人物的神态与气韵。
        </p>

        <div className="artwork-example">
          <ArtworkImage
            src="https://wsrv.nl/?url=upload.wikimedia.org%2Fwikipedia%2Fcommons%2F5%2F5e%2FLiang_Kai-Immortal_in_Splashed_Ink.jpg"
            alt="梁楷《泼墨仙人图》"
          />
          <div className="artwork-caption">
            <div className="artwork-title">泼墨仙人图</div>
            <div className="artwork-meta">梁楷 · 南宋（13 世纪初）· 纸本水墨 · 台北故宫博物院</div>
            <div className="artwork-description">
              这幅作品仅用寥寥数笔湿墨便勾勒出一个醉态仙人的形象。袒胸露腹、步履蹒跚，
              面部以极精简的线条暗示微醺的笑意。整个身体由大面积的泼墨构成，
              没有任何解剖学细节，但观者却能清晰地感受到人物的体态、动势和性格。
              这是一种与西方人体绘画完全不同的路径——不是通过增加细节来接近真实，
              而是通过<b>减去一切多余</b>来触及神韵的本质。
            </div>
          </div>
        </div>

        <p className="lesson-paragraph">
          《泼墨仙人图》与米开朗基罗的《大卫》代表了人体艺术的两个极端：
          一个以<b>最少的笔墨</b>传达最丰富的神韵，一个以<b>最精密的解剖</b>
          追求最完美的形体。两者都到达了各自文化传统中人体表现的最高峰。
          对于学习人体绘画的学生而言，这两种路径都值得深入研究——
          西方传统教你<b>如何看见和理解结构</b>，东方传统教你<b>如何取舍和提炼精髓</b>。
        </p>

        <div className="lesson-info-box">
          <p>
            <b>对比思考：</b>将梁楷的减笔法与罗丹的盲画法做一个有趣的对比——
            两者都不追求解剖学的"正确性"，但都能传达出强烈的生命感。
            梁楷通过<b>极简的墨块</b>暗示形体，罗丹通过<b>不看纸的线条</b>捕捉运动。
            两种方法的共同点在于：它们都将注意力从"看起来像不像"转移到了"感觉对不对"上。
          </p>
        </div>

        {/* ================================================================
            SECTION 8: 从观察到表现
            ================================================================ */}
        <h2 className="lesson-section-title">八、从观察到表现</h2>

        <h3 className="lesson-subsection-title">8.1 写生与照片参考</h3>

        <p className="lesson-paragraph">
          <span className="term">人体写生<span className="term-en">Life Drawing</span></span>
          是训练人体绘画能力的最佳方式，没有之一。面对真实的三维人体，
          你被迫进行空间判断、光影分析和即时决策——这些能力是照片参考无法完全替代的。
        </p>

        <p className="lesson-paragraph">
          照片参考有其便利性——随时可用、可以反复观察、有大量在线资源。
          但照片有几个重要的<b>局限性</b>：首先，照片是单一视角的二维投影，
          你无法像面对真人那样稍微移动角度来确认某个体块的三维关系；
          其次，相机镜头的透视与人眼不同（尤其是广角镜头会产生畸变）；
          第三，也是最重要的——面对照片时你缺少<b>时间压力</b>，
          容易陷入无休止地描摹细节而忽略整体姿态。
        </p>

        <div className="lesson-tip-box">
          <div className="tip-label">💡 建议</div>
          <p>
            理想的练习方式是<b>以写生为主，照片为辅</b>。如果你所在的城市有人体速写工作坊
            （life drawing session），尽量定期参加。在无法写生的时候，
            使用在线姿态参考工具进行计时速写练习。但即使使用照片参考，
            也要<b>给自己设定时间限制</b>——用计时器模拟写生的紧迫感，
            逼迫自己抓大放小、保持果断。
          </p>
        </div>

        <h3 className="lesson-subsection-title">8.2 先姿态，后细节</h3>

        <p className="lesson-paragraph">
          无论你画的是 30 秒速写还是 30 小时的精细素描，都应该遵循一个不变的原则：
          <b>先建立整体的姿态和比例，再逐步添加局部细节</b>。这就是所谓的
          <span className="term">"大到小"工作法<span className="term-en">Big-to-Small Approach</span></span>。
        </p>

        <ol className="lesson-list">
          <li><b>第一步：动态线</b>——一笔画出整个姿态的运动方向</li>
          <li><b>第二步：体块</b>——用简单的几何形体画出头、胸廓、骨盆和四肢的大致体量</li>
          <li><b>第三步：比例检查</b>——确认头身比、中点位置、肩宽臀宽等关键比例关系</li>
          <li><b>第四步：解剖暗示</b>——在正确的体块基础上添加主要的骨骼标志和肌群轮廓</li>
          <li><b>第五步：轮廓精炼</b>——调整外轮廓线，加入关节处的细节和次要形态</li>
          <li><b>第六步：光影和细节</b>——最后才添加明暗关系、细节纹理和收尾处理</li>
        </ol>

        <p className="lesson-paragraph">
          这个流程的关键在于：<b>如果前几步出了问题，后面的步骤再精致也无法挽救</b>。
          一个姿态僵硬、比例失调的人物，即使你在上面画出了完美的肌肉纹理和细腻的皮肤质感，
          它仍然是一幅失败的画。反过来，一个姿态生动、比例正确的人物，
          即使只有简单的线条和概括的形体，也能给人以深刻的印象。
        </p>

        <h3 className="lesson-subsection-title">8.3 计时练习的重要性</h3>

        <p className="lesson-paragraph">
          人体绘画能力的提高没有捷径，唯有<b>大量的持续练习</b>。
          最有效的练习方式之一是制定一个<b>结构化的计时训练计划</b>：
        </p>

        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <thead>
              <tr>
                <th>练习阶段</th>
                <th>推荐安排</th>
                <th>每次时长</th>
                <th>重点目标</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>热身</td>
                <td>每次练习开始时</td>
                <td>10 × 30 秒速写</td>
                <td>激活直觉、放松手腕</td>
              </tr>
              <tr>
                <td>短姿态</td>
                <td>热身后</td>
                <td>5 × 2 分钟速写</td>
                <td>姿态+基本比例</td>
              </tr>
              <tr>
                <td>中姿态</td>
                <td>中段</td>
                <td>3 × 5 分钟速写</td>
                <td>结构+解剖暗示</td>
              </tr>
              <tr>
                <td>长姿态</td>
                <td>后段</td>
                <td>1-2 × 10-20 分钟</td>
                <td>完整性+光影</td>
              </tr>
              <tr>
                <td>局部研究</td>
                <td>选择性</td>
                <td>手/脚/面部 10 分钟</td>
                <td>细节与结构理解</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="lesson-paragraph">
          这样一套完整的练习大约需要<b>60-90 分钟</b>。如果每周能坚持 3-4 次，
          经过 3-6 个月的训练，你的人体绘画能力将会有质的飞跃。
          即使是职业画家和插画师，也会定期参加速写工作坊来保持自己的"视觉敏锐度"。
        </p>

        <h3 className="lesson-subsection-title">8.4 学习资源</h3>

        <p className="lesson-paragraph">
          以下是一些经过时间检验的人体绘画学习资源：
        </p>

        <ul className="lesson-list">
          <li>
            <b>经典教材：</b>安德鲁·路米斯《人体素描》（<em>Figure Drawing for All It's Worth</em>）——
            系统的比例和构图教学，适合初学者
          </li>
          <li>
            <b>解剖参考：</b>乔治·布里奇曼《构造解剖学》（<em>Constructive Anatomy</em>）——
            以方块和楔形体理解人体结构的经典之作
          </li>
          <li>
            <b>姿态速写：</b>基蒙·尼克莱代斯《自然的绘画方式》（<em>The Natural Way to Draw</em>）——
            革命性的速写训练方法论
          </li>
          <li>
            <b>现代解剖：</b>迈克尔·汉普顿《人体绘画》（<em>Figure Drawing: Design and Invention</em>）——
            将解剖知识与设计思维相结合的当代佳作
          </li>
          <li>
            <b>动态表现：</b>格伦·维尔普《力：动态速写》（<em>Force: Dynamic Life Drawing</em>）——
            专注于动态能量与节奏的训练方法
          </li>
        </ul>

        <div className="lesson-quote">
          <p>"人体是一切形态之母。理解了人体，你就理解了世间万物的结构原理。"</p>
          <div className="lesson-quote-source">—— 莱奥纳多·达·芬奇 (Leonardo da Vinci)</div>
        </div>

        <div className="lesson-info-box">
          <p>
            <b>本章总结：</b>人体绘画是一个需要长期投入的领域，但它也是回报最丰厚的——
            当你能够自如地用线条捕捉一个人的姿态、力量和情感时，
            你会发现几乎所有其他绘画题材都变得更加容易。记住路径：
            <b>比例奠基 → 骨骼架构 → 肌肉覆盖 → 重心平衡 → 动态速写 → 细节深入</b>。
            从每天 10 分钟的速写练习开始，持续积累，终会达到得心应手的境界。
          </p>
        </div>

      </div>
    </div>
  );
};

export default FigureLesson;
