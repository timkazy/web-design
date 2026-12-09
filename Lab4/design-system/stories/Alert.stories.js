import '../components/molecules/Alert.css';

export default {
  title: 'Molecules/Alert',
  argTypes: {
    title: { control: 'text' },
    message: { control: 'text' },
    variant: {
      control: { type: 'select' },
      options: ['info', 'success', 'warning', 'danger'],
    },
  },
};

const Template = ({ title, message, variant = 'info' }) => {
  const el = document.createElement('div');
  el.className = `ds-alert ds-alert--${variant}`;
  el.setAttribute('role', variant === 'danger' ? 'alert' : 'status');
  el.innerHTML = `
    <div class="ds-alert__title">${title}</div>
    <div class="ds-alert__message">${message}</div>
  `;
  return el;
};

export const Info = Template.bind({});
Info.args = {
  title: 'Обновлён набор Spider 1.0',
  message: 'Добавлено 120 новых многотабличных запросов для диалекта PostgreSQL.',
  variant: 'info',
};

export const Success = Template.bind({});
Success.args = {
  title: 'Прогон бенчмарка завершён',
  message: 'Модель показала 87.4% Execution Accuracy на 1 034 задачах.',
  variant: 'success',
};

export const Warning = Template.bind({});
Warning.args = {
  title: 'Превышен лимит времени выполнения',
  message: '14 запросов завершились по таймауту 5 секунд и помечены как неуспешные.',
  variant: 'warning',
};

export const Danger = Template.bind({});
Danger.args = {
  title: 'Ошибка подключения к базе оценки',
  message: 'Не удалось установить соединение с контейнером PostgreSQL. Проверьте конфигурацию.',
  variant: 'danger',
};
