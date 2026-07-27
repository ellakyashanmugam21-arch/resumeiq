from sqlalchemy.orm import Session

from app.models.user import User
from app.auth.hashing import hash_password


def get_user_by_email(db: Session, email: str):
    """
    Get a user by email.
    """
    return db.query(User).filter(User.email == email).first()


def create_user(db: Session, full_name: str, email: str, password: str):
    """
    Create a new user with a hashed password.
    """

    hashed_password = hash_password(password)

    new_user = User(
        full_name=full_name,
        email=email,
        password=hashed_password
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


def get_user_by_id(db: Session, user_id: int):
    """
    Get a user by ID.
    """
    return db.query(User).filter(User.id == user_id).first()


def get_all_users(db: Session):
    """
    Get all users.
    """
    return db.query(User).all()


def delete_user(db: Session, user_id: int):
    """
    Delete a user by ID.
    """
    user = get_user_by_id(db, user_id)

    if not user:
        return None

    db.delete(user)
    db.commit()

    return user