from pydantic import BaseModel, field_validator
from typing import Optional


class LeontiefInput(BaseModel):
    A: list[list[float]]
    d: list[float]
    sector_names: Optional[list[str]] = None  # названия отраслей для графа, опционально

    @field_validator("A")
    @classmethod
    def matrix_must_be_square(cls, v):
        n = len(v)
        for row in v:
            if len(row) != n:
                raise ValueError("Матрица A должна быть квадратной")
        return v

    @field_validator("sector_names")
    @classmethod
    def names_length_must_match(cls, v, info):
        if v is not None and "d" in info.data:
            if len(v) != len(info.data["d"]):
                raise ValueError("Количество названий отраслей должно совпадать с размером вектора d")
        return v


class GraphFlow(BaseModel):
    source: int
    target: int
    value: float


class SimulationResult(BaseModel):
    x: list[float]
    L: list[list[float]]
    flows: list[GraphFlow]
    sector_names: Optional[list[str]] = None