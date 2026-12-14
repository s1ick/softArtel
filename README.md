# SoftArtel

[![Сборка и тесты](https://github.com/s1ick/softArtel/actions/workflows/build.yml/badge.svg)](https://github.com/s1ick/softArtel/actions/workflows/build.yml)

Прототип рабочего стола на Angular 21. На главной странице можно отфильтровать задачи по продукту и типу, свернуть список и посмотреть, что сейчас в работе. Все колонки используют одну выборку.

Десять примеров находятся в [task-data.ts](src/app/pages/agreed/task-data.ts). В колонке «В работе» показаны задачи со статусом execution. Колонка «На паузе» включает остальные незавершённые задачи. Данные локальные, серверного сохранения нет. Остальные разделы навигации демонстрационные.

## Запуск

```sh
npm ci
npm start
```

Команда `npm run build` создаёт production-сборку.

## Проверка в Chromium

Используйте Node.js 24. После `npm ci` выполните `npx playwright install chromium`, затем `npm test`. Команда соберёт приложение и запустит браузерную проверку. Путь к установленному Chromium можно указать в `CHROMIUM_PATH`.
