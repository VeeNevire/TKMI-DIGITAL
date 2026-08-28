import { createContext, useContext } from 'react';

const ThemeContext = createContext(false);

export function useTheme() {
    return useContext(ThemeContext);
}

export default ThemeContext;
