import '../components/atoms/Input.css';
import '../components/atoms/Button.css';
import '../components/molecules/SearchBar.css';

export default {
  title: 'Molecules/SearchBar',
  argTypes: {
    placeholder: { control: 'text' },
    value: { control: 'text' },
    buttonLabel: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

const Template = ({ placeholder, value = '', buttonLabel = 'Найти', disabled = false }) => {
  const form = document.createElement('form');
  form.className = 'ds-search-bar';
  form.setAttribute('role', 'search');
  form.innerHTML = `
    <input
      class="ds-input"
      type="search"
      aria-label="Поиск по моделям и датасетам"
      placeholder="${placeholder}"
      value="${value}"
      ${disabled ? 'disabled' : ''}
    />
    <button type="submit" class="ds-btn ds-btn--primary ds-btn--md" ${disabled ? 'disabled' : ''}>
      ${buttonLabel}
    </button>
  `;
  form.addEventListener('submit', (e) => e.preventDefault());
  return form;
};

export const Default = Template.bind({});
Default.args = {
  placeholder: 'Поиск модели или датасета...',
  buttonLabel: 'Найти',
  disabled: false,
};

export const WithQuery = Template.bind({});
WithQuery.args = {
  placeholder: 'Поиск модели или датасета...',
  value: 'PostgreSQL Spider',
  buttonLabel: 'Фильтр',
  disabled: false,
};

export const Disabled = Template.bind({});
Disabled.args = {
  placeholder: 'Поиск временно недоступен',
  buttonLabel: 'Найти',
  disabled: true,
};
