import '../components/atoms/Tag.css';

export default {
  title: 'Atoms/Tag',
  argTypes: {
    label: { control: 'text' },
    active: { control: 'boolean' },
    removable: { control: 'boolean' },
  },
};

const Template = ({ label, active = false, removable = false }) => {
  const tag = document.createElement('span');
  tag.className = `ds-tag ${active ? 'ds-tag--active' : ''}`;
  tag.innerHTML = `
    <span>${label}</span>
    ${removable ? '<button type="button" class="ds-tag__remove" aria-label="Удалить тег">&times;</button>' : ''}
  `;
  return tag;
};

export const Default = Template.bind({});
Default.args = { label: 'PostgreSQL', active: false, removable: false };

export const Active = Template.bind({});
Active.args = { label: 'Spider 1.0', active: true, removable: false };

export const Removable = Template.bind({});
Removable.args = { label: 'BIRD-SQL', active: true, removable: true };
