// import { useContext } from 'react'; //? 2
import { UserMenu } from './UserMenu'; //! 1
// import { UserContext1 } from './UserContext1.jsx'; //? 2


//! Header та UserMenu взагалі нічого не знають
//! про UserContext1 і не передають user через props.
export function Header() {
    return (
        <header>
            <h2>Мій сайт</h2>
            {/* //! 1 */}
            <UserMenu /> 
            {/* //? 2 */}
            {/* <div>
                <p>Ім'я користувача: {useContext(UserContext1).name}</p>
                <p>Вік: {useContext(UserContext1).age}</p>
            </div> */}
        </header>
    );
};
