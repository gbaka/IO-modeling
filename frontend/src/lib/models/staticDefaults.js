export function staticDefaults(n = 2) {
  const A = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  const d = Array.from({ length: n }, () => 0)
  return { n, A, d }
}

export default staticDefaults
