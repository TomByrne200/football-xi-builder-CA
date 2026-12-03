import os
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from formations import FORMATIONS, validate_lineup

from database import Base, engine, SessionLocal
import models
import schemas

Base.metadata.create_all(bind=engine)

app = FastAPI(title = "Football XI Builder API")

allowed_origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:5173, http://127.0.0.1:5173"
).split(",")

app.add_middleware(
    CORSMiddleware, 
    allow_origins = [origin.strip() for origin in allowed_origins],
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"],
)

def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()

#reject player using jersey number another player has
def check_number_vacancy(db: Session, player_number: int, exclude_player_id: int | None = None):
    query = db.query(models.Player).filter(models.Player.player_number == player_number)

    if exclude_player_id is not None:
        query = query.filter(models.Player.id != exclude_player_id) #player keeps number in editing

    if query.first() is not None:
        raise HTTPException(status_code=400, detail=f"Number {player_number} is already taken")

def commit_or_error (db: Session, player_number: int): #commits change to db unless the unique rule on player_number is caught
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"Number {player_number} is already taken")


@app.get("/")
def read_root():
    return{"message": "Football XI Builder API is working!"}

@app.post("/players", response_model=schemas.Player)
def create_player(player: schemas.PlayerCreate, db: Session = Depends(get_db)):
    check_number_vacancy(db, player.player_number)
    db_player = models.Player(
        player_name = player.player_name,
        player_number = player.player_number,
        position = player.position,
        on_starting_xi = False
    )

    db.add(db_player)
    commit_or_error(db, player.player_number)
    db.refresh(db_player)

    return db_player

@app.get("/players", response_model=list[schemas.Player])
def get_players(db: Session = Depends(get_db)):
    players = db.query(models.Player).all()

    return players

@app.get("/players/{player_id}",response_model = schemas.Player)
def get_player(player_id: int, db: Session = Depends(get_db)):
    player = db.query(models.Player).filter(models.Player.id == player_id).first()

    if player is None:
        raise HTTPException(status_code=404, detail = "Player not found")

    return player

@app.put("/players/{player_id}", response_model = schemas.Player)
def update_player(player_id: int, updated_player: schemas.PlayerCreate, db: Session = Depends(get_db)):
    player = db.query(models.Player).filter(models.Player.id == player_id).first()

    if player is None:
        raise HTTPException(status_code=404, detail="Player not found")

    check_number_vacancy(db, updated_player.player_number, exclude_player_id=player_id)
    player.player_name = updated_player.player_name
    player.player_number = updated_player.player_number
    player.position = updated_player.position

    commit_or_error(db, updated_player.player_number)
    db.refresh(player)

    return player

MAX_STARTERS = 11

@app.patch("/players/{player_id}/starting-xi", response_model = schemas.Player) #modifying the status of the player on_starting_xi
def set_starting_xi(player_id: int, update: schemas.StartingXIUpdate, db: Session = Depends(get_db)):
    player = db.query(models.Player).filter(models.Player.id == player_id).first()

    if player is None:
        raise HTTPException(status_code=404, detail="Player not found")

    if update.on_starting_xi and not player.on_starting_xi:
        starters = db.query(models.Player).filter(models.Player.on_starting_xi == True).count() # start or bench player
        if starters >= MAX_STARTERS:
            raise HTTPException(status_code=400, detail="Max starters reached") # checks whether there are too many players added to the XI 
    
    player.on_starting_xi = update.on_starting_xi
    db.commit()
    db.refresh(player)

    return player

@app.get("/formations")
def get_formations():
    return FORMATIONS

@app.post("/lineup/validate", response_model = schemas.ValidateLineupRes)
def validate_starting_xi(request: schemas.ValidateLineupReq, db: Session = Depends(get_db)):
    starters = db.query(models.Player).filter(models.Player.on_starting_xi == True).all()
    positions = [player.position for player in starters]

    try:
        errors = validate_lineup(request.formation, positions)
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))
    
    return{
        "formation": request.formation,
        "valid": len(errors) == 0,
        "errors":errors
    }


@app.delete("/players/{player_id}") 
def delete_player(player_id: int, db: Session = Depends(get_db)):
    player = db.query(models.Player).filter(models.Player.id == player_id).first()

    if player is None:
        raise HTTPException(status_code = 404, detail = "Player not found")
        
    db.delete(player)
    db.commit()

    return {"message": "Player deleted sucessfully"}