A/B Test Conversion Rate — Interactive Analytics Chart

Интерактивная диаграмма для визуализации коэффициента конверсии в A/B-тестировании.
Проект разработан как тестовое задание на позицию frontend-разработчика.

🚀 Живой демо-сайт

👉 https://sulaev.github.io/ab-test-chart/

📊 Функциональность
Обязательные требования — выполнено ✔

✔ Конверсия рассчитывается как (conversions / visits) * 100
✔ Линейный график коэффициента конверсии
✔ Отображение всех значений в процентах
✔ Подсказка (tooltip) при наведении
✔ Вертикальная бегущая линия при hover (cursor tracking)
✔ Нельзя отключить все вариации — всегда активна хотя бы одна
✔ Оси X и Y адаптируются к выбранным вариациям
✔ Переключение масштаба Day / Week
✔ Адаптивность интерфейса под экраны от 671 до 1300px
✔ Селектор вариаций A / B / C

Дополнительные реализованные функции (бонусы) 🎁

✔ Zoom графика (component: Brush)
✔ Reset zoom (сброс масштабирования)
✔ Стили графика:

Line

Smooth (monotone)

Area

✔ Переключение светлой / тёмной темы
✔ Экспорт графика в PNG

🧠 Данные

Система использует public/data.json, вида:

{
  "date": "2025-01-14",
  "variation": "A",
  "visits": 1533,
  "conversions": 182
}

🛠 Используемые технологии

React

TypeScript

Recharts

Vite

CSS Modules

html2canvas (экспорт PNG)

gh-pages (деплой на GitHub Pages)
```
📂 Структура проекта
.
├── public/
│   └── data.json
├── src/
│   ├── App.tsx
│   ├── types/
│   │   └── index.ts
│   ├── hooks/
│   │   └── useChartData.ts
│   ├── components/
│   │   ├── ChartControls.tsx
│   │   ├── ConversionChart.tsx
│   │   └── Layout.tsx
│   ├── styles/
│   │   ├── App.module.css
│   │   ├── ChartControls.module.css
│   │   ├── ConversionChart.module.css
│   │   └── global.css
│   └── main.tsx
└── README.md
```

🧩 Архитектура

useChartData() — преобразование исходных данных в структуру для графика

ConversionChart — отрисовка графика

ChartControls — UI-элементы управления

App.tsx — логика состояния (вариации, темы, масштаб, стиль графика)

Layout.tsx — каркас страницы

💻 Локальный запуск
```
git clone https://github.com/Sulaev/ab-test-chart.git
cd ab-test-chart
npm install
npm run dev
```

Приложение поднимется по адресу:
http://localhost:5173

🌐 Деплой на GitHub Pages

Проект уже задеплоен по адресу:
https://sulaev.github.io/ab-test-chart/

Для обновления версии:
```
npm run build
npm run deploy
```
🧪 Проверка соответствия макету (mockup.sketch)

Вёрстка приближена к UI-структуре из mockup.sketch. При необходимости интервалов, шрифтов и цветов — возможна доработка под пиксель-перфект формат.

🙋‍♂️ Автор

Frontend-разработчик: Егор Сулаев

GitHub: https://github.com/Sulaev

Демо: https://sulaev.github.io/ab-test-chart/
