import {MD3Theme} from "react-native-paper";

export const Colors = {
    light: {
        background: '#5eb6b7',
        backgroundSecondary: '#4f999a',
        backgroundMuted: '#479e9f',
        foreground: '#ffffff',
        foregroundSecondary: '#000000',
        foregroundMuted: '#e2e2e2',
        card: '#b2d8d8',
        cardForeground: '#e2e2e2',
        border: '#002f8a',
        input: '#ebebeb',
        ring: '#003a70',
        primary: '#003267',
        primaryForeground: '#ffffff',
        secondary: '#edebeb',
        secondaryForeground: '#0955bd',
        success: '#55c89d',
        warning: '#f57d36',
        error: '#EF4444',
        info: '#83b6ff',

        glassBackground: "rgba(255,255,255,0.14)",
        glassBorder: "rgba(255,255,255,0.22)",

        textColour: "#ffffff"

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
        error: '#a93939',
        info: '#316cb1',

        glassBackground: "rgba(255,255,255,0.14)",
        glassBorder: "rgba(255,255,255,0.22)",

        textColour: '#000000'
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
        textColour: string;
    };
}

/*
export const LightScheme: CustomTheme = {
    ...DefaultTheme,
    "colors": {
        ...DefaultTheme.colors,
        "primary": '#003267',
        "onPrimary": "rgb(255, 255, 255)",
        "primaryContainer": "rgb(214, 227, 255)",
        "onPrimaryContainer": "rgb(0, 27, 61)",
        "secondary": '#edebeb',
        "onSecondary": "rgb(255, 255, 255)",
        "secondaryContainer": "rgb(178, 235, 255)",
        "onSecondaryContainer": "rgb(0, 31, 39)",
        "tertiary": "rgb(0, 104, 116)",
        "onTertiary": "rgb(255, 255, 255)",
        "tertiaryContainer": "rgb(151, 240, 255)",
        "onTertiaryContainer": "rgb(0, 31, 36)",
        "error": '#EF4444',
        "onError": "rgb(255, 255, 255)",
        "errorContainer": "rgb(255, 218, 215)",
        "onErrorContainer": "rgb(65, 0, 4)",
        "background": '#5eb6b7',
        "onBackground": "rgb(255, 255, 255)",
        "surface": "rgb(253, 251, 255)",
        "onSurface": "rgb(26, 27, 30)",
        "surfaceVariant": "rgb(224, 226, 236)",
        "onSurfaceVariant": "rgb(68, 71, 78)",
        "outline": "rgb(116, 119, 127)",
        "outlineVariant": "rgb(196, 198, 207)",
        "shadow": "rgb(0, 0, 0)",
        "scrim": "rgb(0, 0, 0)",
        "inverseSurface": "rgb(47, 48, 51)",
        "inverseOnSurface": "rgb(241, 240, 244)",
        "inversePrimary": "rgb(169, 199, 255)",
        "elevation": {
            "level0": "transparent",
            "level1": "rgb(242, 243, 251)",
            "level2": "rgb(236, 238, 248)",
            "level3": "rgb(230, 234, 245)",
            "level4": "rgb(227, 232, 244)",
            "level5": "rgb(223, 229, 243)"
        },
        "surfaceDisabled": "rgba(26, 27, 30, 0.12)",
        "onSurfaceDisabled": "rgba(26, 27, 30, 0.38)",
        "backdrop": "rgba(45, 48, 56, 0.4)",
        "backgroundSecondary": '#4f999a',
        "backgroundMuted": '#479e9f',
        "foreground": '#ffffff',
        "foregroundSecondary": '#000000',
        "foregroundMuted": '#e2e2e2',
        "card": '#b2d8d8',
        "cardForeground": '#e2e2e2',
        "border": '#002f8a',
        "input": '#ebebeb',
        "ring": '#003a70',
        "primaryForeground": '#1E293B',
        "secondaryForeground": '#0955bd',
        "success": '#55c89d',
        "warning": '#f57d36',
        "info": '#83b6ff',
    }
};

export const DarkScheme: CustomTheme = {
    ...MD3DarkTheme,
    "colors": {
        ...MD3DarkTheme.colors,
        "primary": '#479e9f',
        "onPrimary": "rgb(0, 55, 55)",
        "primaryContainer": "rgb(0, 79, 80)",
        "onPrimaryContainer": "rgb(111, 246, 248)",
        "secondary": '#81bbf8',
        "onSecondary": "rgb(0, 50, 86)",
        "secondaryContainer": "rgb(0, 74, 122)",
        "onSecondaryContainer": "rgb(208, 228, 255)",
        "tertiary": "rgb(79, 216, 235)",
        "onTertiary": "rgb(0, 54, 61)",
        "tertiaryContainer": "rgb(0, 79, 88)",
        "onTertiaryContainer": "rgb(151, 240, 255)",
        "error": '#a93939',
        "onError": "rgb(102, 5, 15)",
        "errorContainer": "rgb(135, 32, 35)",
        "onErrorContainer": "rgb(255, 218, 215)",
        "background": '#2b4069',
        "onBackground": "rgb(0, 46, 106)",
        "surface": "rgb(25, 28, 28)",
        "onSurface": "rgb(224, 227, 226)",
        "surfaceVariant": "rgb(63, 73, 72)",
        "onSurfaceVariant": "rgb(190, 200, 200)",
        "outline": "rgb(137, 147, 146)",
        "outlineVariant": "rgb(63, 73, 72)",
        "shadow": "rgb(0, 0, 0)",
        "scrim": "rgb(0, 0, 0)",
        "inverseSurface": "rgb(224, 227, 226)",
        "inverseOnSurface": "rgb(45, 49, 49)",
        "inversePrimary": "rgb(0, 105, 107)",
        "elevation": {
            "level0": "transparent",
            "level1": "rgb(28, 38, 38)",
            "level2": "rgb(29, 43, 43)",
            "level3": "rgb(31, 49, 49)",
            "level4": "rgb(31, 51, 51)",
            "level5": "rgb(32, 55, 55)"
        },
        "surfaceDisabled": "rgba(224, 227, 226, 0.12)",
        "onSurfaceDisabled": "rgba(224, 227, 226, 0.38)",
        "backdrop": "rgba(41, 50, 50, 0.4)",
        "backgroundSecondary": '#233d61',
        "backgroundMuted": '#a6a6b2',
        "foreground": '#ffffff',
        "foregroundSecondary": '#cecedf',
        "foregroundMuted": '#e2e2e2',
        "card": '#a6a6b2',
        "cardForeground": '#cecedf',
        "border": '#265db7',
        "input": '#5077a9',
        "ring": '#60A5FA',
        "primaryForeground": '#000000',
        "secondaryForeground": '#0d1a25',
        "success": '#387961',
        "warning": '#ab5524',
        "info": '#316cb1',
    }

};
*/