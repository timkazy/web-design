import '../components/atoms/Button.css';

export default {
  title: 'Atoms/Button',
  argTypes: {
    label: { control: 'text' },
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'ghost', 'danger'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
  },
};

const Template = ({ label, variant = 'primary', size = 'md', disabled = false }) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `ds-btn ds-btn--${variant} ds-btn--${size}`;
  btn.disabled = disabled;
  btn.textContent = label;
  return btn;
};

export const Primary = Template.bind({});
Primary.args = {
  label: 'Запустить бенчмарк',
  variant: 'primary',
  size: 'md',
  disabled: false,
};

export const Secondary = Template.bind({});
Secondary.args = {
  label: 'Экспорт отчёта',
  variant: 'secondary',
  size: 'md',
  disabled: false,
};

export const Ghost = Template.bind({});
Ghost.args = {
  label: 'Подробнее о датасете',
  variant: 'ghost',
  size: 'md',
  disabled: false,
};

export const Danger = Template.bind({});
Danger.args = {
  label: 'Удалить прогон',
  variant: 'danger',
  size: 'md',
  disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
  label: 'Выполняется...',
  variant: 'primary',
  size: 'md',
  disabled: true,
};

export const Sizes = () => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display: flex; align-items: center; gap: 12px;';
  ['sm', 'md', 'lg'].forEach((size) => {
    wrap.appendChild(Template({ label: `Размер ${size.toUpperCase()}`, variant: 'primary', size }));
  });
  return wrap;
};
