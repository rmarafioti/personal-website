// A post's neighbouring images as rows of one or two, in order. On desktop every image is shown
// at one height and keeps its own shape (post.module.css), so its width follows its ratio
// (width / height), and two share a row only when both fit.

// The widest two ratios can add up to and still fit a row. At full height two 3:4 images would fill
// it exactly; images are shown at 80% of that height (post.module.css), so there is room for more.
const ROW_RATIO = ((3 / 4) * 2) / 0.8;

function ratioOf({ width, height }) {
  return width / height;
}

export function groupImageRows(images) {
  const rows = [];
  for (const image of images) {
    const row = rows.at(-1);
    const fits =
      row?.length === 1 && ratioOf(row[0]) + ratioOf(image) <= ROW_RATIO;
    if (fits) row.push(image);
    else rows.push([image]);
  }
  return rows;
}
