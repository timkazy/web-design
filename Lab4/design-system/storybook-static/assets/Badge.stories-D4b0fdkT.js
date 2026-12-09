/* empty css              */const D={title:"Atoms/Badge",argTypes:{label:{control:"text"},variant:{control:{type:"select"},options:["neutral","info","success","warning","danger"]}}},u=({label:e,variant:o="neutral"})=>{const a=document.createElement("span");return a.className=`ds-badge ds-badge--${o}`,a.textContent=e,a},n=u.bind({});n.args={label:"Завершён",variant:"success"};const r=u.bind({});r.args={label:"Выполняется",variant:"info"};const t=u.bind({});t.args={label:"Таймаут SQL",variant:"warning"};const s=u.bind({});s.args={label:"Ошибка синтаксиса",variant:"danger"};const c=()=>{const e=document.createElement("div");return e.style.cssText="display: flex; gap: 8px; flex-wrap: wrap;",[["Черновик","neutral"],["Выполняется","info"],["Завершён","success"],["Таймаут","warning"],["Ошибка","danger"]].forEach(([o,a])=>e.appendChild(u({label:o,variant:a}))),e};var d,l,g;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`({
  label,
  variant = 'neutral'
}) => {
  const badge = document.createElement('span');
  badge.className = \`ds-badge ds-badge--\${variant}\`;
  badge.textContent = label;
  return badge;
}`,...(g=(l=n.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var p,i,b;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`({
  label,
  variant = 'neutral'
}) => {
  const badge = document.createElement('span');
  badge.className = \`ds-badge ds-badge--\${variant}\`;
  badge.textContent = label;
  return badge;
}`,...(b=(i=r.parameters)==null?void 0:i.docs)==null?void 0:b.source}}};var m,v,x;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`({
  label,
  variant = 'neutral'
}) => {
  const badge = document.createElement('span');
  badge.className = \`ds-badge ds-badge--\${variant}\`;
  badge.textContent = label;
  return badge;
}`,...(x=(v=t.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var f,w,E;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`({
  label,
  variant = 'neutral'
}) => {
  const badge = document.createElement('span');
  badge.className = \`ds-badge ds-badge--\${variant}\`;
  badge.textContent = label;
  return badge;
}`,...(E=(w=s.parameters)==null?void 0:w.docs)==null?void 0:E.source}}};var C,S,y;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`() => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display: flex; gap: 8px; flex-wrap: wrap;';
  [['Черновик', 'neutral'], ['Выполняется', 'info'], ['Завершён', 'success'], ['Таймаут', 'warning'], ['Ошибка', 'danger']].forEach(([label, variant]) => wrap.appendChild(Template({
    label,
    variant
  })));
  return wrap;
}`,...(y=(S=c.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};const N=["Success","Info","Warning","Danger","AllVariants"];export{c as AllVariants,s as Danger,r as Info,n as Success,t as Warning,N as __namedExportsOrder,D as default};
