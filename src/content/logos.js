// "Teams I've worked with" marquee. Owner supplies the files and names
// (with permission): public/logos/logo-1.png … logo-13.png.
// Until a file exists, the marquee renders a neutral placeholder box.
export const logos = Array.from({ length: 13 }, (_, i) => ({
  name: `[CLIENT ${i + 1}]`,
  src: `/logos/logo-${i + 1}.png`,
  available: false, // set to true once the file is in public/logos/
}));
