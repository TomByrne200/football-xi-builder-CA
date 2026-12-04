import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from database import Base
from main import app, get_db

#an in memory db only for the tests, so the real db is not being changed
test_engine =create_engine(
    "sqlite://", connect_args = {"check_same_thread": False},
    poolclass = StaticPool, #a shared connection for all  test requests
)

TestingSession = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)


#makes sessions on the test db available
def override_get_db():
    db = TestingSession()
    try:
        yield db
    finally:
        db.close()

# uses FastAPI to divert the get_db routes to the test db
app.dependency_overrides[get_db]= override_get_db

#gives each test a client and an empty db 
@pytest.fixture
def client():
    Base.metadata.create_all(bind=test_engine) #creates the db tables for testing 
    with TestClient(app) as test_client: 
        yield test_client #test_client runs the testing
    Base.metadata.drop_all(bind=test_engine) #wipes db after testing