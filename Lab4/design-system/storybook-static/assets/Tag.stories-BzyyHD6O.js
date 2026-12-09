/* empty css            */const $={title:"Atoms/Tag",argTypes:{label:{control:"text"},active:{control:"boolean"},removable:{control:"boolean"}}},s=({label:p,active:d=!1,removable:v=!1})=>{const n=document.createElement("span");return n.className=`ds-tag ${d?"ds-tag--active":""}`,n.innerHTML=`
    <span>${p}</span>
    ${v?'<button type="button" class="ds-tag__remove" aria-label="Удалить тег">&times;</button>':""}
  `,n},e=s.bind({});e.args={label:"PostgreSQL",active:!1,removable:!1};const a=s.bind({});a.args={label:"Spider 1.0",active:!0,removable:!1};const t=s.bind({});t.args={label:"BIRD-SQL",active:!0,removable:!0};var r,o,l;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`({
  label,
  active = false,
  removable = false
}) => {
  const tag = document.createElement('span');
  tag.className = \`ds-tag \${active ? 'ds-tag--active' : ''}\`;
  tag.innerHTML = \`
    <span>\${label}</span>
    \${removable ? '<button type="button" class="ds-tag__remove" aria-label="Удалить тег">&times;</button>' : ''}
  \`;
  return tag;
}`,...(l=(o=e.parameters)==null?void 0:o.docs)==null?void 0:l.source}}};var u,c,m;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`({
  label,
  active = false,
  removable = false
}) => {
  const tag = document.createElement('span');
  tag.className = \`ds-tag \${active ? 'ds-tag--active' : ''}\`;
  tag.innerHTML = \`
    <span>\${label}</span>
    \${removable ? '<button type="button" class="ds-tag__remove" aria-label="Удалить тег">&times;</button>' : ''}
  \`;
  return tag;
}`,...(m=(c=a.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var b,i,g;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`({
  label,
  active = false,
  removable = false
}) => {
  const tag = document.createElement('span');
  tag.className = \`ds-tag \${active ? 'ds-tag--active' : ''}\`;
  tag.innerHTML = \`
    <span>\${label}</span>
    \${removable ? '<button type="button" class="ds-tag__remove" aria-label="Удалить тег">&times;</button>' : ''}
  \`;
  return tag;
}`,...(g=(i=t.parameters)==null?void 0:i.docs)==null?void 0:g.source}}};const _=["Default","Active","Removable"];export{a as Active,e as Default,t as Removable,_ as __namedExportsOrder,$ as default};
