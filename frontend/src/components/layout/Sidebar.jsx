import {
  Card, CardContent, CardHeader, CardTitle
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"

import StaticModelForm from "../models/StaticModelForm"
import DynamicModelForm from "../models/DynamicModelForm"
import { staticDefaults } from "@/lib/models/staticDefaults"
import { dynamicDefaults } from "@/lib/models/dynamicDefaults"
import { isNumericMatrix, isNumericVector } from "@/lib/validation"
import Modal from "@/components/ui/Modal"

export default function Sidebar({ collapsed, toggle, onRun }) {
  const [model, setModel] = useState("static")
  const [formData, setFormData] = useState({})
  const [modalOpen, setModalOpen] = useState(false)
  const [modalMessage, setModalMessage] = useState("")

  const defaultMatrix = (n) => Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  const defaultVector = (n) => Array.from({ length: n }, () => 0)

  const resizeMatrix = (matrix, newN) => {
    const m = matrix ?? []
    return Array.from({ length: newN }, (_, i) => Array.from({ length: newN }, (_, j) => m[i]?.[j] ?? 0))
  }

  const resizeVector = (vector, newN) => {
    const v = vector ?? []
    return Array.from({ length: newN }, (_, i) => v[i] ?? 0)
  }

  const handleModelChange = (val) => {
    setModel(val)
    // initialize form data from defaults for the selected model
    if (val === "dynamic") {
      setFormData(dynamicDefaults())
    } else {
      setFormData(staticDefaults())
    }
  }

  const handleFormChange = (partial) => {
    setFormData((prev) => {
      const prevN = prev.n ?? 2
      let next = { ...prev, ...partial }

      if (partial.n !== undefined) {
        const newN = partial.n
        next = {
          ...next,
          n: newN,
          A: resizeMatrix(prev.A ?? defaultMatrix(prevN), newN),
          d: resizeVector(prev.d ?? defaultVector(prevN), newN),
          B: resizeMatrix(prev.B ?? defaultMatrix(prevN), newN),
        }
      }

      return next
    })
  }

    const handleRun = () => {
      const nFinal = formData.n ?? 2
      let out = null

      if (model === "static") {
        out = {
          model: "static",
          n: nFinal,
          A: formData.A ?? defaultMatrix(nFinal),
          d: formData.d ?? defaultVector(nFinal),
        }
        const Acheck = isNumericMatrix(out.A)
        const dcheck = isNumericVector(out.d)

        if (!Acheck || !dcheck) {
          setModalMessage('Некорректные значения в параметрах модели. Проверьте, что все поля матрицы A и вектора d заполнены числами.')
          setModalOpen(true)
          return
        }

      } else if (model === "dynamic") {
        out = {
          model: "dynamic",
          n: nFinal,
          A: formData.A ?? defaultMatrix(nFinal),
          d: formData.d ?? defaultVector(nFinal),
          B: formData.B ?? defaultMatrix(nFinal),
        }
        const Acheck = isNumericMatrix(out.A)
        const dcheck = isNumericVector(out.d)
        const Bcheck = isNumericMatrix(out.B)

        if (!Acheck || !dcheck || !Bcheck) {
          setModalMessage('Некорректные значения в параметрах модели. Проверьте, что все поля матриц A, B и вектора d заполнены числами.')
          setModalOpen(true)
          return
        }
        
      } else {
        // fallback: generic shape
        setModalMessage('Неверная модель.')
        setModalOpen(true)
      }

      console.log(out)

      if (typeof onRun === "function") onRun(out)
    }

  return (
    <div className="h-full flex flex-col">
      {/* Top - header with toggle */}
      <div className="flex items-center justify-end h-12 px-2">
        <Button variant="ghost" size="icon" onClick={toggle} aria-label={collapsed ? "Развернуть панель" : "Свернуть панель"}>
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </Button>
      </div>

      {/* Middle - scrollable content */}
      <div className="flex-1 overflow-auto px-2 py-2">
        {!collapsed && (
          <div className="space-y-4">
            {/* MODEL SELECT */}
            <Card>
              <CardHeader>
                <CardTitle>Model</CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={model} onValueChange={handleModelChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="static">Static Leontief</SelectItem>
                    <SelectItem value="dynamic">Dynamic Leontief</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Render model-specific controlled form component */}
            {model === "static" ? (
              <StaticModelForm collapsed={collapsed} data={formData} onChange={handleFormChange} />
            ) : (
              <DynamicModelForm collapsed={collapsed} data={formData} onChange={handleFormChange} />
            )}
          </div>
        )}
      </div>

      {/* Bottom - pinned to bottom */}
      <div className="p-2">
        {!collapsed ? (
          <Button className="w-full" onClick={handleRun}>
            Run simulation
          </Button>
        ) : (
          <div className="flex justify-center">
            <Button variant="ghost" size="icon" aria-label="Run" onClick={handleRun}>
              <Play />
            </Button>
          </div>
        )}
      </div>

      <Modal isOpen={modalOpen} title="Ошибка в параметрах" onClose={() => setModalOpen(false)}>
        <p>{modalMessage}</p>
      </Modal>
    </div>
  )
}