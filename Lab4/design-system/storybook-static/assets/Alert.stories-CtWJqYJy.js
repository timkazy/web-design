const A={title:"Molecules/Alert",argTypes:{title:{control:"text"},message:{control:"text"},variant:{control:{type:"select"},options:["info","success","warning","danger"]}}},n=({title:b,message:S,variant:l="info"})=>{const r=document.createElement("div");return r.className=`ds-alert ds-alert--${l}`,r.setAttribute("role",l==="danger"?"alert":"status"),r.innerHTML=`
    <div class="ds-alert__title">${b}</div>
    <div class="ds-alert__message">${S}</div>
  `,r},e=n.bind({});e.args={title:"Обновлён набор Spider 1.0",message:"Добавлено 120 новых многотабличных запросов для диалекта PostgreSQL.",variant:"info"};const t=n.bind({});t.args={title:"Прогон бенчмарка завершён",message:"Модель показала 87.4% Execution Accuracy на 1 034 задачах.",variant:"success"};const s=n.bind({});s.args={title:"Превышен лимит времени выполнения",message:"14 запросов завершились по таймауту 5 секунд и помечены как неуспешные.",variant:"warning"};const a=n.bind({});a.args={title:"Ошибка подключения к базе оценки",message:"Не удалось установить соединение с контейнером PostgreSQL. Проверьте конфигурацию.",variant:"danger"};var i,c,d;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`({
  title,
  message,
  variant = 'info'
}) => {
  const el = document.createElement('div');
  el.className = \`ds-alert ds-alert--\${variant}\`;
  el.setAttribute('role', variant === 'danger' ? 'alert' : 'status');
  el.innerHTML = \`
    <div class="ds-alert__title">\${title}</div>
    <div class="ds-alert__message">\${message}</div>
  \`;
  return el;
}`,...(d=(c=e.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var o,m,g;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`({
  title,
  message,
  variant = 'info'
}) => {
  const el = document.createElement('div');
  el.className = \`ds-alert ds-alert--\${variant}\`;
  el.setAttribute('role', variant === 'danger' ? 'alert' : 'status');
  el.innerHTML = \`
    <div class="ds-alert__title">\${title}</div>
    <div class="ds-alert__message">\${message}</div>
  \`;
  return el;
}`,...(g=(m=t.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var v,u,p;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`({
  title,
  message,
  variant = 'info'
}) => {
  const el = document.createElement('div');
  el.className = \`ds-alert ds-alert--\${variant}\`;
  el.setAttribute('role', variant === 'danger' ? 'alert' : 'status');
  el.innerHTML = \`
    <div class="ds-alert__title">\${title}</div>
    <div class="ds-alert__message">\${message}</div>
  \`;
  return el;
}`,...(p=(u=s.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};var _,$,f;a.parameters={...a.parameters,docs:{...(_=a.parameters)==null?void 0:_.docs,source:{originalSource:`({
  title,
  message,
  variant = 'info'
}) => {
  const el = document.createElement('div');
  el.className = \`ds-alert ds-alert--\${variant}\`;
  el.setAttribute('role', variant === 'danger' ? 'alert' : 'status');
  el.innerHTML = \`
    <div class="ds-alert__title">\${title}</div>
    <div class="ds-alert__message">\${message}</div>
  \`;
  return el;
}`,...(f=($=a.parameters)==null?void 0:$.docs)==null?void 0:f.source}}};const E=["Info","Success","Warning","Danger"];export{a as Danger,e as Info,t as Success,s as Warning,E as __namedExportsOrder,A as default};
