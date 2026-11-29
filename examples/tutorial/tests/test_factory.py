from flaskr import create_app


def test_config():
    """Test create_app without passing test config."""
    assert not create_app().testing
    assert create_app({"TESTING": True}).testing


def test_hello(client):
    response = client.get("/hello")
    assert response.data == b"Hello, World!"


def test_health(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.get_json() == {"status": "ok"}


def test_api_hello(client):
    response = client.get("/api/hello")
    assert response.status_code == 200
    assert b"Hello to you!" in response.data
    assert b"api_hello.css" in response.data
    assert b"style=" not in response.data
