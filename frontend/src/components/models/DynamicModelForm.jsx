import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Dices } from "lucide-react"

import MatrixInput from "../matrix/MatrixInput"

export default function DynamicModelForm({ collapsed, data = {}, onChange }) {
  if (collapsed) return null

  const n = data.n ?? 2
  const A = data.A ?? Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  const d = data.d ?? Array.from({ length: n }, () => 0)
  const B = data.B ?? Array.from({ length: n }, () => Array.from({ length: n }, () => 0))

  const generateRandomMatrix = (size) => 
    Array.from({ length: size }, () => 
      Array.from({ length: size }, () => (Math.random() * 0.9).toFixed(2))
    )

  const generateRandomVector = (size) =>
    Array.from({ length: size }, () => (Math.random() * 100).toFixed(2))

  return (
    <div className="space-y-4">
      {/* SELECT NUMBER OF SECTORS */}
      <Card>
        <CardHeader>
          <CardTitle>Отрасли ({n})</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={String(n)} onValueChange={(val) => onChange({ n: Number(val) })}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              {[2, 3, 4, 5, 6].map((num) => (
                <SelectItem key={num} value={String(num)}>
                  {num} отраслей
                </SelectItem>
              ))}
            </SelectContent>

          </Select>
        </CardContent>
      </Card>

      {/* MATRIX A */}
      <Card>
        <CardHeader>
          <CardTitle>Matrix A</CardTitle>
          <CardAction>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onChange({ A: generateRandomMatrix(n) })}
              className="h-8 w-8"
            >
              <Dices className="h-5 w-5" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <MatrixInput n={n} matrix={A} setMatrix={(m) => onChange({ A: m })} matrixType="A" />
        </CardContent>
      </Card>

      {/* VECTOR d */}
      <Card>
        <CardHeader>
          <CardTitle>Demand (d)</CardTitle>
          <CardAction>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onChange({ d: generateRandomVector(n) })}
              className="h-8 w-8"
            >
              <Dices className="h-5 w-5" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <MatrixInput n={n} vector matrix={d} setMatrix={(v) => onChange({ d: v })} matrixType="d" />
        </CardContent>
      </Card>

      {/* MATRIX B */}
      <Card>
        <CardHeader>
          <CardTitle>Matrix B</CardTitle>
          <CardAction>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onChange({ B: generateRandomMatrix(n) })}
              className="h-8 w-8"
            >
              <Dices className="h-5 w-5" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <MatrixInput n={n} matrix={B} setMatrix={(m) => onChange({ B: m })} matrixType="B" />
        </CardContent>
      </Card>
    </div>
  )
}
