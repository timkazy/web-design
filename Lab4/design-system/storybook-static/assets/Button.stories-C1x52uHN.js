/* empty css               */const B={title:"Atoms/Button",argTypes:{label:{control:"text"},variant:{control:{type:"select"},options:["primary","secondary","ghost","danger"]},size:{control:{type:"select"},options:["sm","md","lg"]},disabled:{control:"boolean"}}},e=({label:n,variant:l="primary",size:T="md",disabled:D=!1})=>{const t=document.createElement("button");return t.type="button",t.className=`ds-btn ds-btn--${l} ds-btn--${T}`,t.disabled=D,t.textContent=n,t},a=e.bind({});a.args={label:"Запустить бенчмарк",variant:"primary",size:"md",disabled:!1};const s=e.bind({});s.args={label:"Экспорт отчёта",variant:"secondary",size:"md",disabled:!1};const r=e.bind({});r.args={label:"Подробнее о датасете",variant:"ghost",size:"md",disabled:!1};const d=e.bind({});d.args={label:"Удалить прогон",variant:"danger",size:"md",disabled:!1};const o=e.bind({});o.args={label:"Выполняется...",variant:"primary",size:"md",disabled:!0};const b=()=>{const n=document.createElement("div");return n.style.cssText="display: flex; align-items: center; gap: 12px;",["sm","md","lg"].forEach(l=>{n.appendChild(e({label:`Размер ${l.toUpperCase()}`,variant:"primary",size:l}))}),n};var i,c,m;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`({
  label,
  variant = 'primary',
  size = 'md',
  disabled = false
}) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = \`ds-btn ds-btn--\${variant} ds-btn--\${size}\`;
  btn.disabled = disabled;
  btn.textContent = label;
  return btn;
}`,...(m=(c=a.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var p,u,y;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`({
  label,
  variant = 'primary',
  size = 'md',
  disabled = false
}) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = \`ds-btn ds-btn--\${variant} ds-btn--\${size}\`;
  btn.disabled = disabled;
  btn.textContent = label;
  return btn;
}`,...(y=(u=s.parameters)==null?void 0:u.docs)==null?void 0:y.source}}};var g,v,z;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`({
  label,
  variant = 'primary',
  size = 'md',
  disabled = false
}) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = \`ds-btn ds-btn--\${variant} ds-btn--\${size}\`;
  btn.disabled = disabled;
  btn.textContent = label;
  return btn;
}`,...(z=(v=r.parameters)==null?void 0:v.docs)==null?void 0:z.source}}};var f,x,$;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`({
  label,
  variant = 'primary',
  size = 'md',
  disabled = false
}) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = \`ds-btn ds-btn--\${variant} ds-btn--\${size}\`;
  btn.disabled = disabled;
  btn.textContent = label;
  return btn;
}`,...($=(x=d.parameters)==null?void 0:x.docs)==null?void 0:$.source}}};var C,E,S;o.parameters={...o.parameters,docs:{...(C=o.parameters)==null?void 0:C.docs,source:{originalSource:`({
  label,
  variant = 'primary',
  size = 'md',
  disabled = false
}) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = \`ds-btn ds-btn--\${variant} ds-btn--\${size}\`;
  btn.disabled = disabled;
  btn.textContent = label;
  return btn;
}`,...(S=(E=o.parameters)==null?void 0:E.docs)==null?void 0:S.source}}};var h,N,w;b.parameters={...b.parameters,docs:{...(h=b.parameters)==null?void 0:h.docs,source:{originalSource:`() => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display: flex; align-items: center; gap: 12px;';
  ['sm', 'md', 'lg'].forEach(size => {
    wrap.appendChild(Template({
      label: \`Размер \${size.toUpperCase()}\`,
      variant: 'primary',
      size
    }));
  });
  return wrap;
}`,...(w=(N=b.parameters)==null?void 0:N.docs)==null?void 0:w.source}}};const G=["Primary","Secondary","Ghost","Danger","Disabled","Sizes"];export{d as Danger,o as Disabled,r as Ghost,a as Primary,s as Secondary,b as Sizes,G as __namedExportsOrder,B as default};
