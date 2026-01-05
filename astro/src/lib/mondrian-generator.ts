/**
 * Mondrian Composition Generator
 *
 * Generates valid Mondrian-style compositions following Neo-Plasticism principles:
 * - Only horizontal and vertical lines
 * - Primary colors (red, blue, yellow) + white + black fills
 * - Asymmetric balance
 * - Every cell covered by exactly one rectangle (no gaps, no overlaps)
 * - Varied rectangle proportions
 */

export type TileColor = 'red' | 'blue' | 'yellow' | 'white' | 'black';

export interface GeneratedTile {
  id: string;
  color: TileColor;
  x: number;      // Start column (0-indexed)
  y: number;      // Start row (0-indexed)
  width: number;  // Number of columns
  height: number; // Number of rows
  gridColumn: string;  // CSS grid-column value
  gridRow: string;     // CSS grid-row value
}

export interface MondrianComposition {
  cols: number;
  rows: number;
  tiles: GeneratedTile[];
}

/**
 * Simple seeded random number generator for reproducibility
 */
class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  next(): number {
    this.seed = (this.seed * 1103515245 + 12345) & 0x7fffffff;
    return this.seed / 0x7fffffff;
  }

  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  pick<T>(array: T[]): T {
    return array[Math.floor(this.next() * array.length)];
  }

  shuffle<T>(array: T[]): T[] {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
}

/**
 * Color distribution following Mondrian's style:
 * - Predominantly white
 * - Sparse use of primary colors
 * - Very sparse use of black
 */
function pickColor(rng: SeededRandom, areaRatio: number): TileColor {
  const roll = rng.next();

  // Larger areas more likely to be colored
  // Smaller areas more likely to be white
  if (areaRatio > 0.08) {
    // Large tiles: higher chance of color
    if (roll < 0.25) return 'red';
    if (roll < 0.45) return 'blue';
    if (roll < 0.60) return 'yellow';
    if (roll < 0.65) return 'black';
    return 'white';
  } else if (areaRatio > 0.03) {
    // Medium tiles
    if (roll < 0.12) return 'red';
    if (roll < 0.22) return 'blue';
    if (roll < 0.35) return 'yellow';
    if (roll < 0.42) return 'black';
    return 'white';
  } else {
    // Small tiles: mostly white
    if (roll < 0.05) return 'red';
    if (roll < 0.10) return 'blue';
    if (roll < 0.18) return 'yellow';
    if (roll < 0.25) return 'black';
    return 'white';
  }
}

/**
 * Recursive subdivision algorithm to create Mondrian-style grid
 */
function subdivide(
  rng: SeededRandom,
  x: number,
  y: number,
  width: number,
  height: number,
  depth: number,
  maxDepth: number,
  totalArea: number,
  tiles: GeneratedTile[]
): void {
  const area = width * height;
  const areaRatio = area / totalArea;

  // Stop conditions:
  // 1. Max depth reached
  // 2. Area too small to subdivide meaningfully
  // 3. Random chance to stop (increases with depth)
  const minDimension = Math.min(width, height);
  const stopChance = 0.15 + (depth / maxDepth) * 0.5;

  if (
    depth >= maxDepth ||
    minDimension < 2 ||
    (depth > 2 && rng.next() < stopChance)
  ) {
    // Create a tile for this region
    const color = pickColor(rng, areaRatio);
    tiles.push({
      id: `tile-${tiles.length}`,
      color,
      x,
      y,
      width,
      height,
      gridColumn: `${x + 1} / ${x + width + 1}`,
      gridRow: `${y + 1} / ${y + height + 1}`,
    });
    return;
  }

  // Decide whether to split horizontally or vertically
  // Prefer splitting the longer dimension
  const splitHorizontal = width > height
    ? rng.next() < 0.75
    : height > width
    ? rng.next() < 0.25
    : rng.next() < 0.5;

  if (splitHorizontal && width >= 4) {
    // Vertical line (split left/right)
    // Choose split point, avoiding edges
    const minSplit = Math.max(2, Math.floor(width * 0.2));
    const maxSplit = Math.min(width - 2, Math.ceil(width * 0.8));

    if (minSplit < maxSplit) {
      const splitAt = rng.nextInt(minSplit, maxSplit);

      // Left region
      subdivide(rng, x, y, splitAt, height, depth + 1, maxDepth, totalArea, tiles);
      // Right region
      subdivide(rng, x + splitAt, y, width - splitAt, height, depth + 1, maxDepth, totalArea, tiles);
      return;
    }
  }

  if (!splitHorizontal && height >= 4) {
    // Horizontal line (split top/bottom)
    const minSplit = Math.max(2, Math.floor(height * 0.2));
    const maxSplit = Math.min(height - 2, Math.ceil(height * 0.8));

    if (minSplit < maxSplit) {
      const splitAt = rng.nextInt(minSplit, maxSplit);

      // Top region
      subdivide(rng, x, y, width, splitAt, depth + 1, maxDepth, totalArea, tiles);
      // Bottom region
      subdivide(rng, x, y + splitAt, width, height - splitAt, depth + 1, maxDepth, totalArea, tiles);
      return;
    }
  }

  // Couldn't split, create tile
  const color = pickColor(rng, areaRatio);
  tiles.push({
    id: `tile-${tiles.length}`,
    color,
    x,
    y,
    width,
    height,
    gridColumn: `${x + 1} / ${x + width + 1}`,
    gridRow: `${y + 1} / ${y + height + 1}`,
  });
}

