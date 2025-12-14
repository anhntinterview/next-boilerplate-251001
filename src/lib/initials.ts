export function initials(name: string) {
  // Remove trailing spaces, emojis and punctuation from the string
  const stripped = name
    .replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]|[\uD83E-\uDEE5])/g,
      "",
    )
    .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "")
    .trim();

  // Do we have anything left?
  if (stripped === "") {
    return "";
  }

  const parts = stripped.split(" ");

  const firstNameCharacter = parts[0]?.[0];
  const lastNameCharacter =
    parts.length > 1 ? parts[parts.length - 1]?.[0] : "";

  const first = firstNameCharacter
    ? firstNameCharacter.toLocaleUpperCase()
    : "";
  const last = lastNameCharacter ? lastNameCharacter.toLocaleUpperCase() : "";

  return `${first}${last}`;
}
