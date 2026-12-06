import type { ColorTheme } from "../types/theme";

export const themes: ColorTheme[] = [
  // LIGHT THEMES
  {
    id: "fiery-phoenix",
    name: "Fiery Phoenix",
    colors: {
      primary: "#fa5c54",
      secondary: "#5fc4b7",
      tertiary: "#5c6ec0",
      cardBackground: "#ffffffba",
      cardBorder: "#ffffff",
      textPrimary: "#3C4A8B",
      textSecondary: "#4fa79a",
      buttonColor: "#5c6ec0",
      buttonColorHover: "#3D4B8C",
      borderLight: "#e5e7eb",
      footerBackground: "#eff2f6",
      surfaceBackground: "#ffffff",
      surfaceText: "#1f2937",
      bgColor1: "#fa5c54ad",
      bgColor2: "#62cabcad",
      primarySet: ["#5c6ec0", "#fa5c54", "#5fc4b7", "#fa5c54"],
      textSet: ["#ffffff"],
      timeBadgeSet: ["#5c6ec0", "#fa5c54", "#5fc4b7"],
      tagTextSet: ["#ffffff", "#ffffff", "#ffffff"],
    },
  },

  // DARK THEMES
  {
    id: "fiery-phoenix-dark",
    name: "Fiery Phoenix",
    isDark: true,
    colors: {
      primary: "#fa5c54",
      secondary: "#5fc4b7",
      tertiary: "#5c6ec0",
      cardBackground: "#0f172aba",
      cardBorder: "#ffffff",
      textPrimary: "#ffffff",
      textSecondary: "#62cabc",
      buttonColor: "#5c6ec0",
      buttonColorHover: "#3D4B8C",
      borderLight: "#e5e7eb",
      footerBackground: "#0f172a",
      surfaceBackground: "#1e293b",
      surfaceText: "#f1f5f9",
      bgColor1: "#fa5c54ad",
      bgColor2: "#62cabcad",
      primarySet: ["#5c6ec0", "#fa5c54", "#5fc4b7", "#fa5c54"],
      textSet: ["#ffffff"],
      timeBadgeSet: ["#5c6ec0", "#fa5c54", "#5fc4b7"],
      tagTextSet: ["#ffffff", "#ffffff", "#ffffff"],
    },
  },
];