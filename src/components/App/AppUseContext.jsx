import {
    useState,
    useEffect,
    useRef,
    useMemo,
    createContext,
    useContext
} from "react";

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
        '%c--------- 0.Синтаксис useContext --------- ',
        'color: #D33F49',
    );
    //todo:  


    // -------------------------------------------------------------------------------
    console.log(
        '%c--------- 1.Розуміння принципу роботи useContext --------- ',
        'color: #D33F49',
    );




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



        </div>
    );
};
