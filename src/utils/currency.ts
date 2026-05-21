export const formatInr = (value: number): string => {
  if (Number.isNaN(value)) return ''
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

export const parseInr = (value: string): number => {
  const cleaned = value.replace(/[^0-9]/g, '')
  return cleaned ? Number(cleaned) : 0
}
