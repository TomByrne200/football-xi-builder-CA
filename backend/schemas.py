from pydantic import BaseModel, Field, ConfigDict, field_validator
from typing import Literal

class PlayerBase(BaseModel):   # body for adding player
    player_name: str = Field(min_length = 2, max_length = 50)
    player_number: int = Field(ge = 1, le=99)
    position: Literal["GK", "DEF", "MID", "FWD"]

    @field_validator("player_name", mode="before") #checking name field, strips blank spaces
    @classmethod
    def strip_player_name(cls, value):
        if isinstance(value, str):
            value = value.strip()
            if not value:
                raise ValueError("field cannot be empty")
        return value

class PlayerCreate(PlayerBase): #adding player model to the db
    pass


class Player(PlayerBase): # add info to player
    id: int
    on_starting_xi: bool
    model_config = ConfigDict(from_attributes=True)

class StartingXIUpdate(BaseModel): #boddy for moving a player to the XI or taking them out
    on_starting_xi: bool

class ValidateLineupReq(BaseModel): #body sent by frontend to check validation
    formation: str

class ValidateLineupRes(BaseModel): # the result of the validation check
    formation: str
    valid: bool
    errors: list[str]

