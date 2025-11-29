# React: Stateful vs Stateless Components

Невеликий навчальний проєкт на React, створений за допомогою Vite.  
Демонструє різницю між stateful (компоненти зі станом) та stateless (компоненти без стану), а також приклад класового компонента.

## 🚀 Технології

- React
- Vite
- JavaScript (ES6+)

## 🧩 Компоненти

- `StatelessMessage` — stateless компонент, який отримує дані через `props` та відображає їх.
- `StatefulCounter` — stateful компонент з локальним станом (`useState`), реалізує лічильник.
- `ClassCounter` — класовий компонент (опціонально), який відтворює функціональність лічильника за допомогою `this.state`.

## 🛠 Встановлення та запуск

```bash
git clone https://github.com/Irynaqq/HW39-stateful-stateless.git

cd HW39-stateful-stateless

npm install

npm run dev
