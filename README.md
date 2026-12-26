# WebGA

Одностраничный сайт студии WebGA на Next.js 16, React 19 и Tailwind CSS 4. Проект собирается в полностью статический каталог `out` и не требует Node.js/Bun в production.

## Локальная разработка

```bash
bun install
bun run dev
```

Сайт будет доступен по адресу `http://localhost:3000`.

## Проверки

```bash
bun run lint
bun run build
```

После сборки готовые HTML, CSS, JavaScript и изображения находятся в `out`.

Для локального просмотра production-сборки:

```bash
bun run start
```

## Публикация через Docker

```bash
docker build -t webga .
docker run --rm -p 3000:3000 webga
```

Контейнер собирает статический экспорт Next.js и раздаёт его через Nginx на порту `3000`. В панели хостинга укажите `Dockerfile` как способ сборки и порт контейнера `3000`.

`output: "export"` не поддерживает серверные возможности Next.js: cookies, middleware/proxy, Server Actions, ISR и обработчики, зависящие от входящего запроса. Для текущего сайта они не используются.

## Структура

- `app` — страницы, метаданные и глобальные стили;
- `components/layout` — секции главной страницы;
- `components/shared` — навигация, контакты и общие элементы;
- `components/ui` — используемые UI-примитивы;
- `public` — статические изображения и иконки;
- `nginx.conf` — правила раздачи экспорта и кеширования ассетов.
