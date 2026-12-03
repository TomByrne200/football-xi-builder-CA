#formation validation service
STARTING_XI_COUNT= 11

#set the player amount for each position in the formations
FORMATIONS = {
    "4-3-3": {"GK": 1, "DEF": 4, "MID":3, "FWD": 3},
    "4-4-2": {"GK": 1, "DEF": 4, "MID":4, "FWD": 2},
    "4-2-3-1": {"GK": 1, "DEF": 4, "MID":5, "FWD": 1}
}

#for checking outfield numbers with formation numbers in error messages
OUTFIELD_POSITIONS = {"DEF": "defenders", "MID": "mids", "FWD": "forwards"}

#run validattion checks with tests
def validate_lineup(formation: str, positions: list[str]) -> list[str]: 
    if formation not in FORMATIONS:
        raise ValueError(f"Invalid Formation: {formation}") 

    if len(positions) == 0:
        return ["No players on starting XI"]
    
    errors = []

    if len(positions) < STARTING_XI_COUNT:
        errors.append("not enough players on Starting XI")
    elif len(positions) > STARTING_XI_COUNT:
        errors.append("too many players on Starting XI")
    
    gk = positions.count("GK")
    if gk == 0:
        errors.append("GK needs to be used")
    elif gk > 1:
        errors.append("too many GKs used")

    if not errors:
        required = FORMATIONS[formation]

        counts = {
            "GK" : positions.count("GK"),
            "DEF" : positions.count("DEF"),
            "MID" : positions.count("MID"),
            "FWD" : positions.count("FWD")
        }

        wrong = []
        for position in ["DEF", "MID", "FWD"]:
            if counts[position] != required[position]:
                wrong.append(f"{required[position]} {OUTFIELD_POSITIONS[position]}")
        
        if wrong:
            message = f"{formation} requires " + " and ". join(wrong)

            for suggested_position, suggested_required in FORMATIONS.items():
                if counts == suggested_required:
                    message+= f", switch formation to {suggested_position} if needed"

            errors.append(message)
    return errors