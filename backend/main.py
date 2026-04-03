from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from fastapi.middleware.cors import CORSMiddleware

import models, schemas, database
from database import engine, get_db

# Create the database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Hackathon Registration API")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/register", response_model=schemas.RegistrationResponse, status_code=status.HTTP_201_CREATED)
def register_user(registration: schemas.RegistrationCreate, db: Session = Depends(get_db)):
    # Check if email already exists
    db_user = db.query(models.Registration).filter(models.Registration.email == registration.email).first()
    if db_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    new_registration = models.Registration(**registration.model_dump())
    db.add(new_registration)
    db.commit()
    db.refresh(new_registration)
    return new_registration

@app.get("/users", response_model=List[schemas.RegistrationResponse])
def get_users(db: Session = Depends(get_db)):
    users = db.query(models.Registration).all()
    return users

@app.get("/")
def read_root():
    return {"message": "Welcome to the Hackathon Registration API"}
