from app.db.database import Base, engine

# Import models
from app.models.user import User

def init_db():
    Base.metadata.create_all(bind=engine)