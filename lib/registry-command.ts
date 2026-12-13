function installName(id: string): string {
  if (id === "mono-icons") return "icons"
  return id.replace(/^mono-icon-/, "icon/")
}

export function getRegistryInstallCommand(
  item: string,
  ...additional: string[]
): string {
  const names = [item, ...additional].map(installName)
  return `npx shipbits add ${names.join(" ")}`
}
