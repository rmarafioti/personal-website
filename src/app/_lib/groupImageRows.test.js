// Tests groupImageRows: which of a post's neighbouring images share a row.
import { describe, expect, it } from "vitest";

import { groupImageRows } from "./groupImageRows";

const PORTRAIT = { width: 1200, height: 1600 };
const SQUARE = { width: 1500, height: 1500 };
const LANDSCAPE = { width: 1600, height: 1067 };
const PHONE_SCREENSHOT = { width: 1170, height: 2532 };

describe("groupImageRows", () => {
  it("puts 3:4 images two to a row, an odd one alone", () => {
    const rows = groupImageRows([PORTRAIT, PORTRAIT, PORTRAIT]);

    expect(rows).toEqual([[PORTRAIT, PORTRAIT], [PORTRAIT]]);
  });

  it("pairs images a little wider than 3:4, such as book covers", () => {
    const bookCover = { width: 811, height: 1000 };

    const rows = groupImageRows([bookCover, bookCover]);

    expect(rows).toEqual([[bookCover, bookCover]]);
  });

  it("pairs a 3:4 image and a square", () => {
    const rows = groupImageRows([PORTRAIT, SQUARE]);

    expect(rows).toEqual([[PORTRAIT, SQUARE]]);
  });

  it("never puts more than two in a row, however narrow", () => {
    const rows = groupImageRows([
      PHONE_SCREENSHOT,
      PHONE_SCREENSHOT,
      PHONE_SCREENSHOT,
    ]);

    expect(rows).toEqual([
      [PHONE_SCREENSHOT, PHONE_SCREENSHOT],
      [PHONE_SCREENSHOT],
    ]);
  });

  it("gives images too wide to share a row their own, in order", () => {
    const rows = groupImageRows([PORTRAIT, LANDSCAPE, SQUARE, SQUARE]);

    expect(rows).toEqual([[PORTRAIT], [LANDSCAPE], [SQUARE], [SQUARE]]);
  });
});
