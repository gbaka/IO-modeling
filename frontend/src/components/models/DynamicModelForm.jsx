import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import MatrixInput from "../matrix/MatrixInput"

export default function DynamicModelForm({ collapsed, data = {}, onChange }) {
  if (collapsed) return null

  const n = data.n ?? 2
  const A = data.A ?? Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  const d = data.d ?? Array.from({ length: n }, () => 0)
  const B = data.B ?? Array.from({ length: n }, () => Array.from({ length: n }, () => 0))

  return (
    <div className="space-y-4">
      {/* SELECT NUMBER OF SECTORS */}
      <Card>
        <CardHeader>
          <CardTitle>Отрасли</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={String(n)} onValueChange={(val) => onChange({ n: Number(val) })}>
            <SelectTrigger>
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
        </CardHeader>
        <CardContent>
          <MatrixInput n={n} matrix={A} setMatrix={(m) => onChange({ A: m })} />
        </CardContent>
      </Card>

      {/* VECTOR d */}
      <Card>
        <CardHeader>
          <CardTitle>Demand (d)</CardTitle>
        </CardHeader>
        <CardContent>
          <MatrixInput n={n} vector matrix={d} setMatrix={(v) => onChange({ d: v })} />
        </CardContent>
      </Card>

      {/* MATRIX B */}
      <Card>
        <CardHeader>
          <CardTitle>Matrix B</CardTitle>
        </CardHeader>
        <CardContent>
          <MatrixInput n={n} matrix={B} setMatrix={(m) => onChange({ B: m })} />
        </CardContent>
      </Card>
    </div>
  )
}
