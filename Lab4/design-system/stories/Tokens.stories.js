import colorsJson from '../tokens/colors.json';
import typographyJson from '../tokens/typography.json';
import spacingJson from '../tokens/spacing.json';
import '../generated/tokens.css';

export default {
  title: 'Foundation/Tokens',
  parameters: {
    layout: 'padded',
  },
};

function createSection(title, contentHtml) {
  const section = document.createElement('section');
  section.style.cssText = 'font-family: var(--font-family-body, Inter, sans-serif); color: var(--color-semantic-text, #0F172A); margin-bottom: 32px;';
  section.innerHTML = `
    <h2 style="font-family: var(--font-family-display, Manrope, sans-serif); font-size: 20px; margin: 0 0 16px;">${title}</h2>
    ${contentHtml}
  `;
  return section;
}

export const Colors = () => {
  const semanticEntries = Object.entries(colorsJson.color.semantic);
  const cards = semanticEntries
    .map(([name, token]) => {
      const varName = `--color-semantic-${name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}`;
      return `
        <div style="border: 1px solid var(--color-semantic-border); border-radius: var(--radii-md); overflow: hidden; background: var(--color-semantic-surface);">
          <div style="height: 56px; background: var(${varName}); border-bottom: 1px solid var(--color-semantic-border);"></div>
          <div style="padding: 10px;">
            <div style="font-weight: 600; font-size: 13px;">${name}</div>
            <div style="font-family: var(--font-family-mono); font-size: 11px; color: var(--color-semantic-text-muted);">${varName}</div>
            <div style="font-family: var(--font-family-mono); font-size: 11px; color: var(--color-semantic-text-muted);">${token.value}</div>
          </div>
        </div>
      `;
    })
    .join('');

  return createSection(
    'Семантические цветовые токены',
    `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 12px;">${cards}</div>`
  );
};

export const Typography = () => {
  const sizes = Object.entries(typographyJson.font.size)
    .map(
      ([name, token]) => `
      <div style="display: flex; align-items: baseline; gap: 16px; padding: 10px 0; border-bottom: 1px solid var(--color-semantic-border);">
        <code style="min-width: 140px; font-family: var(--font-family-mono); font-size: 12px; color: var(--color-semantic-text-muted);">--font-size-${name} (${token.value})</code>
        <span style="font-size: var(--font-size-${name}); font-family: var(--font-family-display);">TextToSql Benchmark — Оценка SQL-запросов</span>
      </div>
    `
    )
    .join('');

  const families = Object.entries(typographyJson.font.family)
    .map(
      ([name, token]) => `
      <div style="padding: 8px 0;">
        <code style="font-family: var(--font-family-mono); font-size: 12px; color: var(--color-semantic-text-muted);">--font-family-${name}</code>:
        <span style="font-family: var(--font-family-${name}); margin-left: 8px;">${token.value} — SELECT * FROM runs LIMIT 10;</span>
      </div>
    `
    )
    .join('');

  return createSection('Типографика', `${families}<div style="margin-top: 16px;">${sizes}</div>`);
};

export const SpacingAndRadii = () => {
  const spacingRows = Object.entries(spacingJson.spacing)
    .map(
      ([name, token]) => `
      <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 10px;">
        <code style="min-width: 150px; font-family: var(--font-family-mono); font-size: 12px;">--spacing-${name} (${token.value})</code>
        <div style="height: 16px; width: var(--spacing-${name}); background: var(--color-semantic-primary); border-radius: 4px;"></div>
      </div>
    `
    )
    .join('');

  const radiiRows = Object.entries(spacingJson.radii)
    .map(
      ([name, token]) => `
      <div style="display: inline-flex; flex-direction: column; align-items: center; gap: 6px; margin-right: 16px;">
        <div style="width: 64px; height: 40px; background: var(--color-semantic-primary-subtle); border: 2px solid var(--color-semantic-primary); border-radius: var(--radii-${name});"></div>
        <code style="font-family: var(--font-family-mono); font-size: 11px;">${name} (${token.value})</code>
      </div>
    `
    )
    .join('');

  return createSection('Отступы и радиусы скругления', `${spacingRows}<div style="margin-top: 20px;">${radiiRows}</div>`);
};
