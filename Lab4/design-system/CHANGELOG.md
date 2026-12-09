# Changelog

Все значимые изменения дизайн-системы **TextToSql Benchmark** документируются в этом файле.
Формат основан на [Keep a Changelog](https://keepachangelog.com/ru/1.1.0/), а версионирование следует [Semantic Versioning](https://semver.org/lang/ru/).

## [1.0.0] - 2026-11-09

### Добавлено
- Дизайн-токены в формате W3C Design Tokens (`tokens/colors.json`, `tokens/typography.json`, `tokens/spacing.json`) с разделением на примитивные и семантические значения.
- Скрипт автоматической генерации CSS-переменных (`scripts/build-tokens.mjs` -> `generated/tokens.css`) с разрешением ссылок между токенами.
- Документация токенов в Storybook (`Foundation/Tokens`: цвета, типографика, отступы и радиусы).
- Библиотека из 10 компонентов по методологии Atomic Design и интерактивные истории Storybook для каждого:
  - **Atoms (5):** `Button`, `Badge`, `Input`, `Tag`, `Spinner`.
  - **Molecules (3):** `MetricCard`, `SearchBar`, `Alert`.
  - **Organisms (2):** `Header`, `RunsTable`.
- Конфигурация Storybook (`.storybook/main.js`, `.storybook/preview.js`) с автоматическим подключением сгенерированных токенов.
