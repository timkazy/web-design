import '../components/atoms/Badge.css';
import '../components/atoms/Tag.css';
import '../components/atoms/Spinner.css';
import '../components/atoms/Button.css';
import '../components/organisms/RunsTable.css';

export default {
  title: 'Organisms/RunsTable',
  argTypes: {
    state: {
      control: { type: 'select' },
      options: ['populated', 'loading', 'empty'],
    },
  },
};

const SAMPLE_RUNS = [
  { model: 'GPT-4o', dataset: 'Spider 1.0', accuracy: '87.4%', latency: '1.12 с', status: 'Завершён', variant: 'success' },
  { model: 'Claude 3.5 Sonnet', dataset: 'BIRD-SQL', accuracy: '85.9%', latency: '1.34 с', status: 'Завершён', variant: 'success' },
  { model: 'Llama 3.1 70B', dataset: 'Spider 1.0', accuracy: '79.2%', latency: '0.86 с', status: 'Выполняется', variant: 'info' },
  { model: 'SQLCoder-34B', dataset: 'BIRD-SQL', accuracy: '68.5%', latency: '2.41 с', status: 'Таймаут', variant: 'warning' },
];

const Template = ({ state = 'populated' }) => {
  const wrap = document.createElement('div');
  wrap.className = 'ds-runs-table-wrap';

  if (state === 'loading') {
    wrap.innerHTML = `
      <div class="ds-runs-table__state">
        <span class="ds-spinner ds-spinner--md" role="status" aria-label="Загрузка таблицы прогонов"></span>
        <span>Загрузка результатов прогонов...</span>
      </div>
    `;
    return wrap;
  }

  if (state === 'empty') {
    wrap.innerHTML = `
      <div class="ds-runs-table__state">
        <span>Прогоны по выбранным фильтрам не найдены.</span>
        <button type="button" class="ds-btn ds-btn--secondary ds-btn--sm">Сбросить фильтры</button>
      </div>
    `;
    return wrap;
  }

  const rowsHtml = SAMPLE_RUNS.map(
    (run) => `
    <tr>
      <td><strong>${run.model}</strong></td>
      <td><span class="ds-tag">${run.dataset}</span></td>
      <td class="ds-runs-table__mono">${run.accuracy}</td>
      <td class="ds-runs-table__mono">${run.latency}</td>
      <td><span class="ds-badge ds-badge--${run.variant}">${run.status}</span></td>
    </tr>
  `
  ).join('');

  wrap.innerHTML = `
    <table class="ds-runs-table">
      <thead>
        <tr>
          <th>Модель</th>
          <th>Датасет</th>
          <th>Execution Accuracy</th>
          <th>Задержка (P50)</th>
          <th>Статус</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  `;
  return wrap;
};

export const Populated = Template.bind({});
Populated.args = { state: 'populated' };

export const Loading = Template.bind({});
Loading.args = { state: 'loading' };

export const Empty = Template.bind({});
Empty.args = { state: 'empty' };
