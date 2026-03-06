export function extractEmails(text: string): string[] {

  const regex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/g;

  const emails = text.match(regex);

  return emails || [];
}