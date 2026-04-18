from fastapi import APIRouter, HTTPException
from api.models import LeontiefInput, SimulationResult
from services.io_models import LeontiefModel

router = APIRouter()


@router.post("/simulate/leontief", response_model=SimulationResult)
def simulate_leontief(data: LeontiefInput):
    try:
        model = LeontiefModel(A=data.A, d=data.d)
        result = model.compute()
        return SimulationResult(
            **result,
            sector_names=data.sector_names
        )
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except np.linalg.LinAlgError:
        raise HTTPException(status_code=422, detail="Матрица вырождена, инверсия невозможна")