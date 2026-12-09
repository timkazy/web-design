import '../components/atoms/Badge.css';

export default {
  title: 'Atoms/Badge',
  argTypes: {
    label: { control: 'text' },
    variant: {
      control: { type: 'select' },
      options: ['neutral', 'info', 'success', 'warning', 'danger'],
    },
  },
};

const Template = ({ label, variant = 'neutral' }) => {
  const badge = document.createElement('span');
  badge.className = `ds-badge ds-badge--${variant}`;
  badge.textContent = label;
  return badge;
};

export const Success = Template.bind({});
Success.args = { label: 'Завершён', variant: 'success' };

export const Info = Template.bind({});
Info.args = { label: 'Выполняется', variant: 'info' };

export const Warning = Template.bind({});
Warning.args = { label: 'Таймаут SQL', variant: 'warning' };

export const Danger = Template.bind({});
Danger.args = { label: 'Ошибка синтаксиса', variant: 'danger' };

export const AllVariants = () => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display: flex; gap: 8px; flex-wrap: wrap;';
  [
    ['Черновик', 'neutral'],
    ['Выполняется', 'info'],
    ['Завершён', 'success'],
    ['Таймаут', 'warning'],
    ['Ошибка', 'danger'],
  ].forEach(([label, variant]) => wrap.appendChild(Template({ label, variant })));
  return wrap;
};
