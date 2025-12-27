const pad2 = (value: number) => value.toString().padStart(2, '0');

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = pad2(date.getMonth() + 1);
  const day = pad2(date.getDate());
  return `${year}-${month}-${day}`;
}

export function getTodayString(): string {
  return formatDate(new Date());
}

export function getPastDates(days: number): string[] {
  const dates: string[] = [];
  const today = new Date();
  for (let i = 0; i < days; i += 1) {
    const target = new Date(today);
    target.setDate(today.getDate() - i);
    dates.push(formatDate(target));
  }
  return dates;
}
