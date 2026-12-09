/* empty css              */const g={title:"Atoms/Input",argTypes:{label:{control:"text"},placeholder:{control:"text"},value:{control:"text"},hint:{control:"text"},error:{control:"boolean"},disabled:{control:"boolean"}}},s=({label:m,placeholder:f,value:_="",hint:t="",error:l=!1,disabled:v=!1})=>{const n=document.createElement("div");return n.className="ds-field",n.innerHTML=`
    <label class="ds-field__label">${m}</label>
    <input
      class="ds-input ${l?"ds-input--error":""}"
      type="text"
      placeholder="${f}"
      value="${_}"
      ${v?"disabled":""}
      ${l?'aria-invalid="true"':""}
    />
    ${t?`<span class="ds-field__hint ${l?"ds-field__hint--error":""}">${t}</span>`:""}
  `,n},e=s.bind({});e.args={label:"Название прогона",placeholder:"Например, gpt-4o-spider-dev",hint:"Используйте латиницу, цифры и дефисы"};const r=s.bind({});r.args={label:"API-ключ модели",placeholder:"sk-...",value:"invalid-key",hint:"Неверный формат ключа авторизации",error:!0};const a=s.bind({});a.args={label:"Целевой диалект SQL",placeholder:"PostgreSQL 16",value:"PostgreSQL 16",disabled:!0};var d,i,o;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`({
  label,
  placeholder,
  value = '',
  hint = '',
  error = false,
  disabled = false
}) => {
  const wrap = document.createElement('div');
  wrap.className = 'ds-field';
  wrap.innerHTML = \`
    <label class="ds-field__label">\${label}</label>
    <input
      class="ds-input \${error ? 'ds-input--error' : ''}"
      type="text"
      placeholder="\${placeholder}"
      value="\${value}"
      \${disabled ? 'disabled' : ''}
      \${error ? 'aria-invalid="true"' : ''}
    />
    \${hint ? \`<span class="ds-field__hint \${error ? 'ds-field__hint--error' : ''}">\${hint}</span>\` : ''}
  \`;
  return wrap;
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};var c,p,u;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`({
  label,
  placeholder,
  value = '',
  hint = '',
  error = false,
  disabled = false
}) => {
  const wrap = document.createElement('div');
  wrap.className = 'ds-field';
  wrap.innerHTML = \`
    <label class="ds-field__label">\${label}</label>
    <input
      class="ds-input \${error ? 'ds-input--error' : ''}"
      type="text"
      placeholder="\${placeholder}"
      value="\${value}"
      \${disabled ? 'disabled' : ''}
      \${error ? 'aria-invalid="true"' : ''}
    />
    \${hint ? \`<span class="ds-field__hint \${error ? 'ds-field__hint--error' : ''}">\${hint}</span>\` : ''}
  \`;
  return wrap;
}`,...(u=(p=r.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var b,$,h;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`({
  label,
  placeholder,
  value = '',
  hint = '',
  error = false,
  disabled = false
}) => {
  const wrap = document.createElement('div');
  wrap.className = 'ds-field';
  wrap.innerHTML = \`
    <label class="ds-field__label">\${label}</label>
    <input
      class="ds-input \${error ? 'ds-input--error' : ''}"
      type="text"
      placeholder="\${placeholder}"
      value="\${value}"
      \${disabled ? 'disabled' : ''}
      \${error ? 'aria-invalid="true"' : ''}
    />
    \${hint ? \`<span class="ds-field__hint \${error ? 'ds-field__hint--error' : ''}">\${hint}</span>\` : ''}
  \`;
  return wrap;
}`,...(h=($=a.parameters)==null?void 0:$.docs)==null?void 0:h.source}}};const x=["Default","ErrorState","Disabled"];export{e as Default,a as Disabled,r as ErrorState,x as __namedExportsOrder,g as default};