/**
 * Post-process to ensure good color distribution
 */
function balanceColors(tiles: GeneratedTile[], rng: SeededRandom): void {
  // Count colors
  const colorCounts: Record<TileColor, number> = {
    red: 0, blue: 0, yellow: 0, white: 0, black: 0
  };

  for (const tile of tiles) {
    colorCounts[tile.color]++;
  }

  // Ensure at least one of each primary color on larger tiles
  const largeTiles = tiles
    .filter(t => t.width * t.height >= 8 && t.color === 'white')
    .sort((a, b) => (b.width * b.height) - (a.width * a.height));

  const primaries: TileColor[] = ['red', 'blue', 'yellow'];

  for (const primary of primaries) {
    if (colorCounts[primary] === 0 && largeTiles.length > 0) {
      const tile = largeTiles.shift()!;
      tile.color = primary;
      colorCounts[primary]++;
      colorCounts.white--;
    }
  }

  // Ensure not too many of any color (except white)
  for (const tile of tiles) {
    if (tile.color !== 'white' && colorCounts[tile.color] > 4) {
      if (rng.next() < 0.5) {
        colorCounts[tile.color]--;
        tile.color = 'white';
        colorCounts.white++;
      }
    }
  }
}

/**
 * Generate a Mondrian composition
 */
export function generateMondrian(
  cols: number = 24,
  rows: number = 16,
  seed?: number
): MondrianComposition {
  const actualSeed = seed ?? Math.floor(Math.random() * 1000000);
  const rng = new SeededRandom(actualSeed);

  const tiles: GeneratedTile[] = [];
  const totalArea = cols * rows;
  const maxDepth = Math.max(4, Math.floor(Math.log2(Math.min(cols, rows)) + 2));

  // Start recursive subdivision
  subdivide(rng, 0, 0, cols, rows, 0, maxDepth, totalArea, tiles);

  // Balance colors
  balanceColors(tiles, rng);

  return {
    cols,
    rows,
    tiles,
  };
}

/**
 * Convert generated tiles to the format used by tiles.ts
 */
export function toTileConfig(composition: MondrianComposition): string {
  const lines = [
    'export const mondrianTiles: TileConfig[] = [',
  ];

  for (const tile of composition.tiles) {
    lines.push(`  {`);
    lines.push(`    id: "${tile.id}",`);
    lines.push(`    color: "${tile.color}",`);
    lines.push(`    gridColumn: "${tile.gridColumn}",`);
    lines.push(`    gridRow: "${tile.gridRow}",`);
    lines.push(`  },`);
  }

  lines.push('];');
  return lines.join('\n');
}

/**
 * Generate composition for mobile (simpler, fewer tiles)
 * Based on "Little Mondrian" style - square aspect ratio, sparse
 */
export function generateMobileMondrian(
  size: number = 12,
  seed?: number
): MondrianComposition {
  const actualSeed = seed ?? Math.floor(Math.random() * 1000000);
  const rng = new SeededRandom(actualSeed);

  const tiles: GeneratedTile[] = [];
  const totalArea = size * size;

  // Simpler subdivision for mobile - fewer, larger tiles
  function mobileSubdivide(
    x: number,
    y: number,
    width: number,
    height: number,
    depth: number
  ): void {
    const area = width * height;
    const areaRatio = area / totalArea;

    // Stop earlier for simpler composition
    if (depth >= 3 || Math.min(width, height) < 3 || (depth > 1 && rng.next() < 0.4)) {
      const color = pickColor(rng, areaRatio);
      tiles.push({
        id: `tile-${tiles.length}`,
        color,
        x, y, width, height,
        gridColumn: `${x + 1} / ${x + width + 1}`,
        gridRow: `${y + 1} / ${y + height + 1}`,
      });
      return;
    }

    const splitHorizontal = width >= height ? rng.next() < 0.6 : rng.next() < 0.4;

    if (splitHorizontal && width >= 4) {
      const splitAt = rng.nextInt(Math.floor(width * 0.3), Math.ceil(width * 0.7));
      mobileSubdivide(x, y, splitAt, height, depth + 1);
      mobileSubdivide(x + splitAt, y, width - splitAt, height, depth + 1);
    } else if (height >= 4) {
      const splitAt = rng.nextInt(Math.floor(height * 0.3), Math.ceil(height * 0.7));
      mobileSubdivide(x, y, width, splitAt, depth + 1);
      mobileSubdivide(x, y + splitAt, width, height - splitAt, depth + 1);
    } else {
      const color = pickColor(rng, areaRatio);
      tiles.push({
        id: `tile-${tiles.length}`,
        color,
        x, y, width, height,
        gridColumn: `${x + 1} / ${x + width + 1}`,
        gridRow: `${y + 1} / ${y + height + 1}`,
      });
    }
  }

  mobileSubdivide(0, 0, size, size, 0);
  balanceColors(tiles, rng);

  return { cols: size, rows: size, tiles };
}
