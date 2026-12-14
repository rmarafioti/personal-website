// The site's own images (not CMS content). Rich's portrait is in public/. The template's hero is
// in its frontend_scaffold Cloudinary folder, the others are neutral placeholders in
// public/placeholders/; the scaffold elements that would show them are kept, unrendered
// (CLAUDE.md → Scaffold elements). Every image keeps real width, height and alt.

// Rich's portrait, in the home page's About section.
export const portrait = {
  src: "/rich-marafioti.jpg",
  width: 1200,
  height: 1500,
  alt: "Rich Marafioti, in round glasses and a blue patterned shirt, against a blue background",
};

// The home page hero: one image with a desktop and a mobile source (ResponsiveImage).
export const heroPhoto = {
  alt: "Picture of a 1980s desktop computer with the words 'pc view' overlayed ontop of the image",
  desktop: {
    src: "https://res.cloudinary.com/dzpne110u/image/upload/v1766331084/frontend_scaffold/pc_view_fm6skx.png",
    height: 418,
    width: 662,
  },
  mobile: {
    src: "https://res.cloudinary.com/dzpne110u/image/upload/v1766331102/frontend_scaffold/mobile_view_sh76yr.png",
    height: 632,
    width: 426,
  },
};

// The navbar logo: one image with a light and a dark source (ResponsiveThemeImage).
export const logo = {
  alt: "Placeholder logo, home page",
  srcLight: "/placeholders/logo-light.svg",
  srcDark: "/placeholders/logo-dark.svg",
  width: 179,
  height: 118,
};
