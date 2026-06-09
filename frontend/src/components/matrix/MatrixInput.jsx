import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Dices } from "lucide-react"
import { generateRandomVector, generateRandomMatrix, generateRandomCapitalMatrix } from "@/lib/models/randomDataGenerator"

export default function MatrixInput({ n, matrix, setMatrix, vector = false, matrixType = "A" }) {

  const updateValue = (i, j, value) => {
    const copy = [...matrix]

    if (vector) {
      copy[i] = value
    } else {
      copy[i][j] = value
    }

    setMatrix(copy)
  }

  const handleRandomize = () => {
    if (vector) {
      setMatrix(generateRandomVector(n))
    } else if (matrixType === "B") {
      setMatrix(generateRandomCapitalMatrix(n))
    } else {
      // Default for matrix A
      setMatrix(generateRandomMatrix(n))
    }
  }

  if (vector) {
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">Fill with random data</span>
          <Button
            onClick={handleRandomize}
            variant="ghost"
            size="icon-xs"
            title="Generate random values"
          >
            <Dices className="h-3 w-3" />
          </Button>
        </div>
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
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-muted-foreground">Fill with random data</span>
        <Button
          onClick={handleRandomize}
          variant="ghost"
          size="icon-xs"
          title="Generate random values"
        >
          <Dices className="h-3 w-3" />
        </Button>
      </div>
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
    </div>
  )
}