export function isNumericValue(v) {
//   return typeof v === 'number' && Number.isFinite(v)
    return !isNaN(Number(v)) && Number.isFinite(Number(v))
}

export function isNumericVector(vec) {
  if (!Array.isArray(vec)) return false
  for (const v of vec) {
    if (!isNumericValue(v)) return false
  }
  return true
}

export function isNumericMatrix(mat) {
  if (!Array.isArray(mat)) return false
  for (const row of mat) {
    if (!Array.isArray(row)) return false
    for (const v of row) {
      if (!isNumericValue(v)) return false
    }
  }
  return true
}

export default {
  isNumericValue,
  isNumericVector,
  isNumericMatrix,
}
