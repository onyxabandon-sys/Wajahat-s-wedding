import { TemplateId } from "./types";

/* ========== THEME (all colors + scratch in one object) ========== */
export interface Theme {
  /** Main accent color — buttons, headings, icons */
  accent: string;
  /** Lighter accent — borders, hovers, highlights */
  accentLight: string;
  /** Page background */
  base: string;
  /** Alternate section background (cream/secondary surface) */
  surface: string;
  /** Primary text on base/surface */
  text: string;
  /** Muted/secondary text */
  muted: string;
  /** Border / divider color */
  border: string;
  /** Text color overlaid on the hero video (must contrast with video) */
  heroText: string;
  /** Background shown before video plays */
  heroBg: string;
  /** Gradient overlay on top of video */
  overlayGradient: string;
  /** Gradient for the welcome section (after hero) */
  welcomeGradient: string;
  /** Scratch card colors */
  scratch: {
    /** Top of foil gradient */
    gradStart: string;
    /** Middle of foil gradient */
    gradMid: string;
    /** Bottom of foil gradient */
    gradEnd: string;
    /** Sparkle / dot color on foil */
    sparkle: string;
    /** Inner pattern fill color shown after scratch */
    patternFill: string;
    /** Outline color shown after scratch is complete */
    outline: string;
    /** Elegant border stroke (rgba) around the heart */
    border: string;
    /** Fine foil texture color (RGB) */
    textureRgb: { r: number; g: number; b: number };
  };
}

/* ========== TEMPLATE (everything in one object) ========== */
export interface Template {
  id: TemplateId;
  name: string;
  description: string;
  video: string;
  /** Content reveal delay in ms (auto-tuned per video length) */
  revealDelay: number;
  /** Theme palette + scratch colors */
  theme: Theme;
}

