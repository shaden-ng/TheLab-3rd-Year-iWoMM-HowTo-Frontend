import {MD3Theme} from "react-native-paper";
import {Fonts} from "./typography";

export const Colors = {
    light: {
        background: '#5eb6b7',
        backgroundSecondary: '#4f999a',
        backgroundMuted: '#479e9f', //DARKER VARIANT (menu bar)
        foreground: '#ffffff',  // WILL ALWAYS BE WHITE!!!!!!
        foregroundSecondary: '#000000', // WILL BE WHITE/GREYISH IN DARK MODE
        foregroundMuted: '#e2e2e2',
        card: '#b2d8d8',
        cardForeground: '#e2e2e2',
        border: '#002f8a',
        input: '#ebebeb',
        ring: '#003a70',
        primary: '#003267',
        primaryForeground: '#ffffff', // WILL BE BLACK IN DARK MODE!!!!
        secondary: '#edebeb',
        secondaryForeground: '#0955bd',
        success: '#55c89d',
        warning: '#f57d36',
        error: '#EF4444',
        info: '#83b6ff',
        black: '#000000', // will always be black
        glassBackground: "rgba(255,255,255,0.14)",
        glassBorder: "rgba(255,255,255,0.22)",
        layout_tabBackground: "rgba(255,255,255,0.035)",
        layout_tabBorder: "rgba(255,255,255,0.22)",
        layout_tabActiveIcon: "#ffffff",
        layout_tabInactiveIcon: "rgba(255,255,255,0.45)",
        layout_tabShadow: "#000000",
        zoek: '#002f8a',
    },
    dark: {
        background: '#2b4069',
        backgroundSecondary: '#233d61',
        backgroundMuted: '#1b2d46',
        foreground: '#ffffff',
        foregroundSecondary: '#cecedf',
        foregroundMuted: '#a6a6b2',
        card: '#a6a6b2',
        cardForeground: '#cecedf',
        border: '#265db7',
        input: '#5077a9',
        ring: '#60A5FA',
        primary: '#479e9f',
        primaryForeground: '#000000',
        secondary: '#81bbf8',
        secondaryForeground: '#0d1a25',
        success: '#387961',
        warning: '#ab5524',
        error: '#802b2b',
        info: '#316cb1',
        black: '#000000',
        glassBackground: "rgba(255,255,255,0.14)",
        glassBorder: "rgba(255,255,255,0.22)",
        layout_tabBackground: "rgba(255,255,255,0.02)",
        layout_tabBorder: "rgba(255,255,255,0.22)",
        layout_tabActiveIcon: "#ffffff",
        layout_tabInactiveIcon: "rgba(255,255,255,0.55)",
        layout_tabShadow: "#000000",
        zoek: "2b4069",
    }
};

export interface CustomTheme extends MD3Theme {
    colors: MD3Theme['colors'] & {
        backgroundSecondary: string;
        backgroundMuted: string;
        foreground: string;
        foregroundSecondary: string;
        foregroundMuted: string;
        card: string;
        cardForeground: string;
        border: string;
        input: string;
        ring: string;
        primaryForeground: string;
        secondaryForeground: string;
        success: string;
        warning: string;
        info: string;
        floatingBubble: string;
        glassBackground: string;
        glassBorder: string;
        black: string
        layout_tabBackground: string;
        layout_tabBorder: string;
        layout_tabActiveIcon: string;
        layout_tabInactiveIcon: string;
        layout_tabShadow: string;
        zoek: string;
    };
    fonts: MD3Theme['fonts'] & {
        inter: typeof Fonts;
    };
}