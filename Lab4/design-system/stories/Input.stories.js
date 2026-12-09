import '../components/atoms/Input.css';

export default {
  title: 'Atoms/Input',
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

const Template = ({ label, placeholder, value = '', hint = '', error = false, disabled = false }) => {
  const wrap = document.createElement('div');
  wrap.className = 'ds-field';
  wrap.innerHTML = `
    <label class="ds-field__label">${label}</label>
    <input
      class="ds-input ${error ? 'ds-input--error' : ''}"
      type="text"
      placeholder="${placeholder}"
      value="${value}"
      ${disabled ? 'disabled' : ''}
      ${error ? 'aria-invalid="true"' : ''}
    />
    ${hint ? `<span class="ds-field__hint ${error ? 'ds-field__hint--error' : ''}">${hint}</span>` : ''}
  `;
  return wrap;
};

export const Default = Template.bind({});
Default.args = {
  label: 'Название прогона',
  placeholder: 'Например, gpt-4o-spider-dev',
  hint: 'Используйте латиницу, цифры и дефисы',
};

export const ErrorState = Template.bind({});
ErrorState.args = {
  label: 'API-ключ модели',
  placeholder: 'sk-...',
  value: 'invalid-key',
  hint: 'Неверный формат ключа авторизации',
  error: true,
};

export const Disabled = Template.bind({});
Disabled.args = {
  label: 'Целевой диалект SQL',
  placeholder: 'PostgreSQL 16',
  value: 'PostgreSQL 16',
  disabled: true,
};
