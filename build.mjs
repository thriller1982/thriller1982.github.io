import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const base = 'https://thriller1982.github.io';
const name = 'Qingyong Liu';
const orcid = 'https://orcid.org/0009-0005-9968-512X';
const github = 'https://github.com/thriller1982';
const out = 'dist';
const catalog = JSON.parse(readFileSync('works.json','utf8')).sort((a,b)=>b.first.localeCompare(a.first)||a.title.localeCompare(b.title));
const topics = {
  decomposition:['Decompositions and packings','Graph and hypergraph decompositions','When do degree conditions guarantee an exact partition into cliques? Fractional decompositions allow weights, while packings can leave some edges uncovered.'],
  geometry:['Discrete geometry','Discrete geometry','How many contacts can a packing of balls have? How small a copy of a convex body can cover a nonseparable family of its homothets?'],
  coloring:['Coloring','Graph and hypergraph coloring','These papers study list edge coloring through signed one-factorizations and hypergraph coloring through excluded minors.'],
  ht:['Holroyd–Talbot','Independent sets in graphs','How large can a collection of independent sets of the same size be if every two sets meet? The Holroyd–Talbot conjecture compares such a collection with the largest star.'],
  borg:['Set families','Hereditary families, signed sets and union-closed families','In a hereditary family, every subset of an allowed set is allowed. A size threshold on its maximal members constrains the largest intersecting families on any one level. Signed sets give a related equality problem.'],
  saturation:['Saturation','Saturation and maximality','How few edges can a graph have if it avoids a pattern, yet adding any missing edge creates that pattern? The host graph, the coloring rules and the forbidden configuration all affect the answer.'],
  rainbow:['Rainbow graphs','Rainbow paths and trees','A rainbow copy uses a different color on every edge. These projects ask how high the average degree of a properly edge-colored graph must be to force a given tree.'],
  additive:['Additive & discrete','Additive and discrete problems','These projects use finite constructions and certificates to study signed prefix sums, zero sums, colorings, Fourier support and sets of distinct differences.']
};
const kinds={preprint:'Preprint',software:'Software',dataset:'Dataset'};
const paths={geometry:'discrete-geometry',coloring:'coloring',decomposition:'graph-decompositions',ht:'holroyd-talbot',borg:'borg',saturation:'saturation',rainbow:'rainbow',additive:'additive'};
const slug=t=>'/research/'+paths[t]+'/';
const work=p=>'/papers/'+p.slug+'/';
const doi=p=>'https://doi.org/'+p.series;
const fmt=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const get=id=>{const p=catalog.find(p=>p.slug===id);assert(p,id);return p};
const daykin=get('asymptotic-daykin-haggkvist'), tripartite=get('fractional-tripartite-triangles'), local=get('local-fractional-triangles');
const trees=get('intersecting-families-trees'), spiders=get('strict-spiders'), borg=get('hereditary-star-bound-266');
const selected=[
  daykin, trees, tripartite, local, get('sharp-local-leave'),
  get('tetrahedron-threshold-separation'),
  get('clique-partitions-triple-systems'),
  get('totally-separable-ball-packings')
];
const otherSelected=[
  borg,
  get('steiner-hypergraph-minors'),
  get('locally-separable-contact-bounds'),
  get('partial-steiner-threshold'),
  get('edge-maximal-hypertree')
];
for(const key of ['slug','doi','series'])assert.equal(new Set(catalog.map(p=>p[key])).size,catalog.length,'Duplicate '+key);
for (const p of catalog){
  assert(/^[a-z0-9-]+$/.test(p.slug)&&topics[p.topic]&&kinds[p.kind]&&p.author&&p.summary&&p.first<=p.date,p.slug);
  assert(/^10\.[0-9]+\/[\w.-]+$/.test(p.doi)&&p.repo.startsWith(github+'/'));
}
const save=(file,data)=>{const path=join(out,file);mkdirSync(dirname(path),{recursive:true});writeFileSync(path,data)};
cpSync('assets',join(out,'assets'),{recursive:true});
const icon=(d)=>`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const diagonal=icon('M6 18 18 6M6 6h12v12'), arrow=icon('M3 12h17m-6-6 6 6-6 6');
const link=(url,txt,cls='')=>`<a href="${esc(url)}" class="${cls}">${esc(txt)}${url.startsWith('http')?diagonal:''}</a>`;
const more=(url,title)=>`<a class="more" href="${url}">${esc(title)} ${arrow}</a>`;
const person={'@type':'Person','@id':base+'/#person',name,alternateName:'thriller1982',url:base+'/',sameAs:[orcid,github],jobTitle:'Independent researcher'};
const nav=[['/publications/','Publications'],['/research/','Research'],['/formalization/','Formalization'],['/about/','About']];
const pages=new Map();
function page(url,title,desc,body,schema={},meta=''){
 const section=url.startsWith('/papers/')?'/publications/':url==='/'?url:'/'+url.split('/')[1]+'/';
 const html=`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Qingyong Liu</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${base+url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${base+url}"><meta property="og:type" content="website">
<link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/site.css">
<link rel="alternate" href="/publications.json" type="application/json" title="Research catalog">
${meta}
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...schema}).replaceAll('<','\\u003c')}</script>
<script defer src="/assets/site.js"></script>
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar"><a href="/" class="brand" aria-label="Qingyong Liu home">${url==='/'?'<h1>Qingyong Liu</h1>':'Qingyong Liu'}</a>
<nav aria-label="Main">${nav.map(([dest,t])=>`<a href="${dest}"${dest===section?' aria-current="page"':''}>${t}</a>`).join('')}</nav></div></header>
<main id="main" class="wrap">${body}</main>
<footer><div class="wrap foot"><span>Qingyong Liu · Independent researcher</span><div class="links">${link(orcid,'ORCID')}${link(github,'GitHub')}${link('/publications.bib','BibTeX')}${link('/publications.json','JSON')}</div></div></footer>
</body></html>`;
 pages.set(url,html);save(url.slice(1)+'index.html',html);
}
function resources(p,extra=false){
 return `<div class="links">${[
 [p.pdf,'PDF'], [p.manuscript,'Manuscript'],[doi(p),'DOI'],[p.repo,'GitHub'],[p.proof,'Lean 4'],[p.report,'Verification'],[p.certificate,'Certificate'],
 ...(extra?[[p.zh,'中文 PDF'],[p.manuscriptZh,'中文手稿'],[work(p)+'cite.bib','BibTeX']]:[])
 ].filter(([href])=>href).map(([href,txt])=>link(href,txt)).join('')}</div>`
}
function row(p,selected=false){
 return `<article class="row" data-kind="${p.kind}" data-topic="${p.topic}" data-search="${esc([p.title,p.doi,p.series,p.author,p.summary,p.repo,p.lean?'Lean':''].join(' '))}">
 <div class="when"><time datetime="${p.first}">${fmt(p.first)}</time><span>${kinds[p.kind]}</span></div>
 <div><h3><a href="${work(p)}">${esc(p.title)}</a></h3>${selected?`<p>${esc(p.summary)}</p>`:''}${resources(p)}</div></article>`
}
const rows=arr=>arr.map(p=>row(p)).join('');
const head=(title,desc,crumb='')=>`<div class="pagehead">${crumb}<h1>${esc(title)}</h1><p>${esc(desc)}</p></div>`;
const heading=(title,action='')=>`<div class="section"><h2>${esc(title)}</h2>${action}</div>`;
const topicList=()=>Object.entries(topics).map(([k,[,title,desc]])=>`<article class="topic"><h3>${more(slug(k),title)}</h3><p>${esc(desc)}</p></article>`).join('');

// Enumerate all independent triples of this tree once at build time.
function drawing(){
 const pts=[[0,0]],edges=[],counts=[0];
 function add(r,deg,parent){
  let a=deg*Math.PI/180;
  edges.push([parent,pts.length]);counts.push(0);
  return pts.push([+(r*Math.cos(a)).toFixed(2),+(r*Math.sin(a)).toFixed(2)])-1;
 }
 for(let i=0;i<5;i++){
  const angle=i*72-90,branch=add(54,angle,0);
  for(const s of [-1,1]){
   const fork=add(103,angle+s*17,branch);
   for(const t of [-1,1]) add(150,angle+s*17+t*7,fork);
  }
 }
 const adjacent=(i,j)=>edges.some(([x,y])=>x===i&&y===j);
 for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)for(let k=j+1;k<pts.length;k++)
 if(!adjacent(i,j)&&!adjacent(j,k)&&!adjacent(i,k))for(const x of [i,j,k])counts[x]++;
 const lines=edges.map(([a,b])=>`<path d="M${pts[a]}L${pts[b]}"/>`).join('');
 const nodes=pts.map(([x,y],i)=>`<g transform="translate(${x} ${y})" class="vertex" role="button" aria-label="Vertex ${i+1}, ${counts[i]} independent triples" aria-pressed="${i===0}" tabindex="${i===0?0:-1}" data-count="${counts[i]}"><circle class="target" r="13"/><circle class="dot" r="${i?i%7===1?6.7:i%7===2||i%7===5?5.7:4.7:8}"/></g>`).join('');
 return `<figure id="tree"><svg viewBox="-172 -168 344 318" role="group" aria-label="Tree with 36 vertices. Select a vertex or use the arrow keys to change the center.">
 <g class="guide"><circle r="150"/><circle r="103"/></g><g class="edges">${lines}</g>${nodes}</svg>
 <figcaption><span aria-live="polite"><strong id="score">${counts[0]}</strong> independent triples through <i>v</i><sub id="which">1</sub></span><small class="enhanced">Select any vertex to change the star</small></figcaption></figure>`
}
page('/','Combinatorics','Qingyong Liu studies graph decompositions, intersecting families and extremal graph theory.',
`<div class="bio"><p>Student at Xinyu University · Independent researcher in combinatorics</p>
<div class="links"><a href="${orcid}" rel="me">ORCID</a><a href="${github}" rel="me">GitHub</a></div></div>
<section class="featured">
${heading('Selected research',link('/publications/','All publications','more'))}
${selected.map(p=>row(p,true)).join('')}
</section>
<section class="other">
${heading('Other selected work')}
${otherSelected.map(p=>`<h3>${link(work(p),p.title)}</h3>`).join('')}
</section>`,person);
const downloads=`<div class="links exports">${link('/publications.bib','BibTeX')}${link('/publications.json','JSON')}${link('/publications.md','Markdown')}${link(orcid,'ORCID')}</div>`;
const listing='The catalog groups versions of the same work and sorts by first release. Archive types follow ORCID. Some software packages include full papers in English and Chinese.';
page('/publications/','Publications & archives',listing,head('Publications & archives',listing)+downloads+`
<div class="controls enhanced"><label>Search<input id="search" type="search" placeholder="Title, keyword or DOI" autocomplete="off"></label>
<label>Topic<select id="topic"><option value="">All topics</option>${Object.entries(topics).map(([id,t])=>`<option value="${id}">${esc(t[0])}</option>`).join('')}</select></label>
<label>Archive type<select id="kind"><option value="">All types</option>${Object.entries(kinds).map(([id,t])=>`<option value="${id}">${t}</option>`).join('')}</select></label>
<button id="clear" type="button">Reset</button></div>
<p id="found" role="status">${catalog.length} records</p><div class="list">${rows(catalog)}</div>`,
{'@type':'ItemList',name:'Research by Qingyong Liu',itemListElement:catalog.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.title,url:base+work(p)}))});

const researchIntro='Browse projects by the questions they address. Each topic links to the papers, computer checks and formal proofs available for that problem.';
page('/research/','Research',researchIntro,head('Research',researchIntro)+`<div class="topics">${topicList()}</div>`,{'@type':'CollectionPage',name:'Research',author:person});
const notes={
 decomposition:`<h2>Two degree conditions</h2>
 <p>In a balanced tripartite graph with <i>n</i> vertices per part, suppose each vertex has equally many neighbours in the two other parts. The ${link(work(tripartite),'tripartite theorem')} assumes at least 3<i>n</i>/4 neighbours in each. Equality suffices for fractional decompositions. With positive slack and sufficiently large parts, the ${link(work(daykin),'Lean proof')} also gives an integral decomposition and the asymptotic Latin square completion result.</p>
 <p>The ${link(work(local),'local criterion')} adapts the quartic optimization argument to ordinary graphs. A fractional decomposition exists if every edge <i>uv</i> lies in at least (2/3) max{deg(<i>u</i>), deg(<i>v</i>)} permitted triangles. The factor 2/3 is sharp.</p>
 <p>What if some edges fall short of this condition? The ${link(work(get('sharp-local-leave')),'local deficit bounds')} quantify how much edge capacity a packing may leave unused.</p>`,
 ht:`<h2>One vertex in common</h2><p>A star at a vertex <i>v</i> consists of all independent sets of size <i>r</i> that contain <i>v</i>. Members of an intersecting family need only meet in pairs. Can that extra freedom produce a larger family?</p>
 <p>Write μ(<i>G</i>) for the smallest size of a maximal independent set. The size question asks whether a star attains the maximum whenever 2<i>r</i> ≤ μ(<i>G</i>). The strict question asks whether every maximizer is a full star when 2<i>r</i> &lt; μ(<i>G</i>).</p>
 <p>The ${link(work(trees),'tree preprint')} treats the size question, including equality in the rank condition. The ${link(work(spiders),'strict spider preprint')} classifies the maximizing families for spiders above the threshold. Neither statement treats arbitrary graphs.</p>
 <figure class="map"><a href="/papers/intersecting-families-trees/">All finite trees</a>
 <small>Size bound · 2<i>r</i> ≤ μ(<i>T</i>)</small>
 <div class="group"><a href="/papers/holroyd-talbot-general-spiders/">Spiders</a>
 <small>At most one vertex of degree greater than two</small>
 <div class="group inner"><div class="pair"><a href="/papers/holroyd-talbot-uniform-spiders/">Equal arm lengths</a><a href="/papers/holroyd-talbot-mixed-3-4/">Mixed lengths 3 and 4</a></div></div></div>
 <figcaption>Nested boxes show inclusion of graph classes.<small>The <a style="font:inherit;text-decoration:underline" href="/papers/strict-spiders/">equality result for spiders</a> assumes 2<i>r</i> &lt; μ(<i>T</i>).</small></figcaption></figure>
 <h2>Count independent triples</h2><p>The interactive tree has 36 vertices. Fix a vertex and count all ways to choose two more vertices so that no two of the three are adjacent. Each choice gives one member of the star. Select a leaf and compare its count with the central vertex’s 415 triples.</p>${drawing()}`,
 borg:`<h2>A threshold for one layer</h2><p>Write μ for the smallest size of a maximal member of a hereditary family. The ${link(work(borg),'uniform-layer preprint')} proposes that all largest intersecting families of <i>r</i>-element sets are full stars under the condition</p>
 <p class="formula">μ ≥ ⌈133<i>r</i> / 50⌉.</p><p>Its calculation checks numerical inequalities in the proof. The general size question at μ ≥ 2<i>r</i> remains outside the scope of this argument. The signed-set paper concerns a separate conjecture of Borg.</p>`
};
for(const [id,[,t,d]] of Object.entries(topics)){
 page(slug(id),t,d,head(t,d,link('/research/','← Research','back'))+(notes[id]?`<div class="prose">${notes[id]}</div>`:'')+heading('Related work')+rows(catalog.filter(p=>p.topic===id)),{'@type':'CollectionPage',name:t,description:d,author:person});
}

function leanDetail(p){
 return `<h3>${link(work(p),p===trees?'All finite trees':'Strictness for spiders')}</h3>
 <p>${esc(p.summary)}</p>
 <p>Lean ${p.lean} · <code>${p.entry}</code></p>
 <div class="links">${link(p.proof+'/Challenge.lean','Statement')}${link(p.proof+'/Solution.lean','Solution')}${link(p.proof+'/README.md','Build guide')}</div>
 <pre><code>git clone --branch ${p.version} --depth 1 ${p.repo}.git
