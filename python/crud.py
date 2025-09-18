from sqlalchemy.orm import Session
from . import models, schemas     

# Obtener todas las comidas
def get_comidas(db: Session):
    return db.query(models.Comida).all()

# Crear comida
def create_comida(db: Session, comida: schemas.ComidaCreate):
    nueva_comida = models.Comida(**comida.dict())
    db.add(nueva_comida)
    db.commit()
    db.refresh(nueva_comida)
    return nueva_comida

# Actualizar comida
def update_comida(db: Session, comida_id: int, comida: schemas.ComidaCreate):
    comida_db = db.query(models.Comida).filter(models.Comida.id == comida_id).first()
    if comida_db is None:
        return None
    
    for key, value in comida.dict().items():
        setattr(comida_db, key, value)

    db.commit()
    db.refresh(comida_db)
    return comida_db

# Eliminar comida
def delete_comida(db: Session, comida_id: int):
    comida_db = db.query(models.Comida).filter(models.Comida.id == comida_id).first()
    if comida_db is None:
        return None
    
    db.delete(comida_db)
    db.commit()
    return True