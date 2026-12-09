/* empty css              *//* empty css            *//* empty css                *//* empty css               */const v={title:"Organisms/RunsTable",argTypes:{state:{control:{type:"select"},options:["populated","loading","empty"]}}},y=[{model:"GPT-4o",dataset:"Spider 1.0",accuracy:"87.4%",latency:"1.12 с",status:"Завершён",variant:"success"},{model:"Claude 3.5 Sonnet",dataset:"BIRD-SQL",accuracy:"85.9%",latency:"1.34 с",status:"Завершён",variant:"success"},{model:"Llama 3.1 70B",dataset:"Spider 1.0",accuracy:"79.2%",latency:"0.86 с",status:"Выполняется",variant:"info"},{model:"SQLCoder-34B",dataset:"BIRD-SQL",accuracy:"68.5%",latency:"2.41 с",status:"Таймаут",variant:"warning"}],e=({state:r="populated"})=>{const u=document.createElement("div");if(u.className="ds-runs-table-wrap",r==="loading")return u.innerHTML=`
      <div class="ds-runs-table__state">
        <span class="ds-spinner ds-spinner--md" role="status" aria-label="Загрузка таблицы прогонов"></span>
        <span>Загрузка результатов прогонов...</span>
      </div>
    `,u;if(r==="empty")return u.innerHTML=`
      <div class="ds-runs-table__state">
        <span>Прогоны по выбранным фильтрам не найдены.</span>
        <button type="button" class="ds-btn ds-btn--secondary ds-btn--sm">Сбросить фильтры</button>
      </div>
    `,u;const h=y.map(n=>`
    <tr>
      <td><strong>${n.model}</strong></td>
      <td><span class="ds-tag">${n.dataset}</span></td>
      <td class="ds-runs-table__mono">${n.accuracy}</td>
      <td class="ds-runs-table__mono">${n.latency}</td>
      <td><span class="ds-badge ds-badge--${n.variant}">${n.status}</span></td>
    </tr>
  `).join("");return u.innerHTML=`
    <table class="ds-runs-table">
      <thead>
        <tr>
          <th>Модель</th>
          <th>Датасет</th>
          <th>Execution Accuracy</th>
          <th>Задержка (P50)</th>
          <th>Статус</th>
        </tr>
      </thead>
      <tbody>${h}</tbody>
    </table>
  `,u},t=e.bind({});t.args={state:"populated"};const s=e.bind({});s.args={state:"loading"};const a=e.bind({});a.args={state:"empty"};var d,o,c;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`({
  state = 'populated'
}) => {
  const wrap = document.createElement('div');
  wrap.className = 'ds-runs-table-wrap';
  if (state === 'loading') {
    wrap.innerHTML = \`
      <div class="ds-runs-table__state">
        <span class="ds-spinner ds-spinner--md" role="status" aria-label="Загрузка таблицы прогонов"></span>
        <span>Загрузка результатов прогонов...</span>
      </div>
    \`;
    return wrap;
  }
  if (state === 'empty') {
    wrap.innerHTML = \`
      <div class="ds-runs-table__state">
        <span>Прогоны по выбранным фильтрам не найдены.</span>
        <button type="button" class="ds-btn ds-btn--secondary ds-btn--sm">Сбросить фильтры</button>
      </div>
    \`;
    return wrap;
  }
  const rowsHtml = SAMPLE_RUNS.map(run => \`
    <tr>
      <td><strong>\${run.model}</strong></td>
      <td><span class="ds-tag">\${run.dataset}</span></td>
      <td class="ds-runs-table__mono">\${run.accuracy}</td>
      <td class="ds-runs-table__mono">\${run.latency}</td>
      <td><span class="ds-badge ds-badge--\${run.variant}">\${run.status}</span></td>
    </tr>
  \`).join('');
  wrap.innerHTML = \`
    <table class="ds-runs-table">
      <thead>
        <tr>
          <th>Модель</th>
          <th>Датасет</th>
          <th>Execution Accuracy</th>
          <th>Задержка (P50)</th>
          <th>Статус</th>
        </tr>
      </thead>
      <tbody>\${rowsHtml}</tbody>
    </table>
  \`;
  return wrap;
}`,...(c=(o=t.parameters)==null?void 0:o.docs)==null?void 0:c.source}}};var l,p,i;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`({
  state = 'populated'
}) => {
  const wrap = document.createElement('div');
  wrap.className = 'ds-runs-table-wrap';
  if (state === 'loading') {
    wrap.innerHTML = \`
      <div class="ds-runs-table__state">
        <span class="ds-spinner ds-spinner--md" role="status" aria-label="Загрузка таблицы прогонов"></span>
        <span>Загрузка результатов прогонов...</span>
      </div>
    \`;
    return wrap;
  }
  if (state === 'empty') {
    wrap.innerHTML = \`
      <div class="ds-runs-table__state">
        <span>Прогоны по выбранным фильтрам не найдены.</span>
        <button type="button" class="ds-btn ds-btn--secondary ds-btn--sm">Сбросить фильтры</button>
      </div>
    \`;
    return wrap;
  }
  const rowsHtml = SAMPLE_RUNS.map(run => \`
    <tr>
      <td><strong>\${run.model}</strong></td>
      <td><span class="ds-tag">\${run.dataset}</span></td>
      <td class="ds-runs-table__mono">\${run.accuracy}</td>
      <td class="ds-runs-table__mono">\${run.latency}</td>
      <td><span class="ds-badge ds-badge--\${run.variant}">\${run.status}</span></td>
    </tr>
  \`).join('');
  wrap.innerHTML = \`
    <table class="ds-runs-table">
      <thead>
        <tr>
          <th>Модель</th>
          <th>Датасет</th>
          <th>Execution Accuracy</th>
          <th>Задержка (P50)</th>
          <th>Статус</th>
        </tr>
      </thead>
      <tbody>\${rowsHtml}</tbody>
    </table>
  \`;
  return wrap;
}`,...(i=(p=s.parameters)==null?void 0:p.docs)==null?void 0:i.source}}};var b,m,E;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`({
  state = 'populated'
}) => {
  const wrap = document.createElement('div');
  wrap.className = 'ds-runs-table-wrap';
  if (state === 'loading') {
    wrap.innerHTML = \`
      <div class="ds-runs-table__state">
        <span class="ds-spinner ds-spinner--md" role="status" aria-label="Загрузка таблицы прогонов"></span>
        <span>Загрузка результатов прогонов...</span>
      </div>
    \`;
    return wrap;
  }
  if (state === 'empty') {
    wrap.innerHTML = \`
      <div class="ds-runs-table__state">
        <span>Прогоны по выбранным фильтрам не найдены.</span>
        <button type="button" class="ds-btn ds-btn--secondary ds-btn--sm">Сбросить фильтры</button>
      </div>
    \`;
    return wrap;
  }
  const rowsHtml = SAMPLE_RUNS.map(run => \`
    <tr>
      <td><strong>\${run.model}</strong></td>
      <td><span class="ds-tag">\${run.dataset}</span></td>
      <td class="ds-runs-table__mono">\${run.accuracy}</td>
      <td class="ds-runs-table__mono">\${run.latency}</td>
      <td><span class="ds-badge ds-badge--\${run.variant}">\${run.status}</span></td>
    </tr>
  \`).join('');
  wrap.innerHTML = \`
    <table class="ds-runs-table">
      <thead>
        <tr>
          <th>Модель</th>
          <th>Датасет</th>
          <th>Execution Accuracy</th>
          <th>Задержка (P50)</th>
          <th>Статус</th>
        </tr>
      </thead>
      <tbody>\${rowsHtml}</tbody>
    </table>
  \`;
  return wrap;
}`,...(E=(m=a.parameters)==null?void 0:m.docs)==null?void 0:E.source}}};const $=["Populated","Loading","Empty"];export{a as Empty,s as Loading,t as Populated,$ as __namedExportsOrder,v as default};
