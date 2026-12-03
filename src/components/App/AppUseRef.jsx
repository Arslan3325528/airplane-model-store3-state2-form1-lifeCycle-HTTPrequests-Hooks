import { useState, useEffect, useRef } from "react";

//? useRef() — це один з основних React-хуків, який дозволяє зберігати значення між рендерами компонента, не викликаючи повторного рендеру при його зміні.
//? Найчастіше useRef використовують для:
//?    1. Отримання доступу до DOM - елементів.
//?    2. Зберігання ідентифікаторів таймерів(setInterval, setTimeout).
//?    3. Зберігання попереднього значення state або props.
//?    4. Зберігання будь - яких значень, які повинні зберігатися між рендерами, але не впливати на відображення JSX.

export const AppUseRef = () => {
    console.log(
        '%c Вивчаємо хук useReff ',
        'color: white; background-color: #D33F49',
    );

    //todo: 0.1.Використання: const myRef = useRef(initialValue);
    const countRef = useRef(0);

    //todo: Результатом виклику useRef() буде об'єкт із властивістю 'current' та значенням 0:
    console.log("countRef:", countRef); //! countRef: {current: 0}
    console.log("countRef.current:", countRef.current); //! countRef.current: 0

    //todo: Ьщжна змінити значення властивості 'current' на інше:
    countRef.current = 19;
    console.log("countRef.current-new:", countRef.current); //! countRef.current: 19
    

    return (
        <div style={{ maxWidth: "50%", display: "grid", margin: "0 auto"}}>
            <h1 style={{ color: "darkgrey", textAlign: "center" }} >
                Вивчаємо хук useReff
            </h1>
            <br />

        </div>
    );
};
