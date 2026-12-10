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


def test_api_muaddib(client):
    response = client.get("/api/muaddib")
    assert response.status_code == 200
    assert "text/html" in response.content_type
    assert b"MuadDib" in response.data
    image_url = response.data.decode().split('src="')[1].split('"')[0]
    with client.get(image_url) as image_response:
        assert image_response.status_code == 200


def test_ttt(client):
    response = client.get("/ttt")
    assert response.status_code == 200
    assert "text/html" in response.content_type
    assert b"ttt.css" in response.data
    assert b"ttt.js" in response.data
    assert b'id="board"' in response.data
    assert response.data.count(b'class="cell"') == 9


def test_kanban(client):
    response = client.get("/kanban")
    assert response.status_code == 200
    assert "text/html" in response.content_type
    assert b"kanban.css" in response.data
    assert b"kanban.js" in response.data
    assert b"Kanban Board" in response.data
    assert b'id="board"' in response.data
