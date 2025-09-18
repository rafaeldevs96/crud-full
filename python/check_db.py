from database import SessionLocal
from models import Comida

db = SessionLocal()
comidas = db.query(Comida).all()
print(comidas)
db.close()