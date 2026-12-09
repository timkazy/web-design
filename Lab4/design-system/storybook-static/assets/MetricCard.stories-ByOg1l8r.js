const g={title:"Molecules/MetricCard",argTypes:{label:{control:"text"},value:{control:"text"},delta:{control:"text"},trend:{control:{type:"select"},options:["positive","negative"]}}},d=({label:p,value:$,delta:t="",trend:b="positive"})=>{const c=document.createElement("article");return c.className="ds-metric-card",c.innerHTML=`
    <div class="ds-metric-card__label">${p}</div>
    <div class="ds-metric-card__row">
      <div class="ds-metric-card__value">${$}</div>
      ${t?`<span class="ds-metric-card__delta ds-metric-card__delta--${b}">${t}</span>`:""}
    </div>
  `,c},e=d.bind({});e.args={label:"Execution Accuracy (avg)",value:"84.6%",delta:"+3.2%",trend:"positive"};const a=d.bind({});a.args={label:"Средняя задержка (P50)",value:"1.18 с",delta:"-0.24 с",trend:"positive"};const r=d.bind({});r.args={label:"Ошибки синтаксиса SQL",value:"4.1%",delta:"+0.6%",trend:"negative"};var s,n,l;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`({
  label,
  value,
  delta = '',
  trend = 'positive'
}) => {
  const card = document.createElement('article');
  card.className = 'ds-metric-card';
  card.innerHTML = \`
    <div class="ds-metric-card__label">\${label}</div>
    <div class="ds-metric-card__row">
      <div class="ds-metric-card__value">\${value}</div>
      \${delta ? \`<span class="ds-metric-card__delta ds-metric-card__delta--\${trend}">\${delta}</span>\` : ''}
    </div>
  \`;
  return card;
}`,...(l=(n=e.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};var i,o,m;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`({
  label,
  value,
  delta = '',
  trend = 'positive'
}) => {
  const card = document.createElement('article');
  card.className = 'ds-metric-card';
  card.innerHTML = \`
    <div class="ds-metric-card__label">\${label}</div>
    <div class="ds-metric-card__row">
      <div class="ds-metric-card__value">\${value}</div>
      \${delta ? \`<span class="ds-metric-card__delta ds-metric-card__delta--\${trend}">\${delta}</span>\` : ''}
    </div>
  \`;
  return card;
}`,...(m=(o=a.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};var v,_,u;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`({
  label,
  value,
  delta = '',
  trend = 'positive'
}) => {
  const card = document.createElement('article');
  card.className = 'ds-metric-card';
  card.innerHTML = \`
    <div class="ds-metric-card__label">\${label}</div>
    <div class="ds-metric-card__row">
      <div class="ds-metric-card__value">\${value}</div>
      \${delta ? \`<span class="ds-metric-card__delta ds-metric-card__delta--\${trend}">\${delta}</span>\` : ''}
    </div>
  \`;
  return card;
}`,...(u=(_=r.parameters)==null?void 0:_.docs)==null?void 0:u.source}}};const x=["ExecutionAccuracy","AvgLatency","SyntaxErrors"];export{a as AvgLatency,e as ExecutionAccuracy,r as SyntaxErrors,x as __namedExportsOrder,g as default};