/* ========== ALL TEMPLATES ========== */
export const templates: Template[] = [
  {
    id: "royal-prestige",
    name: "Royal Prestige",
    description:
      "Pink & burgundy elegance with curtain door reveal and sparkly scratch card.",
    video: "/royal-prestige.mp4",
    revealDelay: 5500,
    theme: {
      accent: "#8B1A3A",
      accentLight: "#C4607A",
      base: "#FBE9EC",
      surface: "#F8DDE2",
      text: "#3D0E1A",
      muted: "#A66B7A",
      border: "#E8C4CC",
      heroText: "#fbe6ea",
      heroBg: "#0B0E16",
      overlayGradient:
        "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.55) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #1E2538 0%, #2E3344 25%, #8E8990 60%, #FBE9EC 100%)",
      scratch: {
        gradStart: "#fbe2e8",
        gradMid: "#c97a8c",
        gradEnd: "#4a1525",
        sparkle: "#fbe6ea", outline: "#c97a8c", patternFill: "#c97a8c", border: "rgba(201, 122, 140, 0.45)",
        textureRgb: { r: 190, g: 105, b: 125 },
      },
    },
  },
  {
    id: "royal-majesty",
    name: "Royal Majesty",
    description:
      "Modern navy blue with elegant typography and refined aesthetics.",
    video: "/royal-majesty.mp4",
    revealDelay: 5000,
    theme: {
      accent: "#3A5E8A",
      accentLight: "#7D93AB",
      base: "#F2F6FA",
      surface: "#E8EFF6",
      text: "#1E3142",
      muted: "#5E7184",
      border: "#C5D5E3",
      heroText: "#20303F",
      heroBg: "#DFE7EF",
      overlayGradient:
        "linear-gradient(to bottom, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.1) 50%, rgba(0,0,0,0.15) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #B4B8BC 0%, #B4B8BC 18%, #ccd6de 55%, #EEF3F8 100%)",
      scratch: {
        gradStart: "#eef3f8",
        gradMid: "#9fb2c6",
        gradEnd: "#4a5f78",
        sparkle: "#f5f9fd", outline: "#7d93ab", patternFill: "#9fb2c6", border: "rgba(125, 147, 171, 0.45)",
        textureRgb: { r: 140, g: 160, b: 185 },
      },
    },
  },
  {
    id: "rose-gold-blush",
    name: "Rose Gold Blush",
    description:
      "Warm rose gold with luxurious cinematic motion storytelling.",
    video: "/rose-gold-blush.mp4",
    revealDelay: 5000,
    theme: {
      accent: "#8B5436",
      accentLight: "#B87A5E",
      base: "#F8EFE6",
      surface: "#F3E9E2",
      text: "#3D322B",
      muted: "#786959",
      border: "#D8CFC4",
      heroText: "#fbe8da",
      heroBg: "#0F0F0F",
      overlayGradient:
        "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.55) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #564A42 0%, #7A6A5F 45%, #C7B6A8 78%, #F3E9E2 100%)",
      scratch: {
        gradStart: "#fbe5d6",
        gradMid: "#c98b6e",
        gradEnd: "#6e3c2a",
        sparkle: "#fff0e1",
        outline: "#B87A5E",
        patternFill: "#B87A5E",
        border: "rgba(184, 122, 94, 0.45)",
        textureRgb: { r: 201, g: 139, b: 110 },
      },
    },
  },
  {
    id: "royal-grace",
    name: "Royal Grace",
    description:
      "Modern navy blue with subtle gold lines and refined typography.",
    video: "/royal-grace.mp4",
    revealDelay: 6500,
    theme: {
      accent: "#1E3A5F",
      accentLight: "#4A6FA5",
      base: "#0F1923",
      surface: "#1A2A3A",
      text: "#E8EDF2",
      muted: "#8A9AAA",
      border: "#2A3A4A",
      heroText: "#e8edf2",
      heroBg: "#050810",
      overlayGradient:
        "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.55) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #050810 0%, #0F1923 25%, #2A3A4A 60%, #1A2A3A 100%)",
      scratch: {
        gradStart: "#dbe9f6",
        gradMid: "#3d6f9e",
        gradEnd: "#0f2a47",
        sparkle: "#e8edf2", outline: "#4A6FA5", patternFill: "#4A6FA5", border: "rgba(74, 111, 165, 0.45)",
        textureRgb: { r: 74, g: 111, b: 165 },
      },
    },
  },
  {
    id: "royal-heritage",
    name: "Royal Heritage",
    description:
      "Rich burgundy and gold with traditional elegance and ornate flourishes.",
    video: "/royal-heritage.mp4",
    revealDelay: 4000,
    theme: {
      accent: "#C9A84C",
      accentLight: "#E8D48B",
      base: "#1C0A0E",
      surface: "#2A1018",
      text: "#F5E8C8",
      muted: "#A89878",
      border: "#3A2028",
      heroText: "#f5e8c8",
      heroBg: "#150508",
      overlayGradient:
        "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.55) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #150508 0%, #2A1018 25%, #5C2030 60%, #2A1018 100%)",
      scratch: {
        gradStart: "#fbe5d6",
        gradMid: "#c98b6e",
        gradEnd: "#6e3c2a",
        sparkle: "#f5e8c8", outline: "#E8D48B", patternFill: "#E8D48B", border: "rgba(232, 212, 139, 0.45)",
        textureRgb: { r: 201, g: 139, b: 110 },
      },
    },
  },
  {
    id: "royal-elegance",
    name: "Royal Elegance",
    description:
      "Regal rose gold with grand presentation and luxurious details.",
    video: "/royal-elegance-royal.mp4",
    revealDelay: 4000,
    theme: {
      accent: "#D49098",
      accentLight: "#E8B0B5",
      base: "#1A0F12",
      surface: "#2A1F22",
      text: "#F5E8E8",
      muted: "#A89898",
      border: "#3A2F32",
      heroText: "#f5e8e8",
      heroBg: "#0F0A0C",
      overlayGradient:
        "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.55) 100%)",
      welcomeGradient:
        "linear-gradient(to bottom, #0F0A0C 0%, #2A1F22 25%, #6A4A50 60%, #2A1F22 100%)",
      scratch: {
        gradStart: "#e8cc82",
        gradMid: "#a9802d",
        gradEnd: "#5c421c",
        sparkle: "#f5e8e8", outline: "#E8B0B5", patternFill: "#E8B0B5", border: "rgba(232, 176, 181, 0.45)",
        textureRgb: { r: 200, g: 130, b: 135 },
      },
    },
  },
];

/* ========== SINGLE GETTER ========== */
export function getTemplate(id: TemplateId): Template | undefined {
  return templates.find((t) => t.id === id);
}
