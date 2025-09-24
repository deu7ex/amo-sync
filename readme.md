# amo-sync

Интеграция с **Google Apps Script** для работы с AmoCRM.
Код собирается из шаблона и деплоится в Apps Script при помощи [clasp](https://github.com/google/clasp).

---

## Структура проекта

```
amo-sync/
├── src/
│ ├── AmoCRM.tpl.gs # шаблон с плейсхолдерами (URL)
│ ├── Code.gs # итоговый код (генерируется автоматически)
│ └── appsscript.json # манифест проекта
├── .clasp.json # настройки clasp (ID проекта GAS)
├── .claspignore # список файлов, которые не пушатся
├── .env # локальные переменные окружения (не пушатся)
├── build.js # скрипт генерации Code.gs из шаблона
├── package.json
└── package-lock.json
```

---

## Установка

```bash
git clone <repo>
cd amo-sync
npm install
```

- Установи глобально clasp:
```
npm install -g @google/clasp
```
- Авторизуйся в Google:
```
clasp login
```

---
## Конфигурация

Все приватные данные хранятся в файле .env (он не попадает в репозиторий):
```
AMO_URL=https://example.amocrm.ru
```

---

## Сборка и деплой
Генерация ``Code.gs``
```
npm run build
```
Этот шаг берёт шаблон ``AmoCRM.tpl.gs`` и заменяет плейсхолдеры (``__URL__`` и др.) на значения из ``.env``.
Результат сохраняется в ``src/Code.gs``.

---
## Пуш в Google Apps Script
Заливает содержимое ``src/`` в Apps Script, игнорируя файлы, указанные в ``.claspignore``.
```
npm run deploy
```
