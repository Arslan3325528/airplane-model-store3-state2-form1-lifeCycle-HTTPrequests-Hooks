import { useContext } from 'react';
import { UserContext1 } from './UserContext1.jsx';


//! Крок 3. Отримуємо дані через useContext
//!    1. React отримує об'єкт UserContext1.
//!    2. Шукає найближчий відповідний UserContext1.Provider вище по дереву компонентів.
//!    3. Отримує значення його властивості value={user}.
//!    4. Повертає це значення в змінну userData.
//* ВАЖЛИВО: useContext не приймає безпосередньо значення value.
//* Він приймає об'єкт контексту,
//* який ми створили через createContext().

export function UserName() {
    //! Отримуємо дані з контексту
    // console.log("🧾UserContext1:", UserContext1);
    const userData = useContext(UserContext1);
    console.log("👤userData:", userData);

    return (
        <div>
            <p>Ім'я користувача: {userData.name}</p>
            <p>Вік: {userData.age}</p>
        </div>
    );
};