cd ${p.repo.split('/').pop()}/Lean
lake exe cache get
lake build ${p.build}
lake env lean -DwarningAsError=true Solution.lean</code></pre>`
}
const formalIntro='A Lean proof checks a precise formal statement. A computational certificate checks the numerical conditions encoded in its program. Each needs to be read alongside the mathematical argument.';
page('/formalization/','Formalization',formalIntro,head('Formalization',formalIntro)+`
<div class="prose"><h2>Triangle decompositions</h2>
${[daykin,tripartite,local].map(p=>`<h3>${link(work(p),p.title)}</h3><p>${esc(p.scope)}</p>${resources(p)}`).join('')}
<h2>Independent sets in trees</h2><p>These commands use Git and the Lean toolchain manager Elan. The release tags pin the relevant formal statements and dependencies. A full rebuild can take substantial time.</p>
${[trees,spiders].map(leanDetail).join('')}
<h2>Integer certificates</h2><p>The ${link(work(borg),'hereditary-family preprint')} includes a JavaScript certificate. The recorded runs cover 663 direct comparisons and 26,208 parameter intervals. This checks the numerical part of the proof. The mathematical reduction to those tests requires separate review.</p>
<div class="links">${link(borg.certificate,'Verification notes')}${link(borg.repo+'/blob/main/verification/cert266.js','JavaScript source')}</div>
<pre><code>git clone --branch ${borg.version} --depth 1 ${borg.repo}.git
cd borg-hereditary-266
node verification/cert266.js</code></pre></div>${heading('Further Lean projects')}<p>Each archive documents the scope of its formalization and any separate numerical checks.</p>${rows(catalog.filter(p=>p.lean&&!p.entry&&![daykin,tripartite,local].includes(p)))}`,{'@type':'CollectionPage',name:'Formalization',author:person});
const about='I am Qingyong Liu, an independent researcher working on graph decompositions, intersecting families and extremal graph theory. I use Lean to verify mathematical results.';
page('/about/','About',about,head('About',about)+`<div class="prose">
<h2>Names and records</h2><p>My GitHub username is <strong>thriller1982</strong>. Some early manuscripts and repositories use that name. My ORCID iD is ${link(orcid,'0009-0005-9968-512X')}. The ${link(doi(get('holroyd-talbot-general-spiders')),'spider archive')} and the ${link(github+'/holroyd-talbot-general-spiders/blob/main/CITATION.cff','original repository citation')} illustrate the connection between the two names.</p>
<h2>Research process</h2><p>I choose problems and use AI systems to explore conjectures, generate proofs, check arguments, write verification code and prepare manuscripts. In some projects AI generated the proof and performed the internal review. The linked papers and repositories give project-specific details.</p>
<p>The archive labels describe the deposited material. A preprint may contain a proposed proof, and a software archive may include a mathematical paper. A DOI identifies a record. It does not certify peer review. The ${link('/formalization/','formalization page')} explains which statements and computations can be checked separately.</p>
<h2>Links and citations</h2><p>Each DOI covers all versions of a work. The catalog also lists the version used for the summary and links to its GitHub repository. Corrections can be raised in the relevant repository where issues are enabled.</p>
${downloads}</div>`,{'@type':'ProfilePage',mainEntity:person});
function bib(p){
 const author=p.author===name?'Liu, Qingyong':'{'+p.author+'}';
 return `@misc{liu${p.date.slice(0,4)}-${p.slug},
  author = {${author}},
  title = {{${p.title}}},
  year = {${p.date.slice(0,4)}},
  howpublished = {${p.doi.includes('figshare')?'Figshare':'Zenodo'}},
  note = {${kinds[p.kind]}, ${p.version}},
  doi = {${p.series}},
  url = {${doi(p)}}
}
`
}
const md=['# Qingyong Liu — Publications and archives','','ORCID · '+orcid,'','GitHub · '+github,'','Earlier byline · thriller1982',''];
for(const p of catalog){
 const schema={'@type':({software:'SoftwareSourceCode',preprint:'ScholarlyArticle',dataset:'Dataset'})[p.kind],name:p.title,headline:p.title,description:p.summary,author:person,datePublished:p.first,dateModified:p.date,url:base+work(p),identifier:doi(p),sameAs:[doi(p),p.repo],version:p.version};
 if(p.kind==='software')schema.codeRepository=p.repo;
 const meta=[['citation_title',p.title],['citation_author',p.author],['citation_publication_date',p.date.replaceAll('-','/')],['citation_doi',p.series],['citation_pdf_url',p.pdf]].filter(([,v])=>v).map(([k,v])=>`<meta name="${k}" content="${esc(v)}">`).join('\n');
 const note=p.scope?`<h2>Lean ${p.lean}</h2><p>${esc(p.scope)}</p>`:p.entry?`<p>The formal statement is <code>${p.entry}</code>. See the ${link('/formalization/','reproduction commands')} for this release.</p>`:p.lean?`<p>This archive includes a Lean ${p.lean} development. See the repository for the precise statements covered by the code.</p>`:p.certificate?`<p>The numerical certificate checks inequalities used in the proof. The proposed bound applies to one uniform layer. The general threshold of 2<i>r</i> is outside its scope.</p>`:'';
 page(work(p),p.title,p.summary,`<div class="detail">${link('/publications/','← Publications & archives','back')}
 <h1>${esc(p.title)}</h1><p class="byline">${esc(p.author)} · ${kinds[p.kind]} · ${p.version}</p>${resources(p,true)}
 <div class="prose"><h2>Summary</h2><p>${esc(p.summary)}</p>${note}
 <h2>Record</h2><dl>${[['First release',fmt(p.first)],['This version',fmt(p.date)],['Series DOI',link(doi(p),p.series)],...(p.doi===p.series?[]:[['Version DOI',link('https://doi.org/'+p.doi,p.doi)]]),['Topic',link(slug(p.topic),topics[p.topic][1])]].map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
 <details><summary>BibTeX citation</summary><pre><code>${esc(bib(p))}</code></pre></details>
 </div></div>`,schema,meta);
 save(work(p).slice(1)+'cite.bib',bib(p));
 md.push(`## [${p.title}](${base+work(p)})`,'',`${p.author} · ${kinds[p.kind]} · ${p.version} · ${p.date}`,'',p.summary,'',`[DOI](${doi(p)}) · [GitHub](${p.repo})`,'');
}
save('publications.md',md.join('\n'));
save('publications.json',JSON.stringify({name,orcid,github,alternateName:'thriller1982',works:catalog.map(p=>({...p,doi:p.series,versionDoi:p.doi,url:base+work(p)}))},null,2));
save('publications.bib',catalog.map(bib).join('\n'));
save('robots.txt',`User-agent: *
Allow: /
Sitemap: ${base}/sitemap.xml
`);
save('llms.txt',`# Qingyong Liu

> Independent researcher in combinatorics. Earlier byline and GitHub username: thriller1982. ORCID 0009-0005-9968-512X.

## Sources

- [Research records](${base}/publications.md)
- [Structured metadata](${base}/publications.json)
- [Formal verification scope](${base}/formalization/)
- [Authorship and AI disclosure](${base}/about/)
- [ORCID](${orcid})
- [GitHub](${github})
`);
save('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...pages.keys()].map(path=>'<url><loc>'+base+path+'</loc></url>').join('\n')}
</urlset>`);
save('404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found · Qingyong Liu</title><link rel="stylesheet" href="/assets/site.css"><main class="wrap pagehead"><h1>Page not found</h1><a href="/">Qingyong Liu · Home</a></main></html>');
for(const [url,html] of pages){
 assert(!html.includes('undefined')&&!html.includes('NaN'),url);
 for(const [,path] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
  const [file,fragment]=path.split('#');
  if(fragment) assert(pages.get(file)?.includes('id="'+fragment+'"'),url+' → '+path);
  assert(existsSync(join(out,file,file.endsWith('/')?'index.html':'')),url+' → '+path);
 }
 JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
}
console.log(`Validated ${pages.size} pages and ${catalog.length} research records.`);
