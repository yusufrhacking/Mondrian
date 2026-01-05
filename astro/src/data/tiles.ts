/**
 * Mondrian Grid Tile Configuration
 *
 * Edit this file to customize which tiles are navigation links.
 * The grid uses a 24-column × 16-row system for precise positioning.
 *
 * IMPORTANT: Every cell must be covered by exactly ONE tile.
 * No overlaps, no gaps - this ensures all shapes are rectangles.
 *
 * To make a tile clickable:
 *   1. Add `href: "/your-path"` for internal links
 *   2. Add `href: "https://..."` and `isExternal: true` for external links
 *   3. Add `label: "Text"` to display text on the tile
 *   4. Add `showOnMobile: true` and `mobileOrder: N` for mobile navigation
 */

export type TileColor = 'red' | 'blue' | 'yellow' | 'white' | 'black';

export interface TileConfig {
  id: string;
  color: TileColor;
  gridColumn: string;
  gridRow: string;
  href?: string;
  label?: string;
  ariaLabel?: string;
  isExternal?: boolean;
  showOnMobile?: boolean;
  mobileOrder?: number;
}

/**
 * Valid Mondrian composition - every cell covered exactly once.
 * Grid: 24 columns × 16 rows
 *
 * Layout based on classic Mondrian principles:
 * - Asymmetric balance
 * - Primary colors (red, blue, yellow) + white + black
 * - Horizontal and vertical lines only
 * - Varied rectangle proportions
 */
