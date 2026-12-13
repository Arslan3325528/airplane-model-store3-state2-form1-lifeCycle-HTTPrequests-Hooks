
import { useContext } from 'react';
import { UserContext } from './UserContext.jsx';

export function UserName() {

    //! Отримуємо дані з контексту
    const user = useContext(UserContext);

    return (
        <div>
            <p>Ім'я користувача: {user.name}</p>
            <p>Вік: {user.age}</p>
        </div>
    );
}
