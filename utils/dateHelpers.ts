export const getMonthStart = (date: Date = new Date()): string => {
  const d = new Date(date);
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d.toISOString().split('T')[0];
};

export const getMonthEnd = (date: Date = new Date()): string => {
  const d = new Date(date);
  d.setMonth(d.getMonth() + 1);
  d.setDate(0);
  d.setHours(23, 59, 59, 999);
  return d.toISOString().split('T')[0];
};

export const getYearStart = (date: Date = new Date()): string => {
  const d = new Date(date);
  d.setMonth(0);
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d.toISOString().split('T')[0];
};

export const getYearEnd = (date: Date = new Date()): string => {
  const d = new Date(date);
  d.setMonth(11);
  d.setDate(31);
  d.setHours(23, 59, 59, 999);
  return d.toISOString().split('T')[0];
};

export const getTodayString = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const isDateInRange = (
  date: string,
  startDate?: string,
  endDate?: string
): boolean => {
  const d = new Date(date);

  if (startDate) {
    const start = new Date(startDate);
    if (d < start) return false;
  }

  if (endDate) {
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    if (d > end) return false;
  }

  return true;
};

export const getMonthName = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(d);
};

export const sortByDate = <T extends { date: string }>(items: T[], descending = true): T[] => {
  return [...items].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return descending ? dateB - dateA : dateA - dateB;
  });
};
