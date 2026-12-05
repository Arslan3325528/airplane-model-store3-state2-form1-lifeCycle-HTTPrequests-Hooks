import { useState, useEffect, useRef } from "react";

//? useRef() — це один з основних React-хуків, який дозволяє зберігати значення між рендерами компонента, не викликаючи повторного рендеру при його зміні.
//? Найчастіше useRef використовують для:
//?    1. Отримання доступу до DOM-елементів.
//?    2. Зберігання ідентифікаторів таймерів(setInterval, setTimeout).
//?    3. Зберігання попереднього значення state або props.
//?    4. Зберігання будь - яких значень, які повинні зберігатися між рендерами, але не впливати на відображення JSX.

export const AppUseRef = () => {
    console.log(
        '%c Вивчаємо хук useReff ',
        'color: white; background-color: #D33F49',
    );

    // -------------------------------------------------------------------------------
    //todo: 0.1.Використання: const myRef = useRef(initialValue);
    console.log("--------- 0.1.Використання: const myRef = useRef(initialValue ---------");
    const myRef = useRef(0);

    //todo: Результатом виклику useRef() буде об'єкт із властивістю 'current' та значенням 0:
    console.log("myRef:", myRef); //! myRef: {current: 0}
    console.log("1-myRef.current:", myRef.current); //! myRef.current: 0

    //todo: Ьщжна змінити значення властивості 'current' на інше:
    myRef.current = 19;
    console.log("2-myRef.current:", myRef.current); //! myRef.current: 19

    //! Головна особливість хука useRef():
    //! зміна myRef.current сама собою НЕ ВИКЛИКАЄ повторний рендер компонента.


    // -------------------------------------------------------------------------------
    console.log("--------- 0.2.Відмінність useRef() від useState() ---------");
    //todo: 0.2.Відмінність useRef() від useState()
    const [countState, setCountState] = useState(0);
    const countRef = useRef(0);
    console.log("🔄 Компонент відрендерився");
    console.log("💲countState:", countState);
    console.log("♻️countRef:", countRef.current);

    //* Натискаємо «Збільшити useState»
    //* Викликається повторний рендер
    //*     - countState збільшується на 1.
    //*     - React знову виконує функцію компонента.
    //*     - JSX оновлюється.
    //*     - На екрані з'являється нове значення. 
    const incrementState = () => {
        setCountState(prev => prev + 1);
    };

    //! Натискаємо «Збільшити useRef»
    //! Повторного рендеру немає
    //!     - countRef.current збільшується на 1.
    //!     - Значення зберігається в об'єкті ref.
    //!     - React не виконує повторного рендеру.
    //!     - На екрані залишається колишнє значення.
    const incrementRef = () => {
        countRef.current += 1;
        console.log("♻️♻️countRef__incrementRef:", countRef.current);
    };


    // -------------------------------------------------------------------------------
    console.log("--------- 1.Отримання доступу до DOM-елементів ---------");
    //todo: 1.Отримання доступу до DOM-елементів
    //! Створюємо ref
    const inputRef = useRef(null);

    //! Встановлюємо фокус на input.
    //! inputRef.current - Посилання на DOM-елемент.
    //! .focus() – стандартний JavaScript - метод DOM, який встановлює фокус на елемент.
    const handleFocus = () => {
        inputRef.current.focus();
        //! Інші корисні DOM-методи:
        // inputRef.current.blur();
        // inputRef.current.select();
        // inputRef.current.scrollIntoView();
    };


    // -------------------------------------------------------------------------------
    console.log("--------- 2.Зберігання ідентифікатора таймера ---------");
    //todo: 2.Зберігання ідентифікатора таймера
    const [seconds, setSeconds] = useState(0);

    //! Зберігаємо ID таймера
    const intervalRef = useRef(null);

    //! ▶️ Запуск таймера
    const startTimer = () => {
        if (intervalRef.current !== null) return;
        intervalRef.current = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);
        console.log(`▶️Таймер ${intervalRef.current} запущено`);
    };

    //! ⏹️ Зупинка таймера
    const stopTimer = () => {
        clearInterval(intervalRef.current);
        console.log(`⏹️Таймер ${intervalRef.current} зупинено`);
        intervalRef.current = null;
    };

    //! ↩️ Скидання таймера
    const resetTimer = () => {
        console.log(`↩️Таймер ${intervalRef.current} скинутий`);
        setSeconds(0);
    };

    console.log("⏱️seconds:", seconds);


    return (
        <div style={{ maxWidth: "50%", display: "grid", margin: "0 auto" }}>
            <h1 style={{ color: "darkgrey", textAlign: "center" }} >
                Вивчаємо хук useReff
            </h1>
            <br />

            {/* //todo: 0.2.Відмінність useRef() від useState() */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
                0.2.Відмінність useRef() від useState()
                <h2>useState: {countState}</h2>
                <button onClick={incrementState}>
                    Збільшити  <b>useState</b>
                </button>
                <br />
                <h2>useRef: {countRef.current}</h2>
                <button onClick={incrementRef}>
                    Збільшити  <b>useRef</b>
                </button>
                <br />
            </div>

            {/* //todo: 01.Отримання доступу до DOM-елементів */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
                1.Отримання доступу до DOM-елементів
                <input
                    //! Після того як React створить DOM-елемент input
                    //! і приєднає його до DOM, React автоматично запише
                    //! посилання на цей DOM-елемент inputRef.current.
                    //! Умовно: inputRef.current = HTMLInputElement;
                    ref={inputRef}
                    type="text"
                    placeholder="Введіть своє ім'я"
                />
                <br />
                <button onClick={handleFocus}>
                    Встановити фокус
                </button>
            </div>

            {/* //todo: 2.Зберігання ідентифікатора таймера */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
                2.Зберігання ідентифікатора таймера
                <h2>Таймер: {seconds} сек.</h2>
                <button onClick={startTimer}>
                    ▶️Старт
                </button>
                <br />
                <button onClick={stopTimer}>
                    ⏹️Стоп
                </button>
                <br />
                <button onClick={resetTimer}>
                    ↩️Скинути
                </button>
            </div>
            

        </div>
    );
};
