/* empty css               */const $={semantic:{bg:{value:"{color.primitive.gray.50}",type:"color"},surface:{value:"{color.primitive.white}",type:"color"},border:{value:"{color.primitive.gray.200}",type:"color"},text:{value:"{color.primitive.gray.900}",type:"color"},textMuted:{value:"{color.primitive.gray.500}",type:"color"},primary:{value:"{color.primitive.blue.600}",type:"color"},primaryHover:{value:"{color.primitive.blue.700}",type:"color"},primarySubtle:{value:"{color.primitive.blue.50}",type:"color"},success:{value:"{color.primitive.green.600}",type:"color"},successSubtle:{value:"{color.primitive.green.50}",type:"color"},warning:{value:"{color.primitive.amber.600}",type:"color"},warningSubtle:{value:"{color.primitive.amber.50}",type:"color"},danger:{value:"{color.primitive.red.600}",type:"color"},dangerSubtle:{value:"{color.primitive.red.50}",type:"color"}}},h={color:$},z={family:{display:{value:"'Manrope', sans-serif",type:"fontFamily"},body:{value:"'Inter', sans-serif",type:"fontFamily"},mono:{value:"'JetBrains Mono', monospace",type:"fontFamily"}},size:{sm:{value:"14px",type:"dimension"},base:{value:"16px",type:"dimension"},lg:{value:"20px",type:"dimension"},xl:{value:"25px",type:"dimension"}}},c={font:z},w={xs:{value:"4px",type:"dimension"},sm:{value:"8px",type:"dimension"},md:{value:"16px",type:"dimension"},lg:{value:"24px",type:"dimension"},xl:{value:"32px",type:"dimension"}},k={sm:{value:"4px",type:"dimension"},md:{value:"8px",type:"dimension"},lg:{value:"12px",type:"dimension"},pill:{value:"999px",type:"dimension"}},p={spacing:w,radii:k},S={title:"Foundation/Tokens",parameters:{layout:"padded"}};function s(t,i){const e=document.createElement("section");return e.style.cssText="font-family: var(--font-family-body, Inter, sans-serif); color: var(--color-semantic-text, #0F172A); margin-bottom: 32px;",e.innerHTML=`
    <h2 style="font-family: var(--font-family-display, Manrope, sans-serif); font-size: 20px; margin: 0 0 16px;">${t}</h2>
    ${i}
  `,e}const n=()=>{const i=Object.entries(h.color.semantic).map(([e,o])=>{const l=`--color-semantic-${e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`;return`
        <div style="border: 1px solid var(--color-semantic-border); border-radius: var(--radii-md); overflow: hidden; background: var(--color-semantic-surface);">
          <div style="height: 56px; background: var(${l}); border-bottom: 1px solid var(--color-semantic-border);"></div>
          <div style="padding: 10px;">
            <div style="font-weight: 600; font-size: 13px;">${e}</div>
            <div style="font-family: var(--font-family-mono); font-size: 11px; color: var(--color-semantic-text-muted);">${l}</div>
            <div style="font-family: var(--font-family-mono); font-size: 11px; color: var(--color-semantic-text-muted);">${o.value}</div>
          </div>
        </div>
      `}).join("");return s("Семантические цветовые токены",`<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 12px;">${i}</div>`)},a=()=>{const t=Object.entries(c.font.size).map(([e,o])=>`
      <div style="display: flex; align-items: baseline; gap: 16px; padding: 10px 0; border-bottom: 1px solid var(--color-semantic-border);">
        <code style="min-width: 140px; font-family: var(--font-family-mono); font-size: 12px; color: var(--color-semantic-text-muted);">--font-size-${e} (${o.value})</code>
        <span style="font-size: var(--font-size-${e}); font-family: var(--font-family-display);">TextToSql Benchmark — Оценка SQL-запросов</span>
      </div>
    `).join(""),i=Object.entries(c.font.family).map(([e,o])=>`
      <div style="padding: 8px 0;">
        <code style="font-family: var(--font-family-mono); font-size: 12px; color: var(--color-semantic-text-muted);">--font-family-${e}</code>:
        <span style="font-family: var(--font-family-${e}); margin-left: 8px;">${o.value} — SELECT * FROM runs LIMIT 10;</span>
      </div>
    `).join("");return s("Типографика",`${i}<div style="margin-top: 16px;">${t}</div>`)},r=()=>{const t=Object.entries(p.spacing).map(([e,o])=>`
      <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 10px;">
        <code style="min-width: 150px; font-family: var(--font-family-mono); font-size: 12px;">--spacing-${e} (${o.value})</code>
        <div style="height: 16px; width: var(--spacing-${e}); background: var(--color-semantic-primary); border-radius: 4px;"></div>
      </div>
    `).join(""),i=Object.entries(p.radii).map(([e,o])=>`
      <div style="display: inline-flex; flex-direction: column; align-items: center; gap: 6px; margin-right: 16px;">
        <div style="width: 64px; height: 40px; background: var(--color-semantic-primary-subtle); border: 2px solid var(--color-semantic-primary); border-radius: var(--radii-${e});"></div>
        <code style="font-family: var(--font-family-mono); font-size: 11px;">${e} (${o.value})</code>
      </div>
    `).join("");return s("Отступы и радиусы скругления",`${t}<div style="margin-top: 20px;">${i}</div>`)};var d,m,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`() => {
  const semanticEntries = Object.entries(colorsJson.color.semantic);
  const cards = semanticEntries.map(([name, token]) => {
    const varName = \`--color-semantic-\${name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}\`;
    return \`
        <div style="border: 1px solid var(--color-semantic-border); border-radius: var(--radii-md); overflow: hidden; background: var(--color-semantic-surface);">
          <div style="height: 56px; background: var(\${varName}); border-bottom: 1px solid var(--color-semantic-border);"></div>
          <div style="padding: 10px;">
            <div style="font-weight: 600; font-size: 13px;">\${name}</div>
            <div style="font-family: var(--font-family-mono); font-size: 11px; color: var(--color-semantic-text-muted);">\${varName}</div>
            <div style="font-family: var(--font-family-mono); font-size: 11px; color: var(--color-semantic-text-muted);">\${token.value}</div>
          </div>
        </div>
      \`;
  }).join('');
  return createSection('Семантические цветовые токены', \`<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 12px;">\${cards}</div>\`);
}`,...(u=(m=n.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var v,y,f;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`() => {
  const sizes = Object.entries(typographyJson.font.size).map(([name, token]) => \`
      <div style="display: flex; align-items: baseline; gap: 16px; padding: 10px 0; border-bottom: 1px solid var(--color-semantic-border);">
        <code style="min-width: 140px; font-family: var(--font-family-mono); font-size: 12px; color: var(--color-semantic-text-muted);">--font-size-\${name} (\${token.value})</code>
        <span style="font-size: var(--font-size-\${name}); font-family: var(--font-family-display);">TextToSql Benchmark — Оценка SQL-запросов</span>
      </div>
    \`).join('');
  const families = Object.entries(typographyJson.font.family).map(([name, token]) => \`
      <div style="padding: 8px 0;">
        <code style="font-family: var(--font-family-mono); font-size: 12px; color: var(--color-semantic-text-muted);">--font-family-\${name}</code>:
        <span style="font-family: var(--font-family-\${name}); margin-left: 8px;">\${token.value} — SELECT * FROM runs LIMIT 10;</span>
      </div>
    \`).join('');
  return createSection('Типографика', \`\${families}<div style="margin-top: 16px;">\${sizes}</div>\`);
}`,...(f=(y=a.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var x,g,b;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`() => {
  const spacingRows = Object.entries(spacingJson.spacing).map(([name, token]) => \`
      <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 10px;">
        <code style="min-width: 150px; font-family: var(--font-family-mono); font-size: 12px;">--spacing-\${name} (\${token.value})</code>
        <div style="height: 16px; width: var(--spacing-\${name}); background: var(--color-semantic-primary); border-radius: 4px;"></div>
      </div>
    \`).join('');
  const radiiRows = Object.entries(spacingJson.radii).map(([name, token]) => \`
      <div style="display: inline-flex; flex-direction: column; align-items: center; gap: 6px; margin-right: 16px;">
        <div style="width: 64px; height: 40px; background: var(--color-semantic-primary-subtle); border: 2px solid var(--color-semantic-primary); border-radius: var(--radii-\${name});"></div>
        <code style="font-family: var(--font-family-mono); font-size: 11px;">\${name} (\${token.value})</code>
      </div>
    \`).join('');
  return createSection('Отступы и радиусы скругления', \`\${spacingRows}<div style="margin-top: 20px;">\${radiiRows}</div>\`);
}`,...(b=(g=r.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};const E=["Colors","Typography","SpacingAndRadii"];export{n as Colors,r as SpacingAndRadii,a as Typography,E as __namedExportsOrder,S as default};
