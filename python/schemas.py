from pydantic import BaseModel, Field

class ComidaBase(BaseModel):
    nombre: str = Field(..., min_length=1)
    calorias: float = Field(..., ge=0)
    proteinas: float = Field(..., ge=0)
    grasas: float = Field(..., ge=0)
    carbohidratos: float = Field(..., ge=0)

class ComidaCreate(ComidaBase):
    pass

class Comida(ComidaBase):
    id: int
    class Config:
        from_attributes = True  # Pydantic v2 (antes: orm_mode = True)

class Estadisticas(BaseModel):
    calorias_totales: float
    proteinas_totales: float
    grasas_totales: float
    carbohidratos_totales: float