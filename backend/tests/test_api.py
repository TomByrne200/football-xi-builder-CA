#API integration tests.
#calling the routes with the TestClient using the test db

def test_get_root(client):
    response = client.get("/")
    assert response.status_code == 200

def test_get_players_empty(client):
    response = client.get("/players")
    assert response.status_code == 200
    assert response.json() == [] #each test uses wiped test db, not real db


#helpers
def create_player(client, name = "John Player", number=10, position="MID"): #creates test player through API and returns json response
    return client.post("/players", json = {
        "player_name": name,
        "player_number": number,
        "position": position
    })

def start_player(client, player_id, start=True): #move player into starting XI
    return client.patch(f"/players/{player_id}/starting-xi", json={"on_starting_xi": start})

def build_starting_xi(client, GK, DEF, MID, FWD):
    positions  = ["GK"] * GK + ["DEF"] * DEF + ["MID"] * MID + ["FWD"] * FWD
    player_ids =[]
    for number, position in enumerate(positions, start=1): #add jersey numbers starting from 1 prevents duplicate number and unique number 
        player_id = create_player(client, name=f"Player {number}", number=number, position=position).json()["id"]
        start_player(client, player_id)
        player_ids.append(player_id)
    return player_ids

#CRUD tests

def test_create_player(client): #POST test
    response = create_player(client, name="Tom Byrne", number=6, position = "DEF")
    assert response.status_code == 200
    player_data = response.json()
    assert player_data ["player_name"] == "Tom Byrne"
    assert player_data ["player_number"] == 6
    assert player_data ["position"] == "DEF"
    assert player_data ["on_starting_xi"] == False 

def test_delete_player(client): #DELETE test
    player_id = create_player(client).json()["id"]
    response = client.delete(f"/players/{player_id}")
    assert response.status_code == 200
    assert client.get(f"/players/{player_id}").status_code == 404 #check if deleted

def test_update_player(client): # UPDATE test
    player_id = create_player(client).json()["id"]
    response = client.put(f"/players/{player_id}", json={
        "player_name": "update player test name",
        "player_number": 22,
        "position": "DEF"
    })
    assert response.status_code == 200
    assert response.json()["player_name"] == "update player test name"
    assert response.json()["position"] == "DEF"

def test_get_player(client): #GET test
    player_id = create_player(client).json()["id"]
    response = client.get(f"/players/{player_id}")
    assert response.status_code == 200
    assert response.json()["id"] == player_id

def test_missing_player(client): # missing player test
    response = client.get("/players/420")
    assert response.status_code == 404


def test_duplicate_number(client): #duplicate number test
    create_player(client, name = "OG player", number=7)
    response = create_player(client, name = "NEW player", number=7 )
    assert response.status_code == 400
    assert response.json()["detail"] == "Number 7 is already taken"


def test_blank_name(client): #blank player name test
    response = create_player(client, name=" ")
    assert response.status_code == 422

def test_invalid_position(client): #invalid position test
    response = create_player(client, position="GAFFER")
    assert response.status_code == 422


#starting XI tests
def test_start_player(client):
    player_id = create_player(client).json()["id"]
    response = start_player(client, player_id)
    assert response.status_code ==200
    assert response.json()["on_starting_xi"] == True

def test_sub_player(client):
    player_id = create_player(client).json()["id"]
    response = start_player(client, player_id, start=False)
    assert response.json()["on_starting_xi"] == False

def test_start_missing_player(client):
    response = start_player(client, 420)
    assert response.status_code ==404

def test_12th_man(client):#adds 12th man to starting xi
    build_starting_xi(client, 1,4,3,3)#11 starters
    twelfth_man_id = create_player(client, name="Twelfth man", number=12).json()["id"]
    response = start_player(client, twelfth_man_id)
    assert response.status_code == 400

#functional tests
def test_valid_433_lineup(client):
    build_starting_xi(client, 1, 4,3,3)
    response = client.post("/lineup/validate", json={"formation": "4-3-3"})
    assert response.json()["valid"] == True
    assert response.json()["errors"] == []

def test_suggest_433_to_442(client):
    build_starting_xi(client, 1, 4,3,3)
    response = client.post("/lineup/validate", json={"formation": "4-4-2"})
    assert response.json()["valid"] == False
    assert "switch formation to 4-3-3" in response.json()["errors"][0]






