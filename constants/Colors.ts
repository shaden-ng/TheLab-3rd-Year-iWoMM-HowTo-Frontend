import {DefaultTheme, MD3Theme} from "react-native-paper";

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
        primaryForeground: '#e2e2e2',
        secondary: '#edebeb',
        secondaryForeground: '#0955bd',
        success: '#55c89d',
        warning: '#f57d36',
        error: '#EF4444',
        info: '#83b6ff',
    },
    dark: {
        background: '#0F172A',
        backgroundSecondary: '#1E293B',
        backgroundMuted: '#334155',
        foreground: '#F1F5F9',
        foregroundSecondary: '#E2E8F0',
        foregroundMuted: '#94A3B8',
        card: '#1E293B',
        cardForeground: '#F1F5F9',
        border: '#334155',
        input: '#334155',
        ring: '#60A5FA',
        primary: '#60A5FA',
        primaryForeground: '#1E293B',
        secondary: '#334155',
        secondaryForeground: '#F1F5F9',
        success: '#34D399',
        warning: '#FBBF24',
        error: '#F87171',
        info: '#60A5FA',
    }
};

export interface CustomTheme extends MD3Theme {
    colors: MD3Theme['colors'] & {
        // backgroundContainer: string;
        // onBackgroundContainer: string;
        backgroundSecondary: string;
        // onBackgroundSecondary: string;
        // backgroundSecondaryContainer: string;
        // onBackgroundSecondaryContainer: string;
        backgroundMuted: string;
        // onBackgroundMuted: string;
        // backgroundMutedContainer: string;
        // onBackgroundMutedContainer: string;
        foreground: string;
        // onForeground: string;
        // foregroundContainer: string;
        // onForegroundContainer: string;
        foregroundSecondary: string;
        // onForegroundSecondary: string;
        // foregroundSecondaryContainer: string;
        // onForegroundSecondaryContainer: string;
        foregroundMuted: string;
        // onForegroundMuted: string;
        // foregroundMutedContainer: string;
        // onForegroundMutedContainer: string;
        card: string;
        // onCard: string;
        // cardContainer: string;
        // onCardContainer: string;
        cardForeground: string;
        // onCardForeground: string;
        // cardForegroundContainer: string;
        // onCardForegroundContainer: string;
        border: string;
        // onBorder: string;
        // borderContainer: string;
        // onBorderContainer: string;
        input: string;
        // onInput: string;
        // inputContainer: string;
        // onInputContainer: string;
        ring: string;
        // onRing: string;
        // ringContainer: string;
        // onRingContainer: string;
        primaryForeground: string;
        // onPrimaryForeground: string;
        // primaryForegroundContainer: string;
        // onPrimaryForegroundContainer: string;
        secondaryForeground: string;
        // onSecondaryForeground: string;
        // secondaryForegroundContainer: string;
        // onSecondaryForegroundContainer: string;
        success: string;
        // onSuccess: string;
        // successContainer: string;
        // onSuccessContainer: string;
        warning: string;
        // onWarning: string;
        // warningContainer: string;
        // onWarningContainer: string;
        info: string;
        // onInfo: string;
        // infoContainer: string;
        // onInfoContainer: string;
    };
}


export const theme: CustomTheme = {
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
        // "backgroundContainer": "rgb(111, 246, 248)",
        // "onBackgroundContainer": "rgb(0, 32, 32)",
        "backgroundSecondary": '#4f999a',
        // "onBackgroundSecondary": "rgb(255, 255, 255)",
        // "backgroundSecondaryContainer": "rgb(111, 246, 248)",
        // "onBackgroundSecondaryContainer": "rgb(0, 32, 32)",
        "backgroundMuted": '#479e9f',
        // "onBackgroundMuted": "rgb(255, 255, 255)",
        // "backgroundMutedContainer": "rgb(111, 246, 248)",
        // "onBackgroundMutedContainer": "rgb(0, 32, 32)",
        "foreground": '#ffffff',
        // "onForeground": "rgb(255, 255, 255)",
        // "foregroundContainer": "rgb(151, 240, 255)",
        // "onForegroundContainer": "rgb(0, 31, 36)",
        "foregroundSecondary": '#000000',
        // "onForegroundSecondary": "rgb(255, 255, 255)",
        // "foregroundSecondaryContainer": "rgb(255, 217, 226)",
        // "onForegroundSecondaryContainer": "rgb(62, 0, 29)",
        "foregroundMuted": '#e2e2e2',
        // "onForegroundMuted": "rgb(255, 255, 255)",
        // "foregroundMutedContainer": "rgb(151, 240, 255)",
        // "onForegroundMutedContainer": "rgb(0, 31, 36)",
        "card": '#b2d8d8',
        // "onCard": "rgb(255, 255, 255)",
        // "cardContainer": "rgb(111, 246, 248)",
        // "onCardContainer": "rgb(0, 32, 32)",
        "cardForeground": '#e2e2e2',
        // "onCardForeground": '#e2e2e2',
        // "cardForegroundContainer": "rgb(151, 240, 255)",
        // "onCardForegroundContainer": "rgb(0, 31, 36)",
        "border": '#002f8a',
        // "onBorder": "rgb(255, 255, 255)",
        // "borderContainer": "rgb(219, 225, 255)",
        // "onBorderContainer": "rgb(0, 23, 77)",
        "input": '#ebebeb',
        // "onInput": "rgb(255, 255, 255)",
        // "inputContainer": "rgb(151, 240, 255)",
        // "onInputContainer": "rgb(0, 31, 36)",
        "ring": '#003a70',
        // "onRing": "rgb(255, 255, 255)",
        // "ringContainer": "rgb(213, 227, 255)",
        // "onRingContainer": "rgb(0, 28, 59)",
        "primaryForeground": '#1E293B',
        // "onPrimaryForeground": "rgb(255, 255, 255)",
        // "primaryForegroundContainer": "rgb(151, 240, 255)",
        // "onPrimaryForegroundContainer": "rgb(0, 31, 36)",
        "secondaryForeground": '#0955bd',
        // "onSecondaryForeground": "rgb(255, 255, 255)",
        // "secondaryForegroundContainer": "rgb(217, 226, 255)",
        // "onSecondaryForegroundContainer": "rgb(0, 25, 68)",
        "success": '#55c89d',
        // "onSuccess": "rgb(255, 255, 255)",
        // "successContainer": "rgb(134, 248, 202)",
        // "onSuccessContainer": "rgb(0, 33, 21)",
        "warning": '#f57d36',
        // "onWarning": "rgb(255, 255, 255)",
        // "warningContainer": "rgb(255, 219, 203)",
        // "onWarningContainer": "rgb(52, 17, 0)",
        "info": '#83b6ff',
        // "onInfo": "rgb(255, 255, 255)",
        // "infoContainer": "rgb(212, 227, 255)",
        // "onInfoContainer": "rgb(0, 28, 58)"
    }
};