/** Light and dark Ferriki themes for Monografie and Foundry source examples. */
const ink = "#292837";
const teal = "#007467";
const plum = "#8531AC";
const orange = "#B14300";
const blue = "#164DC6";
const red = "#BA1750";
const rule = (scope, foreground, fontStyle = "") => ({
  scope,
  settings: { foreground, fontStyle },
});

export const paperTheme = {
  name: "monografie-paper",
  type: "light",
  fg: ink,
  bg: "#FCFBF9",
  tokenColors: [
    rule("keyword.operator.link", orange, "bold"),
    rule("keyword.operator.link-label", orange),
    rule("keyword.control", plum, "bold"),
    rule("entity.name.tag.node.mermaid", blue),
    rule("string.quoted.other.link-label.mermaid", red),
    rule("storage", plum),
    rule("variable", blue),
    rule("entity.other.attribute-name", orange),
    rule("comment", "#606672", "italic"),
    rule("string", teal),
    rule("keyword", plum),
    rule("keyword.control.msgctxt.po", orange, "bold"),
    rule("keyword.control.msgid.po", blue, "bold"),
    rule("keyword.control.msgstr.po", plum, "bold"),
    rule("constant", blue),
    rule("entity.name", plum),
    rule("support.type.property-name.json", plum),
    rule("variable.parameter.icu-message", red, "bold"),
    rule("storage.type.icu-message", plum, "bold"),
    rule("constant.language.selector.icu-message", blue, "bold"),
    rule("constant.language.pound.icu-message", orange, "bold"),
    rule("punctuation.section.argument", orange),
    rule("constant.character.escape", orange),
  ],
};

export const foundryTheme = {
  name: "ferramenta-foundry-dark",
  type: "dark",
  fg: "#EBE6DC",
  bg: "#13161B",
  tokenColors: [
    rule("keyword.operator.link", "#FF935C", "bold"),
    rule("keyword.operator.link-label", "#FF935C"),
    rule(
      "punctuation.definition, punctuation.separator.table, markup.italic, markup.bold",
      "#FF935C",
    ),
    rule("markup.heading, entity.name.section", "#FFB07A", "bold"),
    rule("markup.quote, fenced_code.block.language", "#F5BE72"),
    rule("keyword.control", "#F5BE72", "bold"),
    rule("entity.name.tag.node.mermaid", "#8CC8FF"),
    rule("string.quoted.other.link-label.mermaid", "#FF7B89"),
    rule("storage", "#F5BE72"),
    rule("variable", "#8CC8FF"),
    rule("entity.other.attribute-name", "#FF935C"),
    rule("comment, punctuation.definition.comment", "#8690A0", "italic"),
    rule("string", "#7BD8B4"),
    rule("keyword", "#F5BE72"),
    rule("keyword.control.msgctxt.po", "#FF935C", "bold"),
    rule("keyword.control.msgid.po", "#8CC8FF", "bold"),
    rule("keyword.control.msgstr.po", "#F5BE72", "bold"),
    rule("constant", "#8CC8FF"),
    rule("entity.name", "#8CC8FF"),
    rule(
      "support.type.property-name, support.type.vendored.property-name, meta.property-name.css",
      "#F5BE72",
    ),
    rule("variable.parameter.icu-message", "#FF7B89", "bold"),
    rule("storage.type.icu-message", "#F5BE72", "bold"),
    rule("constant.language.selector.icu-message", "#8CC8FF", "bold"),
    rule("constant.language.pound.icu-message", "#FF935C", "bold"),
    rule("punctuation.section.argument", "#FF935C"),
    rule("constant.character.escape", "#FF935C"),
  ],
};
