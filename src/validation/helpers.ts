export const isValidPan = (pan: string): boolean => {
  return /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan.trim().toUpperCase())
}

export const isValidAadhaar = (aadhaar: string): boolean => {
  const digits = aadhaar.replace(/\s|-/g, '')
  if (!/^\d{12}$/.test(digits)) return false

  const verhoeff = (num: string): boolean => {
    const d = [
      [0,1,2,3,4,5,6,7,8,9],
      [1,2,3,4,0,6,7,8,9,5],
      [2,3,4,0,1,7,8,9,5,6],
      [3,4,0,1,2,8,9,5,6,7],
      [4,0,1,2,3,9,5,6,7,8],
      [5,9,8,7,6,0,4,3,2,1],
      [6,5,9,8,7,1,0,4,3,2],
      [7,6,5,9,8,2,1,0,4,3],
      [8,7,6,5,9,3,2,1,0,4],
      [9,8,7,6,5,4,3,2,1,0],
    ]
    const p = [
      [0,1,2,3,4,5,6,7,8,9],
      [1,5,7,6,2,8,3,0,9,4],
      [5,8,0,3,7,9,6,1,4,2],
      [8,9,1,6,0,4,3,5,2,7],
      [9,4,5,3,1,2,6,8,7,0],
      [4,2,8,6,5,7,3,9,0,1],
      [2,7,9,3,8,0,6,4,1,5],
      [7,0,4,6,9,1,3,2,5,8],
      [0,9,1,2,3,4,5,6,7,8],
      [9,8,7,6,5,4,3,2,1,0],
    ]
    const inv = [0,4,3,2,1,5,6,7,8,9]
    let c = 0
    for (let i = 0; i < num.length; i += 1) {
      c = d[c][p[((i + 1) % 8)][Number(num[num.length - 1 - i])]]
    }
    return c === 0
  }
  return verhoeff(digits)
}

export const isValidGst = (gst: string): boolean => {
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/.test(
    gst.trim().toUpperCase(),
  )
}

export const maskPan = (pan: string): string => {
  const normalized = pan.trim().toUpperCase()
  return normalized.replace(/^(.{2})(.*)(.{1})$/, (_, head, middle, tail) => {
    return `${head}${'*'.repeat(Math.max(0, middle.length - 1))}${tail}`
  })
}

export const maskAadhaar = (aadhaar: string): string => {
  const digits = aadhaar.replace(/\D/g, '')
  return digits.replace(/^(\d{4})(\d{4})(\d{4})$/, '$1 **** $3')
}
