import {
    useState,
    useEffect,
    useRef,
    useMemo,
    createContext,
    useContext
} from "react";

import { UserContext1 } from '@/components/Context/UserContext1.jsx';
import { UserContext2 } from '@/components/Context/UserContext2.jsx';
import { Header } from '@/components/Context/Header.jsx';
import { UserInfo } from '@/components/Context/UserInfo.jsx';
import { ThemeContext } from '@/components/Context/ThemeContext';
import { Header1 } from '@/components/Context/Header1.jsx';

import css from "./AppUseContext.module.css";


//? Хук useContext у React дозволяє отримувати дані
//? із загального сховища контексту (Context)
//? у будь-якому компоненті,
//? що знаходиться всередині відповідного Provider.

//? Головне завдання useContext -
//? передавати дані глибоко вкладеним компонентам
//? без необхідності вручну передавати props
//? через кожен проміжний компонент.



export const AppUseContext = () => {
    console.log(
        '%c Вивчаємо хук useContext ',
        'color: white; background-color: #D33F49',
    );

    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 1.Розуміння принципу роботи useContext --------- ',
        'color: #D33F49',
    );
    //? Наприклад, уявімо таку структуру:
    //     App
    //  └── Header
    //       └── Navigation
    //            └── UserMenu
    //                 └── UserName

    //? Припустимо, у компоненті App зберігається інформація про користувача:
    const user = {
        name: "Александр-1",
        age: 30
    };

    //todo: А отримати ім'я користувача потрібно у UserName.
    //todo: Без Context довелося б передавати user через усі проміжні компоненти:
    //!  <App user={user}>
    //      <Header user={user}>
    //          <Navigation user={user}>
    //              <UserMenu user={user}>
    //*                <UserName user={user} />
    //              </UserMenu>
    //          </Navigation>
    //      </Header>
    //  </App>

    //? Таку передачу props через проміжні компоненти називають Prop Drilling (прокидання props).
    //? useContext дозволяє уникнути цієї проблеми.


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 2.З чого складається Context API? --------- ',
        'color: #D33F49',
    );
    //? Для роботи з контекстом зазвичай використовуються три основні інструменти:
    //?    createContext() --- Створює об'єкт контексту
    //?    Context.Provider --- Надає дані вкладеним компонентам
    //?    useContext() --- Дозволяє отримати дані з контексту

    //! 1. App --- Створює та надає дані
    //! 2. UserContext1.Provider --- Приймає дані: value={user}
    //! 3. UserContext1.Provider --- Робить дані доступними для дочірніх компонентів
    //! 4. Header --- Дочірній компонент
    //! 5. UserName --- Отримує дані за допомогою useContext(UserContext1)

    //todo: Структура компонентів така:
    //  <App>
    //!      <UserContext1.Provider value={user}>
    //          <Header>
    //              <UserMenu>
    //*                 <UserName /> - отримує дані за допомогою useContext(UserContext1)
    //              </UserMenu>
    //          </Header>
    //      </UserContext1.Provider >
    //  </App>

    //? Схематично це виглядає так: "@/components/Context/ReactContextFlowDiagram.png"


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 3.Як оновлювати дані через Context? --------- ',
        'color: #D33F49',
    );
    //? До цього ми лише отримували дані користувача. Але що, якщо нам потрібно не лише прочитати дані, а й змінити їх?
    //? Наприклад, користувач натискає кнопку «Вийти», і інформація про нього має змінитись у всіх компонентах програми.
    //? Тут важливо зрозуміти:
    //? Context сам по собі не є сховищем стану і не надає функції зміни даних.
    //? Зазвичай Context використовують разом з useState або useReducer. 
    //? У контекст передають і стан, і функції його зміни.
    const [user2, setUser2] = useState({
        name: "Александр-2",
        isLoggedIn: true
    });

    //! Функція виходу з акаунта
    const handleLogout = () => {
        setUser2({
            name: "",
            isLoggedIn: false
        });
    };

    //! Функція виходу з акаунта
    const handleLogIn = () => {
        setUser2({
            name: "Александр-2",
            isLoggedIn: true
        });
    };


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 4.Перемикання теми оформлення сайту --------- ',
        'color: #D33F49',
    );
    const [theme, setTheme] = useState('lightgray');

    //! Змінюємо тему оформлення
    const toggleTheme = () => {
        setTheme(prevTheme =>
            // prevTheme === 'light' ? 'dark' : 'light'
            prevTheme === 'lightgray' ? 'black' : 'lightgray'
        );
    };

    //! ВАЖЛИВО:
    //! Зміна Context викликає повторний рендер споживачів.
    //! Якщо theme зміниться з 'lightgray' на 'black', 
    //! компоненти, які використовують ThemeContext, 
    //! отримають нове значення та будуть оновлені.

    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 5.Якщо Provider вкладені один в одного, використовується найближчий --------- ',
        'color: #D33F49',
    );


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 6.Використання кількох контекстів --------- ',
        'color: #D33F49',
    );
    //! Можна обернути програму кількома Provider:
    // <UserContext.Provider value={userContextValue}>
    //     <ThemeContext.Provider value={themeContextValue}>
    //         <CartContext.Provider value={cartContextValue}>
    //             <App />
    //         </CartContext.Provider>
    //     </ThemeContext.Provider>
    // </UserContext.Provider>

    //! А в конкретному компоненті отримувати лише необхідні дані:
    // import { useContext } from 'react';
    // import { UserContext } from './UserContext';
    // import { CartContext } from './CartContext';

    // export function Header() {
    //     const { user } = useContext(UserContext);
    //     const { cart } = useContext(CartContext);

    //     return (
    //         <header>
    //             <p>Пользователь: {user.name}</p>
    //             <p>Товаров в корзине: {cart.length}</p>
    //         </header>
    //     );
    // };


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 7.Де краще використовувати useContext? --------- ',
        'color: #D33F49',
    );
    //!   Авторизація --- Користувач, статус авторизації, функція виходу
    //!   Тема оформлення --- light / dark, функція перемикання
    //!   Кошик інтернет-магазину --- Товари, кількість, функції додавання та видалення
    //!   Мова програми --- Поточна мова, функція перемикання
    //!   Установки програми --- Загальні налаштування доступні для різних компонентів


    // -------------------------------------------------------------------------------


    return (
        <div style={{ maxWidth: "50%", display: "grid", margin: "0 auto" }}>
            <h1 style={{ color: "darkgrey", textAlign: "center" }} >
                Вивчаємо хук useContext
            </h1>
            <br />


            {/* //todo: 1.Розуміння принципу роботи useMemo */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <h3 className={css.blockTitle}>1.Розуміння принципу роботи useContext</h3>
                <br />
            </div>


            {/* //todo: 2.З чого складається Context API? */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <h3 className={css.blockTitle}>2.З чого складається Context API?</h3>
                <img
                    src="/airplane-model-store3-state2-form1-lifeCycle-HTTPrequests-Hooks/images/ReactContextFlowDiagram.png"
                    alt="React context flow diagram"
                />
                <br />
                {/* //! Крок 2. Надаємо дані через Provider
                //! Ми обертаємо Header у UserContext1.Provider.
                //! Властивість value містить дані, 
                //! які стануть доступними всім вкладеним компонентам.
                //! Тепер будь-який компонент усередині цього Provider може отримати об'єкт користувача user. */}
                <UserContext1.Provider value={user}>
                    <Header />
                </UserContext1.Provider >
                <br />
            </div>


            {/* //todo: 3.Як оновлювати дані через Context? */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <h3 className={css.blockTitle}>3.Як оновлювати дані через Context?</h3>
                <UserContext2.Provider value={{ user2, handleLogout, handleLogIn }}>
                    {/* <Header /> */}
                    <UserInfo />
                </UserContext2.Provider>
                <br />
            </div>


            {/* //todo: 4.Перемикання теми оформлення сайту */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <h3 className={css.blockTitle}>4.Перемикання теми оформлення сайту</h3>
                <ThemeContext.Provider value={{ theme, toggleTheme }}>
                    <div
                        style={{
                            backgroundColor: theme,
                            color: theme === 'lightgray'
                                ? 'black'
                                : 'white'
                        }}
                    >
                        <Header1 />
                        {/* <Main /> */}
                        {/* <Footer /> */}
                    </div>
                </ThemeContext.Provider>
                <br />
            </div>


            {/* //todo: 5.Якщо Provider вкладені один в одного, використовується найближчий */}
            <div style={{ width: "100%", display: "grid", margin: "0 auto" }}>
                <h3 className={css.blockTitle}>5.Якщо Provider вкладені один в одного, використовується найближчий</h3>
                <UserContext1.Provider value={{name: "Сергій", age: 25}}>
                    <Header />
                    <UserContext1.Provider value={{ name: "Петро", age: 21 }}>
                        <Header />
                    </UserContext1.Provider >
                </UserContext1.Provider >
                <br />
            </div>

            
        </div>
    );
};
