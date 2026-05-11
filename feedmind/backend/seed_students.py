import asyncio
from typing import Iterable

from sqlalchemy import select

from backend.auth.models import Student
from backend.auth.security import get_password_hash
from backend.database.session import get_db, init_db




DEMO_STUDENTS: list[dict] = [
    {
        "student_name": "Aarav Sharma",
        "roll_number": "23P31A4497",
        "password": "test123",
        "department": "CSE",
        "year": 1,
    },
    {
        "student_name": "Diya Nair",
        "roll_number": "23P31A4451",
        "password": "test123",
        "department": "ECE",
        "year": 2,
    },
    {
        "student_name": "Rohit Verma",
        "roll_number": "23P31A4520",
        "password": "test123",
        "department": "IT",
        "year": 3,
    },
    {
        "student_name": "Meera Joshi",
        "roll_number": "23P31A4604",
        "password": "test123",
        "department": "DS",
        "year": 1,
    },
    {
        "student_name": "Karthik Iyer",
        "roll_number": "23P31A4688",
        "password": "test123",
        "department": "AIML",
        "year": 4,
    },
]


async def seed_students(demo_students: Iterable[dict] = DEMO_STUDENTS) -> int:
    """Insert demo student accounts if roll_number does not exist."""

    # Ensure tables exist
    await init_db()

    # get_db is an async generator
    db_gen = get_db()
    db = await db_gen.__anext__()

    inserted = 0
    try:
        for s in demo_students:
            roll = s["roll_number"]
            res = await db.execute(select(Student).where(Student.roll_number == roll))
            existing = res.scalar_one_or_none()
            if existing:
                continue

            student = Student(
                student_name=s["student_name"],
                roll_number=roll,
                password=get_password_hash(s["password"]),
                department=s["department"],
                year=int(s["year"]),
            )
            db.add(student)
            await db.commit()
            inserted += 1

    finally:
        # close generator
        try:
            await db_gen.aclose()
        except Exception:
            pass

    return inserted


def main() -> None:
    inserted = asyncio.run(seed_students())
    print(f"Seed completed. Inserted {inserted} new student(s).")


if __name__ == "__main__":
    main()

