export function getStaggerDelay(index: number, baseMs: number = 100): string {
  return `${index * baseMs}ms`;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}
