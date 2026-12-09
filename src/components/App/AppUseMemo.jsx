import { useState, useEffect, useRef, useMemo } from "react";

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
    //todo:     2. Масив залежностей, яких залежить результат обчислення.
    // const cachedValue = useMemo(() => {
    //     return someCalculation();
    // }, [dependencies]);
    //todo:   () => { ... } - функція, результат виконання якої потрібно кешувати.
    //todo:   return - повертає результат обчислення.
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
        console.log('Виконується обчислення greeting');
        return `Привіт, ${name}!`;
    }, [name]);
    
    
    // -------------------------------------------------------------------------------

    return (
        <div style={{ maxWidth: "50%", display: "grid", margin: "0 auto" }}>
            <h1 style={{ color: "darkgrey", textAlign: "center" }} >
                <p style={{ color: "darkred" }}></p>
                Вивчаємо хук useMemo
            </h1>
            <br />

            {/* //todo: 1.Розуміння принципу роботи useMemo */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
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


            
        </div>
    );
};
