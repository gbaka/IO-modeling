export function dynamicDefaults(n = 2) {
  const A = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  const d = Array.from({ length: n }, () => 0)
  const B = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  return { n, A, d, B }
}

export default dynamicDefaults
