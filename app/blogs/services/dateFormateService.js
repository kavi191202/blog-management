export function formatDate(date) {
  if (!date) return '';

  const parsedDate = new Date(date.replace(' ', 'T'));

  if (isNaN(parsedDate.getTime())) {
    return '';
  }

  const day = String(parsedDate.getDate()).padStart(2, '0');

  const month = parsedDate.toLocaleString('en', {
    month: 'short'
  });

  const year = parsedDate.getFullYear();

  return `${day}-${month}-${year}`;
}