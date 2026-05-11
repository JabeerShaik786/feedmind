from pydantic import BaseModel


class RegisterRequest(BaseModel):
    student_name: str
    roll_number: str
    password: str
    department: str
    year: int


class LoginRequest(BaseModel):
    roll_number: str
    password: str