export const mondrianTiles: TileConfig[] = [
  // ============================================
  // TOP SECTION (Rows 1-4)
  // ============================================

  // Top-left white rectangles
  {
    id: "t1",
    color: "white",
    gridColumn: "1 / 4",
    gridRow: "1 / 2",
  },
  {
    id: "t2",
    color: "white",
    gridColumn: "4 / 7",
    gridRow: "1 / 2",
  },

  // Large yellow - top center
  {
    id: "big-yellow",
    color: "yellow",
    gridColumn: "7 / 12",
    gridRow: "1 / 5",
    // href: "/blog",
    // label: "Blog",
    // showOnMobile: true,
    // mobileOrder: 2,
  },

  // Large blue - top right of center
  {
    id: "big-blue-top",
    color: "blue",
    gridColumn: "12 / 17",
    gridRow: "1 / 4",
    // href: "/about",
    // label: "About",
    // showOnMobile: true,
    // mobileOrder: 1,
  },

  // Small yellow strip - top
  {
    id: "t5",
    color: "yellow",
    gridColumn: "17 / 19",
    gridRow: "1 / 2",
  },

  // Black tall - top right area
  {
    id: "black-tall",
    color: "black",
    gridColumn: "19 / 21",
    gridRow: "1 / 4",
    // href: "https://github.com/yourusername",
    // label: "GitHub",
    // isExternal: true,
    // showOnMobile: true,
    // mobileOrder: 6,
  },

  // Yellow tall - right edge
  {
    id: "yellow-right",
    color: "yellow",
    gridColumn: "21 / 23",
    gridRow: "1 / 5",
  },

  // White - far right top
  {
    id: "t8",
    color: "white",
    gridColumn: "23 / 25",
    gridRow: "1 / 4",
  },

  // ============================================
  // LEFT SECTION - BIG RED (Rows 2-8)
  // ============================================
  {
    id: "big-red",
    color: "red",
    gridColumn: "1 / 7",
    gridRow: "2 / 8",
    // href: "/notes",
    // label: "Notes",
    // showOnMobile: true,
    // mobileOrder: 3,
  },

  // ============================================
  // MIDDLE SECTION (Rows 4-8)
  // ============================================

  // White below big blue top
  {
    id: "t10",
    color: "white",
    gridColumn: "12 / 17",
    gridRow: "4 / 5",
  },

  // Medium red
  {
    id: "mid-red",
    color: "red",
    gridColumn: "12 / 17",
    gridRow: "5 / 7",
    // href: "/resume",
    // label: "Resume",
    // showOnMobile: true,
    // mobileOrder: 5,
  },

  // White strips - right of big yellow
  {
    id: "t12",
    color: "white",
    gridColumn: "17 / 19",
    gridRow: "2 / 5",
  },

  // Black square - middle
  {
    id: "black-mid",
    color: "black",
    gridColumn: "17 / 21",
    gridRow: "4 / 6",
  },

  // White - right middle area
  {
    id: "t14",
    color: "white",
    gridColumn: "21 / 25",
    gridRow: "4 / 8",
  },

  // White - below big yellow
  {
    id: "t15",
    color: "white",
    gridColumn: "7 / 12",
    gridRow: "5 / 8",
  },

  // White - below mid red
  {
    id: "t16",
    color: "white",
    gridColumn: "12 / 17",
    gridRow: "7 / 8",
  },

  // White strip
  {
    id: "t17",
    color: "white",
    gridColumn: "17 / 21",
    gridRow: "6 / 8",
  },

  // ============================================
  // BOTTOM LEFT SECTION (Rows 8-16)
  // ============================================

  // Yellow tall - bottom left
  {
    id: "yellow-left",
    color: "yellow",
    gridColumn: "1 / 3",
    gridRow: "8 / 13",
    // href: "/contact",
    // label: "Contact",
    // showOnMobile: true,
    // mobileOrder: 7,
  },

  // Black square - bottom left
  {
    id: "black-bottom-left",
    color: "black",
    gridColumn: "3 / 7",
    gridRow: "8 / 12",
  },

  // White - bottom far left
  {
    id: "t20",
    color: "white",
    gridColumn: "1 / 3",
    gridRow: "13 / 17",
  },

  // Yellow small
  {
    id: "t21",
    color: "yellow",
    gridColumn: "3 / 5",
    gridRow: "12 / 14",
  },

  // Black small
  {
    id: "t22",
    color: "black",
    gridColumn: "5 / 7",
    gridRow: "12 / 14",
  },

  // White - bottom left
  {
    id: "t23",
    color: "white",
    gridColumn: "3 / 7",
    gridRow: "14 / 17",
  },

  // ============================================
  // BOTTOM CENTER SECTION (Rows 8-16)
  // ============================================

  // White - center
  {
    id: "t24",
    color: "white",
    gridColumn: "7 / 12",
    gridRow: "8 / 10",
  },

  // Blue - center
  {
    id: "blue-center",
    color: "blue",
    gridColumn: "7 / 12",
    gridRow: "10 / 14",
    // href: "/projects",
    // label: "Projects",
    // showOnMobile: true,
    // mobileOrder: 4,
  },

  // Yellow strip
  {
    id: "t26",
    color: "yellow",
    gridColumn: "7 / 10",
    gridRow: "14 / 15",
  },

  // White strip
  {
    id: "t27",
    color: "white",
    gridColumn: "10 / 12",
    gridRow: "14 / 15",
  },

  // Red - bottom center
  {
    id: "red-bottom",
    color: "red",
    gridColumn: "7 / 12",
    gridRow: "15 / 17",
  },

  // White blocks - center right
  {
    id: "t29",
    color: "white",
    gridColumn: "12 / 15",
    gridRow: "8 / 11",
  },

  // Yellow - center
  {
    id: "t30",
    color: "yellow",
    gridColumn: "12 / 17",
    gridRow: "11 / 14",
  },

  // White
  {
    id: "t31",
    color: "white",
    gridColumn: "15 / 17",
    gridRow: "8 / 11",
  },

  // White - bottom
  {
    id: "t32",
    color: "white",
    gridColumn: "12 / 17",
    gridRow: "14 / 17",
  },

  // ============================================
  // BOTTOM RIGHT - BIG BLUE (Rows 8-14)
  // ============================================
  {
    id: "big-blue-bottom",
    color: "blue",
    gridColumn: "17 / 22",
    gridRow: "8 / 14",
    // href: "/projects",
    // label: "Projects",
    // showOnMobile: true,
    // mobileOrder: 4,
  },

  // White - right of big blue
  {
    id: "t34",
    color: "white",
    gridColumn: "22 / 25",
    gridRow: "8 / 12",
  },

  // White
  {
    id: "t35",
    color: "white",
    gridColumn: "22 / 25",
    gridRow: "12 / 17",
  },

  // White - bottom of big blue
  {
    id: "t36",
    color: "white",
    gridColumn: "17 / 19",
    gridRow: "14 / 17",
  },

  // Black small - bottom
  {
    id: "t37",
    color: "black",
    gridColumn: "19 / 21",
    gridRow: "14 / 17",
  },

  // White - far bottom right
  {
    id: "t38",
    color: "white",
    gridColumn: "21 / 22",
    gridRow: "14 / 17",
  },
];

/**
 * Get only the navigation tiles (tiles with href)
 * sorted by mobile order for the mobile navigation
 */
export function getNavigationTiles(): TileConfig[] {
  return mondrianTiles
    .filter(tile => tile.href && tile.showOnMobile !== false)
    .sort((a, b) => (a.mobileOrder ?? 99) - (b.mobileOrder ?? 99));
}
