import pytest

from formations import FORMATIONS, validate_lineup

def lineup (GK, DEF, MID, FWD): #creates a list of postions 
    return ["GK"] * GK + ["DEF"] * DEF + ["MID"] * MID + ["FWD"] * FWD


# valid lineups tests
def test_valid_lineup_443():
    assert validate_lineup("4-3-3", lineup(1,4,3,3)) == [] 

def test_valid_lineup_442():
    assert validate_lineup("4-4-2", lineup(1,4,4,2)) == [] 

def test_valid_lineup_4231():
    assert validate_lineup("4-2-3-1", lineup(1,4,5,1)) == [] 

def test_valid_lineup_no_order():
    positions = ["FWD", "DEF", "MID", "GK", "FWD", "DEF", "MID", "DEF", "FWD", "DEF", "MID"]
    assert validate_lineup("4-3-3", positions) == []

#wrong number of players in lineup tests
def test_invalid_empty_lineup():
    errors = validate_lineup("4-4-2", [])
    assert "No players on starting XI" in errors

def test_invalid_not_enough_players():
    errors = validate_lineup("4-4-2", lineup(1, 4,4,1))
    assert "not enough players on Starting XI" in errors

def test_invalid_too_many_players():
    errors = validate_lineup("4-4-2", lineup(1, 4,4,3))
    assert "too many players on Starting XI" in errors

# gk tests
def test_invalid_no_gk():
    errors = validate_lineup("4-4-2", lineup(0,4,4,3))
    assert "GK needs to be used" in errors

def test_invalid_too_many_gk():
    errors = validate_lineup("4-4-2", lineup(2,4,4,1))
    assert "too many GKs used" in errors

# mixing up lineups tests
def test_invalid_433_as_442():
    errors = validate_lineup("4-4-2", lineup(1,4,3,3))
    assert "4-4-2 requires 4 mids and 2 forwards, switch formation to 4-3-3 if needed" in errors

#bad input tests
def test_invalid_formation_input_error():
    with pytest.raises(ValueError):
        validate_lineup("5-2-3", lineup(1,5,2,3))

#check each formation adds to 11
@pytest.mark.parametrize("name", ["4-3-3", "4-4-2", "4-2-3-1"])
def test_formation_count(name):
    assert sum(FORMATIONS[name].values()) == 11

#check each formation has 1 gk
@pytest.mark.parametrize("name", ["4-3-3", "4-4-2", "4-2-3-1"])
def test_formation_gk_count(name):
    assert FORMATIONS[name]["GK"] ==1




