import '../components/molecules/MetricCard.css';

export default {
  title: 'Molecules/MetricCard',
  argTypes: {
    label: { control: 'text' },
    value: { control: 'text' },
    delta: { control: 'text' },
    trend: {
      control: { type: 'select' },
      options: ['positive', 'negative'],
    },
  },
};

const Template = ({ label, value, delta = '', trend = 'positive' }) => {
  const card = document.createElement('article');
  card.className = 'ds-metric-card';
  card.innerHTML = `
    <div class="ds-metric-card__label">${label}</div>
    <div class="ds-metric-card__row">
      <div class="ds-metric-card__value">${value}</div>
      ${delta ? `<span class="ds-metric-card__delta ds-metric-card__delta--${trend}">${delta}</span>` : ''}
    </div>
  `;
  return card;
};

export const ExecutionAccuracy = Template.bind({});
ExecutionAccuracy.args = {
  label: 'Execution Accuracy (avg)',
  value: '84.6%',
  delta: '+3.2%',
  trend: 'positive',
};

export const AvgLatency = Template.bind({});
AvgLatency.args = {
  label: 'Средняя задержка (P50)',
  value: '1.18 с',
  delta: '-0.24 с',
  trend: 'positive',
};

export const SyntaxErrors = Template.bind({});
SyntaxErrors.args = {
  label: 'Ошибки синтаксиса SQL',
  value: '4.1%',
  delta: '+0.6%',
  trend: 'negative',
};
