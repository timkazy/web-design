import '../components/atoms/Button.css';
import '../components/organisms/Header.css';

export default {
  title: 'Organisms/Header',
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    activePage: {
      control: { type: 'select' },
      options: ['Обзор', 'Датасеты', 'Прогоны', 'Сравнение'],
    },
    showAction: { control: 'boolean' },
  },
};

const NAV_ITEMS = ['Обзор', 'Датасеты', 'Прогоны', 'Сравнение'];

const Template = ({ activePage = 'Обзор', showAction = true }) => {
  const header = document.createElement('header');
  header.className = 'ds-header';
  const linksHtml = NAV_ITEMS.map(
    (item) =>
      `<a href="#" class="ds-header__link ${item === activePage ? 'ds-header__link--active' : ''}" ${
        item === activePage ? 'aria-current="page"' : ''
      }>${item}</a>`
  ).join('');

  header.innerHTML = `
    <a href="#" class="ds-header__brand">
      <span class="ds-header__logo">SQL</span>
      <span>TextToSql Benchmark</span>
    </a>
    <nav class="ds-header__nav" aria-label="Основная навигация">
      ${linksHtml}
    </nav>
    <div class="ds-header__actions">
      ${
        showAction
          ? '<button type="button" class="ds-btn ds-btn--primary ds-btn--sm">Новый прогон</button>'
          : '<button type="button" class="ds-btn ds-btn--secondary ds-btn--sm">Войти</button>'
      }
    </div>
  `;
  return header;
};

export const Default = Template.bind({});
Default.args = { activePage: 'Обзор', showAction: true };

export const RunsActive = Template.bind({});
RunsActive.args = { activePage: 'Прогоны', showAction: true };

export const GuestView = Template.bind({});
GuestView.args = { activePage: 'Датасеты', showAction: false };
