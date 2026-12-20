# Dashad Group · портал агента

Статический сайт (GitHub Pages) для агентов застройщика Dashad Group (Северный Кипр): Selaron Residence, Richmond Park, Golden Life Residence. Подбор юнитов, калькулятор рассрочки по планам застройщика (скидки по плану, гарантия аренды, до и после ключей), расходы покупателя, КП в PDF (с логотипом Dashad или под брендом агентства), оформленный текст для WhatsApp. Пять языков: русский, английский, турецкий, польский, немецкий. Фирменный стиль Dashad: белый, графит #222326 и оранжевый #E8622A, Archivo + Montserrat.

- `data.js` собирается скриптом `build/build_data.py` из `build/data.tpl.js` (тексты, планы оплаты) и `build/units.json` (юниты; `build/make_units.py` читает прайс-листы из папки `build/src/`, которая не попадает в репозиторий).
- `app.js` — интерфейс, `pdf.js` — КП на canvas, `style.css` — стили, `i18n.js` + `i18n/dict.js` — переводы.
- `backend/` — сервер на Google Таблице и Apps Script: аккаунты агентов, КП, статусы юнитов, админка (`#/admin`). Инструкция: `backend/SETUP.md`. Пароль админки задаётся только в Apps Script.
- `tests/` — проверки на Playwright с локальной копией сервера (`tests/mock/server.js`).
