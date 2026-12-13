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
        <div className="lesson-title-en">Chinese–English Art Glossary</div>

        {/* ==================== 开篇说明 ==================== */}
        <h2 className="lesson-section-title">一、开篇说明 (How to Use This Glossary)</h2>

        <p className="lesson-paragraph">可以用中文、英文或释义中的关键词检索。点开检索结果下的主题，就能回到相应的示范或章节。也可以顺着下方七类术语表通读。</p>
        <Dictionary />

        <h2 className="lesson-section-title">二、造型基础术语 (Form & Structure)</h2>

        <p className="lesson-paragraph">
          「视平线」说的是眼睛所在的高度，「灭点」是画面上某一组平行线的延长线会聚的地方。打开<a href="#perspective/study">门廊</a>，先找水平方向的灭点，再抬头看柱子。竖线的灭点还在视平线上吗？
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
          「明度」和「纯度」容易混。把一块鲜红调浅，再调一块和它同样明亮的灰红。看<a href="#color-theory/monet">《睡莲》的局部取色</a>，找两笔明度相近、鲜灰不同的颜色。
        </p>

        <h3 className="lesson-subsection-title">3.1 色彩三属性与基本概念</h3>

        <TermTable terms={groups[4].terms} />

        <h3 className="lesson-subsection-title">3.2 色彩关系与配色</h3>

        <TermTable terms={groups[5].terms} />

        {/* ==================== 4. 技法与媒介术语 ==================== */}
        <h2 className="lesson-section-title">四、技法与媒介术语 (Technique & Media)</h2>

        <p className="lesson-paragraph">
          换一种排线方向，看铅笔怎样把平面画成曲面。再看<a href="#oil-painting/study">油画罩染</a>怎样在原有明暗上添色。查技法时，顺手记下用的材料、手的动作和留下的痕迹。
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
          看<a href="#chinese-painting/study">墨竹</a>时，可以把「提」「按」两个字记在叶形旁。叶片哪里最宽，笔锋从哪里开始提起来？
        </p>

        <h3 className="lesson-subsection-title">5.1 笔法与墨法</h3>

        <TermTable terms={groups[10].terms} />

        <h3 className="lesson-subsection-title">5.2 皴法</h3>

        <p className="lesson-paragraph">
          <span className="term">皴法<span className="term-en">Texture Stroke</span></span>用来交代山石、树皮等表面的纹理和起伏。读「披麻皴」和「斧劈皴」时，比一比线的长短和落笔的方向。
        </p>

        <TermTable terms={groups[11].terms} />

        <h3 className="lesson-subsection-title">5.3 画法与画科</h3>

        <TermTable terms={groups[12].terms} />

        <h3 className="lesson-subsection-title">5.4 材料与理论</h3>

        <TermTable terms={groups[13].terms} />

        {/* ==================== 6. 美术史流派术语 ==================== */}
        <h2 className="lesson-section-title">六、美术史流派术语 (Art Movements)</h2>

        <p className="lesson-paragraph">
          同一位画家不同时期的作品，未必都适合同一个流派名称。查到一个词，最好在旁边另记一件作品和它的年代。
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
          站姿写生时，先分清身体的中轴和通过重心的铅垂线。在<a href="#figure-and-gesture/study">木人练习</a>里把重量移到一条腿上，看看肩线和胯线怎样变化。
        </p>

        <TermTable terms={groups[17].terms} />

        {/* ==================== 8. 鉴赏与修复术语 ==================== */}
        <h2 className="lesson-section-title">八、鉴赏与修复术语 (Appreciation & Conservation)</h2>

        <p className="lesson-paragraph">
          「形式分析」留心画面的线、色和布局。「图像学」还要追查人物的身份、故事和象征。用这两种方法看<a href="#how-to-read/study">《夜巡》</a>，会记下不同的细节。
        </p>

        <h3 className="lesson-subsection-title">8.1 鉴赏方法</h3>

        <TermTable terms={groups[18].terms} />

        <h3 className="lesson-subsection-title">8.2 材料与修复</h3>

        <TermTable terms={groups[19].terms} />

        {/* ==================== 结语 ==================== */}
        <h2 className="lesson-section-title">把词写回画上</h2>

        <p className="lesson-paragraph">
          查过「明暗交界线」以后，在<a href="#light-and-shadow/study">一盏灯，一只球</a>里试画它的弧度。再画桌上的投影，看看这两条边分别落在哪个面上。
        </p>

        <p className="lesson-paragraph">把灯升高，再添两笔。球面上的弧线和桌上的影子，哪一处变化更明显？</p>

        <p className="lesson-tip-box">从自己的习作里挑两三个词，写在纸边，用细线指向对应的位置。隔几天再看，能不能指得更准些？</p>

      </div>
    </div>
  );
};

export default GlossaryLesson;
