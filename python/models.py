from .database import Base 
from sqlalchemy import Column, Integer, String, Float

class Comida(Base):
    __tablename__ = "comidas"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String, index=True)
    calorias = Column(Float)
    proteinas = Column(Float)
    grasas = Column(Float)
    carbohidratos = Column(Float)