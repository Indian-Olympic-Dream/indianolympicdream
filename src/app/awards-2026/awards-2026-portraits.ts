const portraitPrefix = "https://iodsports.com/api/media/file/iod-awards-2026-";

export function awardsPortraitUrl(filename: string): string {
  return `${portraitPrefix}${filename}`;
}
