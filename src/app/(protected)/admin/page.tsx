export function hasPermission(
  permissions: string[],
  required: string | Array<string>,
) {
  return Array.isArray(required)
    ? required.every((p) => permissions.includes(p))
    : permissions.includes(required);
}
