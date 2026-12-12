import { useState, useEffect, useRef, useMemo } from "react";

import css from "./AppUseMemo.module.css";


//? Хук useMemo призначений для кешування
//? мемоізації) результатів обчислень між рендерами компонента.

//? Його основне завдання — не виконувати повторно
//? складних обчислень, якщо дані,
//? від яких залежить результат, не змінилися.


//? Найчастіше useRef використовують для:
//?    1. Зберігання будь-яких значень, які повинні зберігатися між рендерами, але не повинні впливати на відображення JSX.
//?    2. Отримання доступу до DOM-елементів.
//?    3. Зберігання ідентифікаторів таймерів(setInterval, setTimeout).
//?    4. Зберігання попереднього значення state або props.

//todo: Для 2.1.(2.2.)Приклад складних обчислень
const products = [
    { id: 1, name: '✈️F4U Corsair', price: 1800 },
    { id: 2, name: '✈️P-51 Mustang', price: 2500 },
    { id: 3, name: '✈️Spitfire', price: 1500 },
    { id: 4, name: '✈️Bf 109', price: 2200 }
];


export const AppUseMemo = () => {
    console.log(
        '%c Вивчаємо хук useMemo ',
        'color: white; background-color: #D33F49',
    );

    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 0.Синтаксис useMemo --------- ',
        'color: #D33F49',
    );
    //todo: У useMemo два аргументи:
    //todo:     1. Функція, у якій виконується обчислення.
    //todo:     2. Масив залежностей, від яких залежить результат обчислення.
    // const cachedValue = useMemo(() => {
    //     return someCalculation();
    // }, [dependencies]);
    //todo:  () => { ... } - функція, результат виконання якої потрібно кешувати.
    //todo:  return - повертає результат обчислення.
    //todo:  [dependencies] – масив залежностей, які React відстежує.

    //! React порівнює кожну залежність із попереднім рендером за допомогою Object.is.
    //! Якщо залежність не змінилася, React повертає раніше збережений результат.
    //! Якщо хоч одна залежність змінилася, React повторно виконує функцію обчислення та зберігає новий результат.


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 1.Розуміння принципу роботи useMemo --------- ',
        'color: #D33F49',
    );
    const [count, setCount] = useState(0);
    const [name, setName] = useState('Павло');

    //! Формуємо привітання з name
    const greeting = useMemo(() => {
        console.log('🔄Виконується обчислення greeting');
        return `Привіт, ${name}!`;
    }, [name]);

    console.log("👤greeting:", greeting);


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 2.1.Приклад складних обчислень (❌без useMemo) --------- ',
        'color: #D33F49',
    );
    const [maxPrice21, setMaxPrice21] = useState(2000);
    const [count21, setCount21] = useState(0);

    //! Фільтруємо товари за ціною
    //todo: При кожному рендері компонент виконується filter().
    //todo:     1. Перший рендер – фільтрація виконується.
    //todo:     2. Змінили maxPrice – фільтрація виконується.
    //todo:     3. Збільшили count – фільтрація знову виконується.
    //todo:     4. Ще раз збільшили count – фільтрація знову виконується.
    const filteredProducts21 = products.filter(product => {
        console.log('🔢Виконується фільтрація товарів (❌без useMemo)');
        return product.price <= maxPrice21;
    });


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 2.2.Приклад складних обчислень (✅з useMemo) --------- ',
        'color: #D33F49',
    );
    const [maxPrice22, setMaxPrice22] = useState(2000);
    const [count22, setCount22] = useState(0);

    //! Фільтруємо товари за ціною
    //todo: React запам'ятовує результат фільтрації.
    //todo:     - якщо змінюється Count, фільтрація повторно не виконується.
    //todo:     - якщо змінюється maxPrice, фільтрація виконується заново.
    //todo:     - якщо змінюється інший стан, який не залежить, збережений результат використовується повторно.
    //! Мемоізуємо результат фільтрації товарів - уникаємо непотрібного повторення обчислення
    const filteredProducts22 = useMemo(() => {
        console.log('🔢🔢Виконується фільтрація товарів (✅з useMemo)');
        return products.filter(product =>
            product.price <= maxPrice22
        );
    }, [maxPrice22]);



    return (
        <div style={{ maxWidth: "50%", display: "grid", margin: "0 auto" }}>
            <h1 style={{ color: "darkgrey", textAlign: "center" }} >
                Вивчаємо хук useMemo
            </h1>
            <br />


            {/* //todo: 1.Розуміння принципу роботи useMemo */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <h3 className={css.comparisonTitle}>1.Розуміння принципу роботи useMemo</h3>
                <h2>{greeting}</h2>
                <br />
                <p>Лічильник: {count}</p>
                <br />
                <button
                    style={{ backgroundColor: "darkred" }}
                    onClick={() => setCount(prev => prev + 1)}
                >
                    Збільшити лічильник
                </button>
                <br />
                <button onClick={() => setName('Михайло')}>
                    Змінити ім'я на Михайло
                </button>
                <br />
                <button onClick={() => setName('Владислав')}>
                    Змінити ім'я на Владислав
                </button>
                <br />
                <button onClick={() => setName('Антон')}>
                    Змінити ім'я на Антон
                </button>
                <br />
            </div>


            {/* //todo: 2.1.Приклад складних обчислень (❌без useMemo) */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <h3 className={css.comparisonTitle}>2.1.Приклад складних обчислень (❌без useMemo)</h3>
                
                <h2>Список моделей літаків</h2>
                <p>Максимальна ціна: {maxPrice21}</p>
                <br />
                <button onClick={() => setMaxPrice21(1500)}>
                    До 1500
                </button>
                <br />
                <button onClick={() => setMaxPrice21(2000)}>
                    До 2000
                </button>
                <br />
                <button onClick={() => setMaxPrice21(2500)}>
                    До 2500
                </button>
                <br />

                <h3>Відфільтрований список літаків:</h3>
                {filteredProducts21.map(product => (
                    <p key={product.id}>
                        {product.name} — {product.price}
                    </p>
                ))}
                <br />

                <div style={{ height: 1, outline: "auto" }}></div>
                <br />
                <p>Лічильник: {count21}</p>
                <br />
                <button onClick={() => setCount21(prev => prev + 1)}>
                    Збільшити лічильник
                </button>
                <br />
                <div style={{ height: 1, outline: "auto" }}></div>
                <br />
            </div>


            {/* //todo: 2.2.Приклад складних обчислень (✅з useMemo) */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <h3 className={css.comparisonTitle}>2.2.Приклад складних обчислень (✅з useMemo)</h3>

                <h2>Список моделей літаків</h2>
                <p>Максимальна ціна: {maxPrice22}</p>
                <br />
                <button onClick={() => setMaxPrice22(1500)}>
                    До 1500
                </button>
                <br />
                <button onClick={() => setMaxPrice22(2000)}>
                    До 2000
                </button>
                <br />
                <button onClick={() => setMaxPrice22(2500)}>
                    До 2500
                </button>
                <br />

                <h3>Відфільтрований список літаків:</h3>
                {filteredProducts22.map(product => (
                    <p key={product.id}>
                        {product.name} — {product.price}
                    </p>
                ))}
                <br />

                <div style={{ height: 1, outline: "auto" }}></div>
                <br />
                <p>Лічильник: {count22}</p>
                <br />
                <button onClick={() => setCount22(prev => prev + 1)}>
                    Збільшити лічильник
                </button>
                <br />
                <div style={{ height: 1, outline: "auto" }}></div>
                <br />
            </div>


            {/* //todo: 3.Чим useMemo відрізняється від useEffect? */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <div className={css.comparisonBox}>
                    <h3 className={css.comparisonTitle}>3.Чим useMemo відрізняється від useEffect?</h3>
                    
                    <p className={css.comparisonDescription}>
                        Це дуже важливе питання, оскільки обидва хуки приймають
                        функцію та масив залежностей, але виконують зовсім різні завдання.
                    </p>
                    
                    <table className={css.comparisonTable}>
                        <thead>
                            <tr>
                                <th>useMemo</th>
                                <th>useEffect</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Кешує результат обчислення</td>
                                <td>Виконує побічні ефекти</td>
                            </tr>
                            <tr>
                                <td>Повертає збережене значення</td>
                                <td>Не повертає результат для використання в JSX</td>
                            </tr>
                            <tr>
                                <td>Обчислює значення під час рендерингу</td>
                                <td>Запускає ефект після commit (фіксації змін у DOM)</td>
                            </tr>
                            <tr>
                                <td>Використовується для оптимізації обчислень</td>
                                <td>Використовується для синхронізації із зовнішніми системами</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <br />
            </div>
        </div>
    );
};
