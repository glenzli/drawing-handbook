import React, { useState } from 'react';
import { groups, type Term } from '../studies/atelier/terms';

function TermTable({ terms }: { terms: Term[] }) {
  return <div className="lesson-table-wrap">
    <table className="lesson-table term-table">
      <thead><tr><th>中文术语</th><th>English Term</th><th>含义</th></tr></thead>
      <tbody>{terms.map(([zh,en,meaning]) => <tr key={zh + en}>
        <td><b>{zh}</b></td><td lang="en">{en}</td><td>{meaning}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}

const count = groups.reduce((sum,g) => sum + g.terms.length,0);

function Dictionary() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const needle = query.trim().toLowerCase();
  const hits = groups.filter(g => !topic || g.title === topic).flatMap(group =>
    group.terms.filter(entry=>entry.some(s=>s.toLowerCase().includes(needle))).map(term => ({group,term})));
  return <section data-study="" className="dictionary" aria-label="术语检索">
    <label>查找术语<input type="search" placeholder="明暗交界线、hatching…" value={query} onChange={e => setQuery(e.target.value)} /></label>
    <select aria-label="术语分类" value={topic} onChange={e=>setTopic(e.target.value)}>
      <option value="">全部分类</option>
      {groups.map(g=><option key={g.title}>{g.title}</option>)}
    </select>
    <span role="status">{needle || topic ? '找到 ' + hits.length : '共 ' + count} 条</span>
    {(needle || topic) && <button onClick={()=>{setQuery('');setTopic('');}}>清除</button>}
    {(needle || topic) && <div className="dictionary-results">{hits.map(({group,term:[zh,en,definition]})=>
      <div key={group.title+zh+en}><b>{zh}</b> · {en}<p>{definition}</p>
        <a href={group.href}>{group.title} →</a>
      </div>)}</div>}
  </section>;
}

export const GlossaryLesson: React.FC = () => {
  return (
    <div className="lesson-container">
      <div className="lesson-content">
        <h1 className="lesson-title">美术术语词典</h1>
        <div className="lesson-title-en">Art Glossary — A Comprehensive Bilingual Reference</div>

        {/* ==================== 开篇说明 ==================== */}
        <h2 className="lesson-section-title">一、开篇说明 (How to Use This Glossary)</h2>

        <p className="lesson-paragraph">可以用中文、英文或释义中的关键词检索。点开检索结果下的主题，就能回到相应的示范或章节。也可以顺着下方七类术语表通读。</p>
        <Dictionary />

        <h2 className="lesson-section-title">二、造型基础术语 (Form & Structure)</h2>

        <p className="lesson-paragraph">
          造型基础是所有视觉艺术的根基。从一根线条的运笔到复杂的空间透视，
          从简单的几何形状到精妙的构图法则，这些术语构成了我们分析和创作视觉作品的基本语言。
          掌握这些概念，相当于掌握了绘画的"语法"。
        </p>

        <h3 className="lesson-subsection-title">2.1 线条与形态</h3>

        <TermTable terms={groups[0].terms} />

        <h3 className="lesson-subsection-title">2.2 透视与空间</h3>

        <TermTable terms={groups[1].terms} />

        <h3 className="lesson-subsection-title">2.3 明暗与光影</h3>

        <TermTable terms={groups[2].terms} />

        <h3 className="lesson-subsection-title">2.4 构图</h3>

        <TermTable terms={groups[3].terms} />

        {/* ==================== 3. 色彩术语 ==================== */}
        <h2 className="lesson-section-title">三、色彩术语 (Color)</h2>

        <p className="lesson-paragraph">
          色彩理论横跨物理学、生理学与心理学三大领域。从牛顿的棱镜实验到歌德的《色彩学》，
          从伊顿的色彩构成到阿尔伯斯的《色彩的交互作用》，人类对色彩的理解经历了漫长而丰富的演进。
          以下术语是理解和运用色彩的基础词汇。
        </p>

        <h3 className="lesson-subsection-title">3.1 色彩三属性与基本概念</h3>

        <TermTable terms={groups[4].terms} />

        <h3 className="lesson-subsection-title">3.2 色彩关系与配色</h3>

        <TermTable terms={groups[5].terms} />

        {/* ==================== 4. 技法与媒介术语 ==================== */}
        <h2 className="lesson-section-title">四、技法与媒介术语 (Technique & Media)</h2>

        <p className="lesson-paragraph">
          绘画技法是艺术家将构思转化为可视作品的桥梁。不同的媒介——铅笔、水彩、油画、版画——
          各有独特的技法词汇。理解这些术语不仅有助于精确地交流创作方法，
          也能帮助初学者有目的地选择和练习特定的技法。
        </p>

        <h3 className="lesson-subsection-title">4.1 素描技法</h3>

        <TermTable terms={groups[6].terms} />

        <h3 className="lesson-subsection-title">4.2 水彩技法</h3>

        <TermTable terms={groups[7].terms} />

        <h3 className="lesson-subsection-title">4.3 油画与丙烯技法</h3>

        <TermTable terms={groups[8].terms} />

        <h3 className="lesson-subsection-title">4.4 版画术语</h3>

        <TermTable terms={groups[9].terms} />

        {/* ==================== 5. 中国画专项术语 ==================== */}
        <h2 className="lesson-section-title">五、中国画专项术语 (Chinese Painting)</h2>

        <p className="lesson-paragraph">
          中国画拥有独立于西方美术的完整术语体系，其词汇根植于数千年的书画实践、
          文人哲学和品评传统。许多术语如<em>皴法</em>、<em>笔法</em>等，在英语中没有精确对应词，
          通常以拼音音译加解释的方式呈现。掌握这些术语，是理解中国画独特审美逻辑的钥匙。
        </p>

        <h3 className="lesson-subsection-title">5.1 笔法与墨法</h3>

        <TermTable terms={groups[10].terms} />

        <h3 className="lesson-subsection-title">5.2 皴法</h3>

        <p className="lesson-paragraph">
          <span className="term">皴法<span className="term-en">Cun method / Texture stroke</span></span>
          是中国山水画中表现山石、树皮纹理的笔法系统。不同的皴法凝结了不同地域山川的视觉特征，
          是中国山水画最核心的技法语汇。
        </p>

        <TermTable terms={groups[11].terms} />

        <h3 className="lesson-subsection-title">5.3 画法与画科</h3>

        <TermTable terms={groups[12].terms} />

        <h3 className="lesson-subsection-title">5.4 材料与理论</h3>

        <TermTable terms={groups[13].terms} />

        {/* ==================== 6. 美术史流派术语 ==================== */}
        <h2 className="lesson-section-title">六、美术史流派术语 (Art Movements)</h2>

        <p className="lesson-paragraph">
          理解美术史上的主要流派是鉴赏能力的基石。每个流派都是对前一时代的回应——
          或继承发展，或彻底反叛。以下按大致年代顺序列出西方及东亚主要美术流派，
          帮助你在美术馆或阅读中快速定位作品的历史坐标。
        </p>

        <h3 className="lesson-subsection-title">6.1 古典至近代西方流派</h3>

        <TermTable terms={groups[14].terms} />

        <h3 className="lesson-subsection-title">6.2 现代至当代西方流派</h3>

        <TermTable terms={groups[15].terms} />

        <h3 className="lesson-subsection-title">6.3 东亚流派与概念</h3>

        <TermTable terms={groups[16].terms} />

        {/* ==================== 7. 人体与解剖术语 ==================== */}
        <h2 className="lesson-section-title">七、人体与解剖术语 (Figure & Anatomy)</h2>

        <p className="lesson-paragraph">
          人体是绘画中最复杂也最令人着迷的主题。从古希腊雕塑到当代人体速写，
          对人体结构和比例的理解始终是造型艺术的核心课题。以下术语涵盖了人体绘画中最常用的概念。
        </p>

        <TermTable terms={groups[17].terms} />

        {/* ==================== 8. 鉴赏与修复术语 ==================== */}
        <h2 className="lesson-section-title">八、鉴赏与修复术语 (Appreciation & Conservation)</h2>

        <p className="lesson-paragraph">
          艺术鉴赏不仅是感性体验，更有一套系统化的分析方法和专业词汇。
          同时，了解基本的修复和保存术语，有助于理解我们今天所看到的古代作品
          为何呈现出那样的面貌——时间、材料和修复手段都在不断重塑着艺术品的"真实"状态。
        </p>

        <h3 className="lesson-subsection-title">8.1 鉴赏方法</h3>

        <TermTable terms={groups[18].terms} />

        <h3 className="lesson-subsection-title">8.2 材料与修复</h3>

        <TermTable terms={groups[19].terms} />

        {/* ==================== 结语 ==================== */}
        <h2 className="lesson-section-title">结语</h2>

        <p className="lesson-paragraph">
          一本好的术语词典不是用来背诵的，而是用来<b>查阅</b>和<b>回顾</b>的。建议你在学习每一章新内容时，
          先快速浏览对应类别的术语表，建立概念框架；在完成练习后，再回来核对术语的精确含义，
          检验自己的理解是否到位。
        </p>

        <p className="lesson-paragraph">
          语言塑造思维——当你能够准确运用<em>明暗交界线</em>（Terminator）、<em>互补色</em>（Complementary Colors）、
          <em>披麻皴</em>（Hemp-fiber stroke）这些术语时，你观察世界的方式也会随之改变。
          你将不再只是"看到"一幅画，而是能够<b>解读</b>它、<b>分析</b>它、与它展开深层对话。
        </p>

        <p className="lesson-tip-box">从今天的习作里挑出三个词。把每个词写在纸边，用一条细线指向画面里对应的位置，隔几天再看是否准确。</p>

      </div>
    </div>
  );
};

export default GlossaryLesson;
