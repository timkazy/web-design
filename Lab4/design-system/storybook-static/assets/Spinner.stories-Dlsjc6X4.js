/* empty css                */const z={title:"Atoms/Spinner",argTypes:{size:{control:{type:"select"},options:["sm","md","lg"]},label:{control:"text"}}},r=({size:b="md",label:A="Загрузка результатов бенчмарка"})=>{const t=document.createElement("span");return t.className=`ds-spinner ds-spinner--${b}`,t.setAttribute("role","status"),t.setAttribute("aria-label",A),t},e=r.bind({});e.args={size:"sm"};const u=r.bind({});u.args={size:"md"};const s=r.bind({});s.args={size:"lg"};var n,a,l;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`({
  size = 'md',
  label = 'Загрузка результатов бенчмарка'
}) => {
  const el = document.createElement('span');
  el.className = \`ds-spinner ds-spinner--\${size}\`;
  el.setAttribute('role', 'status');
  el.setAttribute('aria-label', label);
  return el;
}`,...(l=(a=e.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};var o,i,c;u.parameters={...u.parameters,docs:{...(o=u.parameters)==null?void 0:o.docs,source:{originalSource:`({
  size = 'md',
  label = 'Загрузка результатов бенчмарка'
}) => {
  const el = document.createElement('span');
  el.className = \`ds-spinner ds-spinner--\${size}\`;
  el.setAttribute('role', 'status');
  el.setAttribute('aria-label', label);
  return el;
}`,...(c=(i=u.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var m,d,p;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`({
  size = 'md',
  label = 'Загрузка результатов бенчмарка'
}) => {
  const el = document.createElement('span');
  el.className = \`ds-spinner ds-spinner--\${size}\`;
  el.setAttribute('role', 'status');
  el.setAttribute('aria-label', label);
  return el;
}`,...(p=(d=s.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};const E=["Small","Medium","Large"];export{s as Large,u as Medium,e as Small,E as __namedExportsOrder,z as default};
