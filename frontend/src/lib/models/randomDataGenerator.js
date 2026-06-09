/**
 * Random data generator for physically realistic Leontief models
 * Ensures generated matrices/vectors satisfy model constraints
 */

/**
 * Generate a realistic random technical coefficients matrix A
 * Constraints:
 * - All elements non-negative
 * - Elements typically in range [0.05, 0.7]
 * - Column sums < 1 (ensures matrix productivity)
 */
export function generateRandomMatrix(n) {
  const matrix = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  
  // Generate random values and ensure column sums < 1 for productivity
  for (let j = 0; j < n; j++) {
    let columnSum = 0
    const targetMax = 0.95 / n // Ensure sum per column < 1
    
    for (let i = 0; i < n; i++) {
      const value = Math.random() * Math.min(0.7, targetMax - columnSum)
      matrix[i][j] = parseFloat(value.toFixed(4))
      columnSum += matrix[i][j]
    }
  }
  
  return matrix
}

/**
 * Generate a realistic random demand vector d
 * Constraints:
 * - All elements positive
 * - Typically in range [10, 100]
 */
export function generateRandomVector(n) {
  return Array.from({ length: n }, () => {
    const value = 10 + Math.random() * 90
    return parseFloat(value.toFixed(2))
  })
}

/**
 * Generate a realistic random capital-output ratio matrix B
 * Constraints:
 * - All elements non-negative
 * - Elements typically smaller than A (0.05-0.5 range)
 * - Represents capital stock per unit of output
 */
export function generateRandomCapitalMatrix(n) {
  const matrix = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  
  for (let j = 0; j < n; j++) {
    let columnSum = 0
    const targetMax = 0.95 / n
    
    for (let i = 0; i < n; i++) {
      const value = Math.random() * Math.min(0.5, targetMax - columnSum)
      matrix[i][j] = parseFloat(value.toFixed(4))
      columnSum += matrix[i][j]
    }
  }
  
  return matrix
}

export default {
  generateRandomMatrix,
  generateRandomVector,
  generateRandomCapitalMatrix,
}
