import { useState } from "react";

//! Кастомний хук для відкриття/закриття модального вікна
export const useToggle = () => {
    //! Стан відкриття/закриття
    const [isOpen, setIsOpen] = useState(false);

    //! Відкрити модальне вікно
    const open = () => setIsOpen(true);

    //! Закрити модальне вікно
    const close = () => setIsOpen(false);

    //! Перемкнути стан модального вікна
    const toggle = () => setIsOpen(isOpen => !isOpen);

    return { isOpen, open, close, toggle };
};
