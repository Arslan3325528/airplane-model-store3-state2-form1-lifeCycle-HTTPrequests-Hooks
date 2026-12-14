import { useContext } from 'react';
import { UserContext2 } from './UserContext2';


export function UserInfo() {
    const {
        user2,
        handleLogout,
        handleLogIn
    } = useContext(UserContext2);

    return (
        <div>
            {user2.isLoggedIn
                ?
                <>
                    <p>✅ Ласкаво просимо, {user2.name}!</p>
                    <button onClick={handleLogout}>
                        Вийти
                    </button>
                </>
                :
                <>
                    <p>❌ Користувач не авторизований</p>
                    <button onClick={handleLogIn}>
                        Увійти
                    </button>
                </>
            }
        </div>
    );
};
