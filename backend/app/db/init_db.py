from app.db.database import Base, engine
from app.models.user import User
from app.models.resume import Resume


def init_db():
    Base.metadata.create_all(bind=engine)