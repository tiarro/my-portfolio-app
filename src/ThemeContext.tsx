import { createContext, type ReactNode, useContext, useLayoutEffect, useState } from 'react';

type ThemeContexType = {
    theme: string;
    toggleTheme: () => void;
}

const defaultTheme = 'dark';

const ThemeContext = createContext<ThemeContexType>({
    theme: defaultTheme,
    toggleTheme: () => {},
});

export const ThemeProvider = ({children} : {children: ReactNode}) => {
    const [theme, setTheme] = useState<string>(defaultTheme);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    }

    useLayoutEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
