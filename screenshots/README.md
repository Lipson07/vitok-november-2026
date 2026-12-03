# Скриншоты рабочей сборки

| Снимок | Сценарий |
| --- | --- |
| [01-catalog.png](01-catalog.png) | Каталог, фильтры и сортировка от коротких записей к длинным |
| [02-video.png](02-video.png) | Big Buck Bunny после перемотки, таймлайн и управление окном |
| [03-registration.png](03-registration.png) | Регистрация, пустая форма |
| [04-playlist.png](04-playlist.png) | Сохранённый плейлист с двумя записями |
| [05-mobile-player.png](05-mobile-player.png) | «Гимнопедия № 3» на экране шириной 390 px |

Снимки получены из Chromium на локальном сервере с временной SQLite. Для повторения выполните в папке `code`:

```sh
npm install --no-save --package-lock=false playwright@1.65.1
npx playwright install chromium
node docs/capture-submission.cjs
```
