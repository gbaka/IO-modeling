from abc import ABC, abstractmethod
import numpy as np


class IOModel(ABC):
    
    @abstractmethod
    def validate(self):
        """Проверка корректности входных данных"""
        pass
    
    @abstractmethod
    def compute(self) -> dict:
        """Основной расчёт, возвращает словарь результатов"""
        pass
    
    def build_graph_flows(self, A: np.ndarray, x: np.ndarray, threshold=0.01) -> list[dict]:
        """Общий метод построения потоков для графа — одинаков для всех моделей"""
        flows = []
        n = len(x)
        for i in range(n):
            for j in range(n):
                value = A[j][i] * x[i]
                if value > threshold:
                    flows.append({"source": i, "target": j, "value": round(value, 4)})
        return flows
    

class LeontiefModel(IOModel):
    
    def __init__(self, A: list[list[float]], d: list[float]):
        self.A = np.array(A, dtype=float)
        self.d = np.array(d, dtype=float)
        self.n = len(d)
    
    def validate(self):
        if self.A.shape != (self.n, self.n):
            raise ValueError(f"Матрица A должна быть {self.n}×{self.n}")
        if np.any(self.A < 0):
            raise ValueError("Коэффициенты матрицы A не могут быть отрицательными")
        # Условие продуктивности: все собственные значения (I - A) должны быть положительными
        eigenvalues = np.linalg.eigvals(np.eye(self.n) - self.A)
        if np.any(eigenvalues.real <= 0):
            raise ValueError("Матрица не удовлетворяет условию продуктивности")
    
    def compute(self) -> dict:
        self.validate()
        I = np.eye(self.n)
        L = np.linalg.inv(I - self.A)   # матрица полных затрат
        x = L @ self.d                   # вектор валового выпуска
        flows = self.build_graph_flows(self.A, x)
        
        return {
            "x": x.tolist(),
            "L": L.tolist(),
            "flows": flows
        }