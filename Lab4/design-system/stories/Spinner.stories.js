import '../components/atoms/Spinner.css';

export default {
  title: 'Atoms/Spinner',
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    label: { control: 'text' },
  },
};

const Template = ({ size = 'md', label = 'Загрузка результатов бенчмарка' }) => {
  const el = document.createElement('span');
  el.className = `ds-spinner ds-spinner--${size}`;
  el.setAttribute('role', 'status');
  el.setAttribute('aria-label', label);
  return el;
};

export const Small = Template.bind({});
Small.args = { size: 'sm' };

export const Medium = Template.bind({});
Medium.args = { size: 'md' };

export const Large = Template.bind({});
Large.args = { size: 'lg' };
