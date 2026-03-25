# Лабораторна робота №6: Робота з API та кастомні хуки в React

**Виконав:** Мітькін Дмитро
**Тема:** Кастомний хук `useFetch`, `AbortController`, `Context API` та Cyberpunk UI.

## 1. Початковий код кастомного хука `useFetch.js`

```javascript
import { useState, useEffect } from 'react';

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const abortController = new AbortController();

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(url, { signal: abortController.signal });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
        setError(null);
      } catch (err) {
        if (err.name === 'AbortError') {
          console.log('Fetch aborted');
        } else {
          setError(err.message);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      abortController.abort();
    };
  }, [url]);

  return { data, isLoading, error };
};

export default useFetch;
```

## 2. Початковий код компонента `CocktailsFeed.jsx`

```javascript
import React from 'react';
import useFetch from '../hooks/useFetch';

const CocktailsFeed = () => {
  const { data, isLoading, error } = useFetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita');

  if (isLoading) {
    return (
      <div className="loader-container">
        <div className="radar"></div>
        <p style={{ marginTop: '20px', color: 'var(--neon-green)' }}>SCANNING DATABASE... SYSTEM INITIALIZING</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-glitch">
        CRITICAL FAILURE: {error}
        <br />
        ACCESS DENIED / DATA CORRUPTED
      </div>
    );
  }

  const cocktails = data?.drinks || [];

  return (
    <div className="cocktail-grid">
      {cocktails.map((drink) => (
        <div key={drink.idDrink} className="cocktail-card">
          <img src={drink.strDrinkThumb} alt={drink.strDrink} className="cocktail-image" />
          <h3 className="cocktail-name">{drink.strDrink}</h3>
          <div style={{ marginTop: '10px', fontSize: '0.8rem', opacity: 0.7 }}>
            ID: {drink.idDrink} | COMPOUND_STABLE
          </div>
        </div>
      ))}
    </div>
  );
};

export default CocktailsFeed;
```

## 3. Відповіді на контрольні запитання

**1. Навіщо використовувати AbortController у useEffect? Як це допомагає уникнути витоків пам'яті?**
`AbortController` використовується для скасування незавершених HTTP-запитів при розмонтуванні компонента. Це усуває загрозу витоків пам'яті (memory leaks) та помилок спроби оновлення стану компонента, який уже не існує на екрані, що могло б призвести до попереджень у консолі та некоректної поведінки додатку.

**2. Поясніть роль тріади станів (loading, error, data) при роботі з мережевими запитами. Чому важливо відображати кожен із них?**
Тріада станів (loading, error, data) гарантує, що користувач завжди розуміє поточний статус системи: він бачить процес завантаження через лоадер, отримує чітке повідомлення у разі критичного збою та бачить результат при успішному отриманні даних. Це критично для забезпечення якісного UX (User Experience) та стабільності інтерфейсу терміналу.

**3. Чому функцію fetch краще розміщувати всередині useEffect, а не просто в тілі компонента?**
Функція `fetch` розміщується всередині `useEffect`, щоб побічні ефекти (запити до зовнішніх мереж) не блокували основний процес рендерингу інтерфейсу. Це гарантує, що запит виконається лише після того, як компонент з'явиться на екрані, а не при кожному ререндері, що дозволяє уникнути нескінченних циклів запитів.

**4. Які переваги використання бібліотеки axios порівняно з нативним fetch для обробки помилок?**
Переваги `axios` над нативним `fetch` полягають у тому, що `axios` автоматично парсить JSON-відповіді та автоматично відхиляє проміси при статусах помилок (наприклад, 404 або 500). Натомість нативний `fetch` вважає відповідь успішною, навіть якщо сервер повернув помилку (якщо з'єднання було встановлено), і вимагає ручної перевірки `response.ok`.

**5. Що таке стан гонитви (Race Condition) в контексті асинхронних запитів у React і як його можна попередити?**
Стан гонитви (Race Condition) виникає, коли результати асинхронних запитів повертаються не в тому порядку, в якому вони були відправлені. Це може призвести до відображення неактуальних або пошкоджених даних (наприклад, коли відповідь на перший запит прийшла пізніше за відповідь на другий). Попередити це можна за допомогою `AbortController` або спеціальних прапорців (`isMounted` чи `ignore`), які скасовують або ігнорують застарілі запити.
