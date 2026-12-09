import { useState, useEffect, useRef } from "react";

//? useRef() — це один з основних React-хуків, який дозволяє зберігати значення між рендерами компонента, не викликаючи повторного рендеру при його зміні.
//? Найчастіше useRef використовують для:
//?    1. Зберігання будь-яких значень, які повинні зберігатися між рендерами, але не повинні впливати на відображення JSX.
//?    2. Отримання доступу до DOM-елементів.
//?    3. Зберігання ідентифікаторів таймерів(setInterval, setTimeout).
//?    4. Зберігання попереднього значення state або props.


//todo: Компонент <Player /> для 6.Простий відеоплеєр
const Player = ({ source }) => {
    const playerRef = useRef();
    const play = () => playerRef.current.play();
    const pause = () => playerRef.current.pause();
    
    console.log("♻️playerRef.current:", playerRef.current);

    return (
        <div>
            <video
                ref={playerRef}
                src={source}
                controls
            >
                На жаль, ваш браузер не підтримує вбудовані відео.
            </video>
            <div style={{ display: "flex", justifyContent: "flex-start", gap: 20}}>
                <button onClick={play}>Play</button>
                <button onClick={pause}>Pause</button>
            </div>
        </div>
    );
};


export const AppUseRef = () => {
    console.log(
        '%c Вивчаємо хук useReff ',
        'color: white; background-color: #D33F49',
    );

    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 0.Використання: const myRef = useRef(initialValue) --------- ',
        'color: #D33F49',
    );
    //todo: 0.Використання: const myRef = useRef(initialValue);
    const myRef = useRef(0);

    //todo: Результатом виклику useRef() буде об'єкт із властивістю 'current' та значенням 0:
    console.log("myRef:", myRef); //! myRef: {current: 0}
    console.log("1-myRef.current:", myRef.current); //! myRef.current: 0

    //todo: Можна змінити значення властивості 'current' на інше:
    myRef.current = 19;
    console.log("2-myRef.current:", myRef.current); //! myRef.current: 19

    //! Головна особливість хука useRef():
    //! зміна myRef.current сама собою НЕ ВИКЛИКАЄ повторний рендер компонента.


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 1.Зберігання будь-яких значень між рендерами --------- \n-------------- Відмінність useRef() від useState() -------------',
        'color: #D33F49',
    );
    //todo: 1.Зберігання будь-яких значень між рендерами
    //todo: Відмінність useRef() від useState()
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
    console.log(
        '%c--------- 2.Отримання доступу до DOM-елементів --------- ',
        'color: #D33F49',
    );
    //todo: 2.Отримання доступу до DOM-елементів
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
        console.log("♻️♻️inputRef.current_handleFocus:", inputRef.current);
    };

    console.log("♻️inputRef.current:", inputRef.current);


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 3.Зберігання ідентифікатора таймера --------- ',
        'color: #D33F49',
    );
    //todo: 3.Зберігання ідентифікатора таймера
    const [seconds, setSeconds] = useState(0);

    //! Зберігаємо ID таймера
    const intervalRef = useRef(null);

    //! ▶️ Запуск таймера
    const startTimer = () => {
        //! Ця перевірка не дозволяє запустити 
        //! кілька інтервалів одночасно 
        //! при повторному натисканні кнопки Старт:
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


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 4.Зберігання попереднього значення state --------- ',
        'color: #D33F49',
    );
    //todo: 4.Зберігання попереднього значення state
    const [count, setCount] = useState(0);

    //! Зберігаємо попереднє значення
    const prevCountRef = useRef(null);

    useEffect(() => {
        prevCountRef.current = count;
        console.log("🔂♻️♻️prevCountRef.current_useEffect:", prevCountRef.current);
    }, [count]);

    console.log("♻️Попереднє значення {prevCountRef.current}:", prevCountRef.current);
    console.log("💲Поточне значення {count}:", count);
    

    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 5.Автоматична прокрутка до DOM-елементу --------- ',
        'color: #D33F49',
    );
    //todo: 5.Автоматична прокрутка до DOM-елементу
    const targetRef = useRef(null);

    const handleScroll = () => {
        targetRef.current.scrollIntoView({
            behavior: 'smooth', //! плавне прокручування 
            block: 'center', //! елемент розташований приблизно по центру вертикально видимої області.
            inline: 'nearest', //! мінімум зсуву по горизонталі
            // block: 'start', //! верхній край елемента притискається до видимої області.
            // inline: 'start', //! лівий край елемента притискається до видимої області.
        });

        console.log("♻️♻️targetRef.current_handleScroll:", targetRef.current);
    };

    console.log("♻️targetRef.current:", targetRef.current);


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 6.Простий відеоплеєр --------- ',
        'color: #D33F49',
    );
    //todo: 6.Простий відеоплеєр

    // -------------------------------------------------------------------------------


    return (
        <div style={{ maxWidth: "50%", display: "grid", margin: "0 auto" }}>
            <h1 style={{ color: "darkgrey", textAlign: "center" }} >
                <p style={{ color: "darkred" }}></p>
                Вивчаємо хук useReff
            </h1>
            <br />

            {/* //todo: 1.Зберігання будь-яких значень між рендерами */}
            {/* //todo: Відмінність useRef() від useState() */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
                <p style={{ color: "darkred" }}>1.Зберігання будь-яких значень між рендерами</p>
                <p style={{ color: "darkred" }}>Відмінність useRef() від useState()</p>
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

            {/* //todo: 2.Отримання доступу до DOM-елементів */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
                <p style={{ color: "darkred" }}>2.Отримання доступу до DOM-елементів</p>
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

            {/* //todo: 3.Зберігання ідентифікатора таймера */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
                <p style={{ color: "darkred" }}>3.Зберігання ідентифікатора таймера</p>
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

            {/* //todo: 4.Зберігання попереднього значення state */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
                <p style={{ color: "darkred" }}>4.Зберігання попереднього значення state</p>
                <h2>Попереднє значення: {prevCountRef.current ?? "null"}</h2>
                <h2>Поточне значення: {count}</h2>
                <button onClick={() => setCount(prev => prev + 1)}>
                    Збільшити
                </button>
                <br />
                <h3>Після натискання кнопки «Збільшити»:</h3>
                1. Викликається setCount, і count стає 1.<br />
                2. React повторно рендерит компонент.<br />
                3. На цьому рендері prevCountRef.current все ще містить null.<br />
                4. Після рендеру запускається використання useEffect.<br />
                5. У prevCountRef.current записується 1.<br />
                <h3>При наступному натисканні кнопки «Збільшити»:</h3>
                1. count стає 2.<br />
                2. Компонент повторно рендерується.<br />
                3. prevCountRef.current поки що містить 1.<br />
                4. На екрані відображається поточне значення 2 та попереднє 1.<br />
                5. Після рендеру useEffect записує в ref нове значення 2.<br />
            </div>

            {/* //todo: 5.Автоматична прокрутка до DOM-елементу */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
                <p style={{ color: "darkred" }}>5.Автоматична прокрутка до DOM-елементу</p>
                <button onClick={handleScroll}>
                    Перейти до останнього елемента
                </button>
                <br />
                <div style={{ height: "1000px", backgroundColor: "lightgrey", outline: "1px solid red" }}>
                    Тут великий контент-1...
                </div>
                <h2 ref={targetRef}>
                    Цільовий елемент
                </h2>
                <div style={{ height: "1000px", backgroundColor: "lightgrey", outline: "1px solid blue" }}>
                    Тут великий контент-2...
                </div>
                <br />
            </div>

            {/* //todo: 6.Простий відеоплеєр */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <br />
                <p style={{ color: "darkred" }}>6.Простий відеоплеєр</p>
                {/* //? Sample MP4 video files: https://samplelib.com/sample-mp4.html */}
                <Player source="https://samplelib.com/mp4/sample-10s-360p.mp4" />
                <br />
            </div>
            
        </div>
    );
};
