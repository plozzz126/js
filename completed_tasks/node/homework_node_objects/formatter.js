function capitalize(text = "") {
  if (!text) return "";
  return text[0].toUpperCase() + text.slice(1).toLowerCase();
}

function snakeToCamel(input = "") {
  return input
    .split("_")
    .map((part, index) => (index === 0 ? part : capitalize(part)))
    .join("");
}

module.exports = { capitalize, snakeToCamel };
