from fastapi import FastAPI, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from . import database, models, schemas
from sqlalchemy import func
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


""" models.Base.metadata.create_all(bind=database.engine) """


def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()


origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,     # o usa "*" solo en DEV
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def index():
    return {"message": "hola chiquitines"}

# GET por ID (útil para pruebas puntuales)
@app.get("/comidas/{comida_id}", response_model=schemas.Comida)
def read_comida(comida_id: int, db: Session = Depends(get_db)):
    comida = db.query(models.Comida).filter(models.Comida.id == comida_id).first()
    if not comida:
        raise HTTPException(status_code=404, detail="Comida no encontrada")
    return comida

# GET con filtros opcionales
@app.get("/comidas/", response_model=list[schemas.Comida])
def read_comidas(
    nombre: str | None = Query(None, description="Filtrar por nombre de la comida"),
    min_calorias: float | None = Query(None, description="Calorías mínimas"),
    max_calorias: float | None = Query(None, description="Calorías máximas"),
    db: Session = Depends(get_db)
):
    query = db.query(models.Comida)

    # Filtro por nombre
    if nombre:
        query = query.filter(models.Comida.nombre.ilike(f"%{nombre}%"))
    
    # Filtro por calorías
    if min_calorias is not None:
        query = query.filter(models.Comida.calorias >= min_calorias)
    if max_calorias is not None:
        query = query.filter(models.Comida.calorias <= max_calorias)

    return query.all()

# POST: Crear comida (201)
@app.post("/comidas/", response_model=schemas.Comida, status_code=status.HTTP_201_CREATED)
def crear_comida(comida: schemas.ComidaCreate, db: Session = Depends(get_db)):
    if not comida.nombre.strip():
        raise HTTPException(status_code=400, detail="El nombre no puede estar vacío")
    
    nueva_comida = models.Comida(
        nombre=comida.nombre,
        calorias=comida.calorias,
        proteinas=comida.proteinas,
        grasas=comida.grasas,
        carbohidratos=comida.carbohidratos
    )

    db.add(nueva_comida)
    db.commit()
    db.refresh(nueva_comida)
    return nueva_comida

# PUT: Actualizar comida
@app.put("/comidas/{comida_id}", response_model=schemas.Comida)
def actualizar_comida(
    comida_id: int,
    comida: schemas.ComidaCreate,
    db: Session = Depends(get_db)
):
    comida_db = db.query(models.Comida).filter(models.Comida.id == comida_id).first()
    if not comida_db:
        raise HTTPException(status_code=404, detail="Comida no encontrada")

    if not comida.nombre.strip():
        raise HTTPException(status_code=400, detail="El nombre no puede estar vacío")

    # Actualizar campos
    comida_db.nombre = comida.nombre
    comida_db.calorias = comida.calorias
    comida_db.proteinas = comida.proteinas
    comida_db.grasas = comida.grasas
    comida_db.carbohidratos = comida.carbohidratos

    db.commit()
    db.refresh(comida_db)
    return comida_db

# DELETE: Eliminar comida
@app.delete("/comidas/{comida_id}", response_model=dict)
def eliminar_comida(comida_id: int, db: Session = Depends(get_db)):
    comida_db = db.query(models.Comida).filter(models.Comida.id == comida_id).first()
    if not comida_db:
        raise HTTPException(status_code=404, detail="Comida no encontrada")

    db.delete(comida_db)
    db.commit()
    return {"message": "Comida eliminada con éxito"}

# Endpoint para totales de macros (usa schema de respuesta)
@app.get("/estadisticas/", response_model=schemas.Estadisticas)
def estadisticas(db: Session = Depends(get_db)):
    totales = db.query(
        func.sum(models.Comida.calorias).label("calorias_totales"),
        func.sum(models.Comida.proteinas).label("proteinas_totales"),
        func.sum(models.Comida.grasas).label("grasas_totales"),
        func.sum(models.Comida.carbohidratos).label("carbohidratos_totales")
    ).first()

    # Si no hay comidas, devolvemos 0
    return {
        "calorias_totales": totales.calorias_totales or 0,
        "proteinas_totales": totales.proteinas_totales or 0,
        "grasas_totales": totales.grasas_totales or 0,
        "carbohidratos_totales": totales.carbohidratos_totales or 0
    }