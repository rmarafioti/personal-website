// Tests FormattedText against every row of the rendering examples in docs/cms/posts.md →
// Paragraph formatting, rendered to HTML. React escapes <, > and & in text, so markup typed by
// the site owner shows as &lt;b&gt; and never becomes an element.
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import FormattedText from "./FormattedText";

// Every link a paragraph builds opens in a new tab.
const NEW_TAB = 'target="_blank" rel="noopener noreferrer"';

// [input as stored, expected contents of the paragraph's one <p>]: the table's rows whose output
// shows no <p> or <ul>.
const ONE_P_EXAMPLES = [
  ["Hello **world**", "Hello <b>world</b>"],
  ["An *easy* walk", "An <i>easy</i> walk"],
  [
    "See [our menu](https://example.com/menu).",
    `See <a href="https://example.com/menu" ${NEW_TAB}>our menu</a>.`,
  ],
  [
    "**Bold** and *italic* and [a link](https://example.com)",
    `<b>Bold</b> and <i>italic</i> and <a href="https://example.com" ${NEW_TAB}>a link</a>`,
  ],
  ["5 * 3 * 2", "5 * 3 * 2"],
  ["** not bold **", "** not bold **"],
  ["*open", "*open"],
  ["[no url]", "[no url]"],
  ["[menu] (https://example.com)", "[menu] (https://example.com)"],
  ["**across\nlines**", "**across\nlines**"],
  ["_not italic_", "_not italic_"],
  ["**a *b* c**", "<b>a *b* c</b>"],
  [
    "[**Menu**](https://example.com)",
    `<a href="https://example.com" ${NEW_TAB}>**Menu**</a>`,
  ],
  ["<b>hi</b> & more", "&lt;b&gt;hi&lt;/b&gt; &amp; more"],
  ["***both***", "<b><i>both</i></b>"],
  ["*** spaced ***", "*** spaced ***"],
  ["**a*", "*<i>a</i>"],
  [
    "**[our menu](https://example.com/menu)**",
    `<b><a href="https://example.com/menu" ${NEW_TAB}>our menu</a></b>`,
  ],
  [
    "*see [the map](https://example.com/map)*",
    `<i>see <a href="https://example.com/map" ${NEW_TAB}>the map</a></i>`,
  ],
  [
    "***[both](https://example.com)***",
    `<b><i><a href="https://example.com" ${NEW_TAB}>both</a></i></b>`,
  ],
  [
    "**[a](https://example.com/**x)**",
    `<b><a href="https://example.com/**x" ${NEW_TAB}>a</a></b>`,
  ],
  ["[menu](http://example.com)", "[menu](http://example.com)"],
  ["-no space", "-no space"],
  ["5 - 3 = 2", "5 - 3 = 2"],
  ["a\n  - indented", "a\n  - indented"],
  ["a\n-\nb", "a\n-\nb"],
  ["* not a bullet", "* not a bullet"],
];

// [input as stored, expected HTML]: the table's rows with a list. P opens every <p>.
const P = '<p style="white-space:pre-line">';
const LIST_EXAMPLES = [
  [
    "Packing list:\n- Leash\n- Water",
    `${P}Packing list:</p><ul><li>Leash</li><li>Water</li></ul>`,
  ],
  [
    "- **Bold** item\n- [the map](https://example.com/map)",
    `<ul><li><b>Bold</b> item</li><li><a href="https://example.com/map" ${NEW_TAB}>the map</a></li></ul>`,
  ],
  ["Before\n- one\nAfter", `${P}Before</p><ul><li>one</li></ul>${P}After</p>`],
  [
    "Before\n\n- one\n\n\nAfter",
    `${P}Before</p><ul><li>one</li></ul>${P}After</p>`,
  ],
  ["Intro\n\nMore\n- x", `${P}Intro\n\nMore</p><ul><li>x</li></ul>`],
  ["- a\n\n- b", "<ul><li>a</li></ul><ul><li>b</li></ul>"],
  ["- spaced   ", "<ul><li>spaced</li></ul>"],
  ["**across\n- item**", `${P}**across</p><ul><li>item**</li></ul>`],
  ["- <b>x</b>", "<ul><li>&lt;b&gt;x&lt;/b&gt;</li></ul>"],
];

describe("FormattedText", () => {
  it.each(ONE_P_EXAMPLES)("renders %j as one <p> of %j", (input, expected) => {
    const html = renderToStaticMarkup(<FormattedText text={input} />);

    expect(html).toBe(`${P}${expected}</p>`);
  });

  it.each(LIST_EXAMPLES)("renders %j as %j", (input, expected) => {
    const html = renderToStaticMarkup(<FormattedText text={input} />);

    expect(html).toBe(expected);
  });
});
