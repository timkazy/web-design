/* empty css              *//* empty css               */const y={title:"Molecules/SearchBar",argTypes:{placeholder:{control:"text"},value:{control:"text"},buttonLabel:{control:"text"},disabled:{control:"boolean"}}},n=({placeholder:f,value:h="",buttonLabel:v="Найти",disabled:r=!1})=>{const e=document.createElement("form");return e.className="ds-search-bar",e.setAttribute("role","search"),e.innerHTML=`
    <input
      class="ds-input"
      type="search"
      aria-label="Поиск по моделям и датасетам"
      placeholder="${f}"
      value="${h}"
      ${r?"disabled":""}
    />
    <button type="submit" class="ds-btn ds-btn--primary ds-btn--md" ${r?"disabled":""}>
      ${v}
    </button>
  `,e.addEventListener("submit",$=>$.preventDefault()),e},t=n.bind({});t.args={placeholder:"Поиск модели или датасета...",buttonLabel:"Найти",disabled:!1};const a=n.bind({});a.args={placeholder:"Поиск модели или датасета...",value:"PostgreSQL Spider",buttonLabel:"Фильтр",disabled:!1};const u=n.bind({});u.args={placeholder:"Поиск временно недоступен",buttonLabel:"Найти",disabled:!0};var s,l,o;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`({
  placeholder,
  value = '',
  buttonLabel = 'Найти',
  disabled = false
}) => {
  const form = document.createElement('form');
  form.className = 'ds-search-bar';
  form.setAttribute('role', 'search');
  form.innerHTML = \`
    <input
      class="ds-input"
      type="search"
      aria-label="Поиск по моделям и датасетам"
      placeholder="\${placeholder}"
      value="\${value}"
      \${disabled ? 'disabled' : ''}
    />
    <button type="submit" class="ds-btn ds-btn--primary ds-btn--md" \${disabled ? 'disabled' : ''}>
      \${buttonLabel}
    </button>
  \`;
  form.addEventListener('submit', e => e.preventDefault());
  return form;
}`,...(o=(l=t.parameters)==null?void 0:l.docs)==null?void 0:o.source}}};var d,b,c;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`({
  placeholder,
  value = '',
  buttonLabel = 'Найти',
  disabled = false
}) => {
  const form = document.createElement('form');
  form.className = 'ds-search-bar';
  form.setAttribute('role', 'search');
  form.innerHTML = \`
    <input
      class="ds-input"
      type="search"
      aria-label="Поиск по моделям и датасетам"
      placeholder="\${placeholder}"
      value="\${value}"
      \${disabled ? 'disabled' : ''}
    />
    <button type="submit" class="ds-btn ds-btn--primary ds-btn--md" \${disabled ? 'disabled' : ''}>
      \${buttonLabel}
    </button>
  \`;
  form.addEventListener('submit', e => e.preventDefault());
  return form;
}`,...(c=(b=a.parameters)==null?void 0:b.docs)==null?void 0:c.source}}};var i,m,p;u.parameters={...u.parameters,docs:{...(i=u.parameters)==null?void 0:i.docs,source:{originalSource:`({
  placeholder,
  value = '',
  buttonLabel = 'Найти',
  disabled = false
}) => {
  const form = document.createElement('form');
  form.className = 'ds-search-bar';
  form.setAttribute('role', 'search');
  form.innerHTML = \`
    <input
      class="ds-input"
      type="search"
      aria-label="Поиск по моделям и датасетам"
      placeholder="\${placeholder}"
      value="\${value}"
      \${disabled ? 'disabled' : ''}
    />
    <button type="submit" class="ds-btn ds-btn--primary ds-btn--md" \${disabled ? 'disabled' : ''}>
      \${buttonLabel}
    </button>
  \`;
  form.addEventListener('submit', e => e.preventDefault());
  return form;
}`,...(p=(m=u.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};const D=["Default","WithQuery","Disabled"];export{t as Default,u as Disabled,a as WithQuery,D as __namedExportsOrder,y as default};
