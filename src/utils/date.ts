export const formatDateLabel = (isoDate: string | null): string => {
  if (!isoDate) {
    return 'No due date';
  }

  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return 'No due date';
  }

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};
