export function extractLinkedIn(text: string): string | undefined {

  const regex = /https?:\/\/(www\.)?linkedin\.com\/[^\s"]+/g;

  const matches = text.match(regex);

  if (!matches) return undefined;

  return matches[0];
}