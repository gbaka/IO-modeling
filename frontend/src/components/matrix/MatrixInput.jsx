import { Input } from "@/components/ui/input"

export default function MatrixInput({ n, matrix, setMatrix, vector = false }) {

  const updateValue = (i, j, value) => {
    const copy = [...matrix]

    if (vector) {
      copy[i] = value
    } else {
      copy[i][j] = value
    }

    setMatrix(copy)
  }

  if (vector) {
    return (
      <div className="space-y-2">
        {Array.from({ length: n }).map((_, i) => (
          <Input
            key={i}
            value={matrix[i] ?? 0}
            onChange={(e) => updateValue(i, null, e.target.value)}
            className="text-center"
          />
        ))}
      </div>
    )
  }

  return (
    <div
      className="grid gap-2"
      style={{
        gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`
      }}
    >
      {Array.from({ length: n * n }).map((_, idx) => {
        const i = Math.floor(idx / n)
        const j = idx % n

        return (
          <Input
            key={idx}
            value={matrix[i]?.[j] ?? 0}
            onChange={(e) => updateValue(i, j, e.target.value)}
            className="text-center"
          />
        )
      })}
    </div>
  )
}