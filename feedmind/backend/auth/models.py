from sqlalchemy import Column, Integer, String

from backend.models.base import Base


class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)

    student_name = Column(String, nullable=False)

    roll_number = Column(
        String,
        unique=True,
        nullable=False
    )

    password = Column(String, nullable=False)

    department = Column(String, nullable=False)

    year = Column(Integer, nullable=False)