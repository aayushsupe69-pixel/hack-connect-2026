from pydantic import BaseModel, EmailStr, Field

class RegistrationBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(..., min_length=10, max_length=15)
    college: str = Field(..., min_length=2, max_length=200)

class RegistrationCreate(RegistrationBase):
    pass

class RegistrationResponse(RegistrationBase):
    id: int

    class Config:
        from_attributes = True
