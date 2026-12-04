#API integration tests.
#calling the routes with the TestClient using the test db

def test_get_root(client):
    response = client.get("/")
    assert response.status_code == 200

def test_get_players_empty(client):
    response = client.get("/players")
    assert response.status_code == 200
    assert response.json() == [] #each test uses wiped test db, not real db