from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from backend.auth.models import Student
from backend.auth.schemas import LoginRequest, RegisterRequest
from backend.auth.security import (
    ACCESS_TOKEN_EXPIRE_MINUTES,
    create_access_token,
    get_password_hash,
    verify_password,
)
from backend.database.session import get_db

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register")
async def register_student(
    payload: RegisterRequest,
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Student).where(Student.roll_number == payload.roll_number)
    )

    existing_student = result.scalar_one_or_none()

    if existing_student:
        raise HTTPException(
            status_code=400,
            detail="Roll number already exists"
        )

    student = Student(
        student_name=payload.student_name,
        roll_number=payload.roll_number,
        password=get_password_hash(payload.password),
        department=payload.department,
        year=payload.year,
    )

    db.add(student)
    await db.commit()

    return {
        "message": "Student registered successfully"
    }


@router.post("/login")
async def login_student(
    payload: LoginRequest,
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Student).where(Student.roll_number == payload.roll_number)
    )

    student = result.scalar_one_or_none()

    if not student:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    if not verify_password(payload.password, student.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    access_token = create_access_token(
        data={"sub": student.roll_number},
        expires_delta=timedelta(
            minutes=ACCESS_TOKEN_EXPIRE_MINUTES
        ),
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "student_name": student.student_name,
        "roll_number": student.roll_number,
    }