export function legacyImageSrc(file: string) {
  const name = file.split("/").pop() || file;
  return `/images/legacy/${name}`;
}
