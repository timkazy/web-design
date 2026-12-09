/* empty css               */const A={title:"Organisms/Header",parameters:{layout:"fullscreen"},argTypes:{activePage:{control:{type:"select"},options:["Обзор","Датасеты","Прогоны","Сравнение"]},showAction:{control:"boolean"}}},E=["Обзор","Датасеты","Прогоны","Сравнение"],u=({activePage:r="Обзор",showAction:_=!0})=>{const s=document.createElement("header");s.className="ds-header";const v=E.map(t=>`<a href="#" class="ds-header__link ${t===r?"ds-header__link--active":""}" ${t===r?'aria-current="page"':""}>${t}</a>`).join("");return s.innerHTML=`
    <a href="#" class="ds-header__brand">
      <span class="ds-header__logo">SQL</span>
      <span>TextToSql Benchmark</span>
    </a>
    <nav class="ds-header__nav" aria-label="Основная навигация">
      ${v}
    </nav>
    <div class="ds-header__actions">
      ${_?'<button type="button" class="ds-btn ds-btn--primary ds-btn--sm">Новый прогон</button>':'<button type="button" class="ds-btn ds-btn--secondary ds-btn--sm">Войти</button>'}
    </div>
  `,s},e=u.bind({});e.args={activePage:"Обзор",showAction:!0};const a=u.bind({});a.args={activePage:"Прогоны",showAction:!0};const n=u.bind({});n.args={activePage:"Датасеты",showAction:!1};var d,c,o;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`({
  activePage = 'Обзор',
  showAction = true
}) => {
  const header = document.createElement('header');
  header.className = 'ds-header';
  const linksHtml = NAV_ITEMS.map(item => \`<a href="#" class="ds-header__link \${item === activePage ? 'ds-header__link--active' : ''}" \${item === activePage ? 'aria-current="page"' : ''}>\${item}</a>\`).join('');
  header.innerHTML = \`
    <a href="#" class="ds-header__brand">
      <span class="ds-header__logo">SQL</span>
      <span>TextToSql Benchmark</span>
    </a>
    <nav class="ds-header__nav" aria-label="Основная навигация">
      \${linksHtml}
    </nav>
    <div class="ds-header__actions">
      \${showAction ? '<button type="button" class="ds-btn ds-btn--primary ds-btn--sm">Новый прогон</button>' : '<button type="button" class="ds-btn ds-btn--secondary ds-btn--sm">Войти</button>'}
    </div>
  \`;
  return header;
}`,...(o=(c=e.parameters)==null?void 0:c.docs)==null?void 0:o.source}}};var i,l,h;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`({
  activePage = 'Обзор',
  showAction = true
}) => {
  const header = document.createElement('header');
  header.className = 'ds-header';
  const linksHtml = NAV_ITEMS.map(item => \`<a href="#" class="ds-header__link \${item === activePage ? 'ds-header__link--active' : ''}" \${item === activePage ? 'aria-current="page"' : ''}>\${item}</a>\`).join('');
  header.innerHTML = \`
    <a href="#" class="ds-header__brand">
      <span class="ds-header__logo">SQL</span>
      <span>TextToSql Benchmark</span>
    </a>
    <nav class="ds-header__nav" aria-label="Основная навигация">
      \${linksHtml}
    </nav>
    <div class="ds-header__actions">
      \${showAction ? '<button type="button" class="ds-btn ds-btn--primary ds-btn--sm">Новый прогон</button>' : '<button type="button" class="ds-btn ds-btn--secondary ds-btn--sm">Войти</button>'}
    </div>
  \`;
  return header;
}`,...(h=(l=a.parameters)==null?void 0:l.docs)==null?void 0:h.source}}};var m,b,p;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`({
  activePage = 'Обзор',
  showAction = true
}) => {
  const header = document.createElement('header');
  header.className = 'ds-header';
  const linksHtml = NAV_ITEMS.map(item => \`<a href="#" class="ds-header__link \${item === activePage ? 'ds-header__link--active' : ''}" \${item === activePage ? 'aria-current="page"' : ''}>\${item}</a>\`).join('');
  header.innerHTML = \`
    <a href="#" class="ds-header__brand">
      <span class="ds-header__logo">SQL</span>
      <span>TextToSql Benchmark</span>
    </a>
    <nav class="ds-header__nav" aria-label="Основная навигация">
      \${linksHtml}
    </nav>
    <div class="ds-header__actions">
      \${showAction ? '<button type="button" class="ds-btn ds-btn--primary ds-btn--sm">Новый прогон</button>' : '<button type="button" class="ds-btn ds-btn--secondary ds-btn--sm">Войти</button>'}
    </div>
  \`;
  return header;
}`,...(p=(b=n.parameters)==null?void 0:b.docs)==null?void 0:p.source}}};const $=["Default","RunsActive","GuestView"];export{e as Default,n as GuestView,a as RunsActive,$ as __namedExportsOrder,A as default};
