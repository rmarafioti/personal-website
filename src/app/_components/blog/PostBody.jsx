// A post's body in the order the site owner arranged it: paragraphs with their formatting and
// line breaks, and images through next/image. FormattedText builds a paragraph's <p> and <ul>
// elements, so a <div> holds them together as one section. Images next to each other share a
// block, at most two to a row (groupImageRows), and are never cropped. Any other element type is
// skipped, so a type the CMS adds later never renders as an empty element (docs/cms/posts.md →
// Rendering posts).
import Image from "next/image";

import FormattedText from "@/app/_components/FormattedText";
import { groupImageRows } from "@/app/_lib/groupImageRows";
import { parseParagraph } from "@/app/_lib/parseParagraph";

import styles from "@/app/_styling/post.module.css";

// How wide an image shows, so the browser downloads one that fits: its shape at the shared height
// (post.module.css), about 93% of the screen's width on a phone and 346px on desktop, at most the
// full column.
function sizesFor({ width, height }) {
  const ratio = width / height;
  const phoneWidth = Math.min(100, Math.ceil(93 * ratio));
  const desktopWidth = Math.min(680, Math.ceil(346 * ratio));
  return `(max-width: 667px) ${phoneWidth}vw, ${desktopWidth}px`;
}

// The body as sections in order: { type: "paragraph", text }, or { type: "images", images } for
// one image or several next to each other.
function groupBody(body) {
  const sections = [];
  for (const element of body) {
    const previous = sections.at(-1);
    if (element.type === "paragraph") sections.push(element);
    if (element.type !== "image") continue;
    if (previous?.type === "images") previous.images.push(element.image);
    else sections.push({ type: "images", images: [element.image] });
  }
  return sections;
}

// The image's own shape goes to the CSS as --ratio, which sets its width from the shared height.
function renderImage(image, index) {
  const { src, width, height, altText } = image;
  return (
    <Image
      key={index}
      className={styles.image}
      style={{ "--ratio": width / height }}
      src={src}
      width={width}
      height={height}
      sizes={sizesFor(image)}
      alt={altText}
    />
  );
}

function isParagraph(section) {
  return section.type === "paragraph";
}

// Bold text that opens a paragraph is its title; bold anywhere else is only bold.
function opensWithTitle(text) {
  const [firstBlock] = parseParagraph(text);
  if (firstBlock?.type !== "lines") return false;
  return ["bold", "boldItalic"].includes(firstBlock.segments[0].type);
}

// A paragraph's classes: a title when bold text opens it; otherwise, on the post's first
// paragraph, the larger first letter.
function paragraphClass(text, isFirst) {
  if (opensWithTitle(text)) return `${styles.paragraph} ${styles.titled}`;
  if (isFirst) return `${styles.paragraph} ${styles.opening}`;
  return styles.paragraph;
}

function renderSection(section, index, sections) {
  if (isParagraph(section)) {
    const isFirst = section === sections.find(isParagraph);
    return (
      <div key={index} className={paragraphClass(section.text, isFirst)}>
        <FormattedText text={section.text} />
      </div>
    );
  }
  return (
    <div key={index} className={styles.images}>
      {groupImageRows(section.images).map((row, rowIndex) => (
        <div key={rowIndex} className={styles.imageRow}>
          {row.map(renderImage)}
        </div>
      ))}
    </div>
  );
}

// Body elements have no id; their order never changes, so the index is the key.
export default function PostBody({ body }) {
  return <div>{groupBody(body).map(renderSection)}</div>;
}
