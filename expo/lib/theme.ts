import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
export const palette = {
  light: {
    background: "#FAFAF9",
    foreground: "#141211",
    card: "#ffffff",
    cardForeground: "#141211",
    primary: "#F0642E",
    primaryForeground: "#180B05",
    secondary: "#EEECE9",
    secondaryForeground: "#211E1C",
    muted: "#F4F3F1",
    mutedForeground: "#57534F",
    destructive: "#BF2A2E",
    destructiveForeground: "#ffffff",
    border: "#E1DFDC",
    input: "#F1F0EE",
  },
  dark: {
    background: "#111113",
    foreground: "#F6F5F3",
    card: "#1D1D20",
    cardForeground: "#F6F5F3",
    primary: "#FF8053",
    primaryForeground: "#180B05",
    secondary: "#2A292C",
    secondaryForeground: "#F6F5F3",
    muted: "#232225",
    mutedForeground: "#BEBcBE",
    destructive: "#FF6966",
    destructiveForeground: "#1C0A0A",
    border: "#39383B",
    input: "#262528",
  },
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
