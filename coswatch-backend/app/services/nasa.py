import os
import requests

# Prefer an environment variable; fall back to the provided key string.
NASA_API_KEY = os.environ.get(
    "NASA_API_KEY",
    "PmMDV3Rmi8Qs7OM0kZ1kCFdwBchdgYVtNUqdll4K",
)
BASE_URL = "https://api.nasa.gov/neo/rest/v1/feed"

def get_asteroids():
    params = {"api_key": NASA_API_KEY}
    response = requests.get(BASE_URL, params=params, timeout=10)
    response.raise_for_status()
    return response.json()
