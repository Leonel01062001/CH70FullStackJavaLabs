from main import episode_fetch

# Test 1
def test_episode_1():
    response = episode_fetch(1)
    assert response["id"] == 1

# Test 2
def test_episode_2():
    response = episode_fetch(2)
    assert response["id"] == 2

# Test 3
def test_episode_10():
    response = episode_fetch(10)
    assert response["id"] == 10

# Test 4
def test_episode_name():
    response = episode_fetch(1)
    assert response["name"] == "Pilot"

