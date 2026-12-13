// cspell:words ferrolink ferrigura ferrisma
/* eslint-disable max-params, max-lines-per-function -- SVG primitives mirror their coordinates and the drawings share a palette. */
// Individually drawn instruments on a 104-unit grid. No fonts or external artwork.
const ink = "#20282a",
  dark = "#364243",
  cream = "#fff6dc",
  silver = "#b3b3a5",
  copper = "#dc5726",
  light = "#ffbb65",
  burnt = "#b73613";
export const enamelTokens = `.mono {
  --mono-enamel: ${copper};
  --mono-enamel-light: ${light};
  --mono-enamel-dark: ${burnt};
}`;
const shape = (d, fill = ink, stroke = ink, w = 3) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const line = (d, w = 2, c = ink) => shape(d, "none", c, w);
const box = (x, y, w, h, r, fill, b = 3) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${ink}" stroke-width="${b}"/>`;
const disk = (x, y, r, fill, b = 2) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${ink}" stroke-width="${b}"/>`;
const group = (transform, s) => `<g transform="${transform}">${s}</g>`;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const cut = "M19 11H85L96 22V82L85 93H19L8 82V22Z";
export function productArt(name, size = 128, id = name) {
  const fine = size >= 48;
  const detail = (s) => (fine ? s : "");
  const enamel = `url(#${id}-e)`,
    metal = `url(#${id}-m)`,
    paper = `url(#${id}-p)`;
  const bolt = (x, y, r = 4) =>
    disk(x, y, r, metal, 1.8) + detail(line(`M${x - 1.6} ${y + 1.6}l3.2-3.2`, 1.5));
  const tick = (x, y, n, pitch = 5) =>
    detail(repeat(n, (i) => line(`M${x + pitch * i} ${y}v${i % 4 ? 3 : 6}`, 1.35)));
  const plate = (d, fill, depth = 5) =>
    group(`translate(0 ${depth})`, shape(d, ink)) + shape(d, fill);
  const key = (x, y, w, h, fill) =>
    box(x, y + 5, w, h, 5, ink) +
    box(x, y, w, h, 5, fill) +
    detail(line(`M${x + 4} ${y + 3}h${w - 8}`, 1.4, cream));
  const ruled = (x, y, w, n) =>
    repeat(n, (i) => line(`M${x} ${y + i * 5}h${w - (i === n - 1 ? 7 : 0)}`, 1.8, dark));
  const star = (x, y) =>
    group(
      `translate(${x} ${y})`,
      repeat(3, (i) => group(`rotate(${60 * i})`, line("M0 -14V14", 6, cream))),
    );
  const drawings = {
    ferramenta: () =>
      plate(cut, dark, 4) +
      line("M12 32V23L21 15H83L92 23", 2, silver) +
      plate("M26 23H79V40H47V48H69V63H47V81H26Z", paper, 3) +
      shape("M69 23H80V40H69Z", enamel, ink, 2) +
      detail(line("M31 28H63M31 33H49", 1.4, silver)) +
      bolt(18, 24) +
      bolt(86, 78) +
      tick(58, 74, 5) +
      line("M58 84h17", 3, light),
    ferromark: () =>
      group(
        "rotate(-7 52 52)",
        plate("M16 14H71L84 27V87H16Z", paper) +
          shape("M68 14V30H84L71 14Z", metal) +
          detail(ruled(27, 72, 33, 2)) +
          line("M28 60V35L43 51L57 35V60", 7) +
          plate("M65 36H89V70L77 82L65 70Z", enamel, 3) +
          line("M77 46V66M71 60L77 66L83 60", 3.7, cream) +
          box(10, 17, 50, 10, 3, metal, 2.4) +
          bolt(17, 22, 3) +
          tick(25, 18, 6),
      ),
    ferroni: () =>
      group(
        "rotate(6 52 52)",
        plate("M12 18H92V80H12Z", dark) +
          shape("M8 11H34V25H23V73H34V87H8Z", metal) +
          shape("M96 11H70V25H81V73H70V87H96Z", metal) +
          key(32, 27, 40, 42, enamel) +
          star(52, 48) +
          tick(36, 18, 7) +
          bolt(16, 18) +
          bolt(88, 80),
      ),
    ferriki: () =>
      group(
        "rotate(-6 52 52)",
        key(8, 19, 88, 61, dark) +
          line("M32 37L18 51L32 65M72 37L86 51L72 65", 6, cream) +
          plate("M54 10H70L50 89H34Z", enamel, 3) +
          detail(line("M57 15L41 80", 2, light)) +
          bolt(17, 28) +
          bolt(87, 71) +
          detail(line("M72 27H85M18 72H28", 2, silver)),
      ),
    ferrolex: () =>
      group(
        "rotate(-8 52 52)",
        key(13, 11, 67, 72, paper) +
          line("M25 62L43 24L60 62M31 51H54", 6) +
          detail(line("M24 70H58", 2, silver) + bolt(21, 19, 3) + bolt(72, 19, 3)),
      ) +
      plate("M45 73L56 61L67 72L87 43L98 52L69 92H63Z", enamel, 3) +
      detail(line("M52 72L56 68L67 79", 2, light)),
    ferrocat: () =>
      group(
        "rotate(-8 50 42)",
        plate("M9 15H64Q70 15 70 21V51Q70 57 64 57H37L20 70V57H9Z", metal) +
          line("M20 28H53M20 38H42", 4) +
          detail(line("M20 47H32", 2)),
      ) +
      group(
        "rotate(5 65 60)",
        plate("M35 41H94V80H83V92L66 80H35Z", enamel, 3) +
          line("M46 54H81M46 65H69", 4, cream) +
          bolt(87, 47, 3),
      ),
    ferralk: () =>
      plate("M9 20H39L50 31H94V80H9Z", enamel) +
      plate("M6 38H98L88 86H16Z", metal) +
      tick(23, 40, 12) +
      shape("M34 55L47 67L34 78H23L35 67L23 55Z", ink, ink, 1) +
      line("M52 76H67", 4) +
      disk(78, 56, 17, enamel, 3) +
      group("translate(78 56) scale(.73)", star(0, 0)),
    ferrugo: () =>
      group(
        "rotate(-6 42 46)",
        plate("M15 10H60L75 25V84H15Z", paper) +
          shape("M59 10V27H75Z", metal) +
          key(9, 24, 39, 15, enamel) +
          detail(line("M15 31H25M31 31H41", 3, cream)) +
          ruled(25, 51, 32, 4),
      ) +
      line("M77 72L92 89", 15) +
      line("M77 72L92 89", 8, silver) +
      disk(66, 60, 21, enamel, 3) +
      disk(66, 60, 14, dark, 3) +
      line("M57 60Q57 52 65 51", 3, cream),
    ferrolink() {
      const ring = (path, color) => line(path, 19) + line(path, 12, color);
      return group(
        "rotate(-40 52 52)",
        group(
          "translate(0 4)",
          line(
            "M24 33H39A17 17 0 0 1 39 67H24A17 17 0 0 1 24 33ZM65 33H80A17 17 0 0 1 80 67H65A17 17 0 0 1 65 33Z",
            19,
          ),
        ) +
          ring("M24 33H39A17 17 0 0 1 39 67H24A17 17 0 0 1 24 33Z", metal) +
          ring("M65 33H80A17 17 0 0 1 80 67H65A17 17 0 0 1 65 33Z", enamel) +
          ring("M56 50A17 17 0 0 1 39 67", metal) +
          line("M56 47V51M40 67H35", 12, metal) +
          detail(
            line("M11 42Q16 30 26 30H36M63 30H79Q87 30 91 37", 2, cream) +
              line("M52 11V18M52 85V92", 3),
          ),
      );
    },
    ferrigura: () =>
      line("M52 34V51H22V71M52 51H82V71", 10) +
      line("M52 34V51H22V71M52 51H82V71", 4, silver) +
      key(31, 8, 42, 29, enamel) +
      detail(line("M41 19H63M41 25H55", 2, cream)) +
      key(5, 64, 34, 24, metal) +
      disk(81, 80, 16, ink, 3) +
      disk(81, 76, 16, metal, 3) +
      bolt(52, 51, 6) +
      bolt(81, 76) +
      bolt(22, 76),
    ferrisma: () =>
      group(
        "rotate(-6 52 52)",
        key(10, 16, 84, 66, metal) +
          box(18, 24, 68, 46, 2, dark, 2) +
          shape("M19 64L38 39L52 55L63 45L85 68H19Z", paper, ink, 2) +
          disk(69, 35, 7, light) +
          detail(line("M21 76H46", 2)),
      ) +
      disk(75, 72, 20, ink) +
      disk(75, 68, 19, enamel, 3) +
      repeat(6, (i) => group(`rotate(${60 * i} 75 68)`, line("M69 74L61 59", 2))) +
      disk(75, 68, 8, dark),
  };
  const gradient = (suffix, colors) =>
    `<linearGradient id="${id}-${suffix}" x2=".28" y2="1">${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 104 104" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><defs>${gradient("e", [light, copper, burnt]) + gradient("m", ["#fff9e6", "#cecfc2", "#959d96"]) + gradient("p", ["#fffdf3", cream, "#e2d4b8"])}</defs>${drawings[name]()}</svg>`;
}
