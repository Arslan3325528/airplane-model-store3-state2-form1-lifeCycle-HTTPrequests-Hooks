import {
    useState,
    useEffect,
    useRef,
    useMemo,
    createContext,
    useContext
} from "react";

import { UserContext1 } from '@/components/Context/UserContext1.jsx';
import { Header } from '@/components/Context/Header.jsx';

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
        name: "Александр",
        age: 30
    };

    //? А отримати ім'я користувача потрібно у UserName.
    //? Без Context довелося б передавати user через усі проміжні компоненти:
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

    //? Схематично це виглядає так:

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
                <h3 className={css.blockTitle}>2.З чого складається Context API? </h3>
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


        </div>
    );
};
