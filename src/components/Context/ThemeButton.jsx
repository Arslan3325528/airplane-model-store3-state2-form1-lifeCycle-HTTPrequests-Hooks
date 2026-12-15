import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';


export function ThemeButton() {
    const { theme, toggleTheme } = useContext(ThemeContext);


    return (
        <button
            onClick={toggleTheme}
        >
            {theme === 'lightgray'
                ? '🌙 Включити темну тему'
                : '☀️ Увімкнути світлу тему'
            }
        </button>
    );
};
