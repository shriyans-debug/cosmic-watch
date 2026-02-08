from fastapi import APIRouter
from app.services.nasa import get_asteroids

router = APIRouter(prefix="/asteroids", tags=["Asteroids"])

def calculate_risk(diameter_km, miss_distance_km, hazardous):
    score = 0

    if diameter_km and diameter_km > 0.5:
        score += 40
    elif diameter_km and diameter_km > 0.2:
        score += 20

    if miss_distance_km and miss_distance_km < 1_000_000:
        score += 40
    elif miss_distance_km and miss_distance_km < 5_000_000:
        score += 20

    if hazardous:
        score += 20

    return min(score, 100)

@router.get("/")
def asteroids():
    data = get_asteroids()
    results = []

    for date in data.get("near_earth_objects", {}):
        for obj in data["near_earth_objects"][date]:

            if not obj.get("close_approach_data"):
                continue  # skip bad data

            close = obj["close_approach_data"][0]

            diameter = (
                obj.get("estimated_diameter", {})
                   .get("kilometers", {})
                   .get("estimated_diameter_max")
            )

            miss_distance = float(
                close.get("miss_distance", {}).get("kilometers", 0)
            )

            hazardous = obj.get("is_potentially_hazardous_asteroid", False)

            risk_score = calculate_risk(diameter, miss_distance, hazardous)

            results.append({
                "name": obj.get("name"),
                "diameter_km": round(diameter, 3) if diameter else None,
                "velocity_kmph": round(
                    float(close.get("relative_velocity", {})
                    .get("kilometers_per_hour", 0)), 2
                ),
                "miss_distance_km": round(miss_distance, 2),
                "hazardous": hazardous,
                "risk_score": risk_score,
                "risk_level": (
                    "HIGH" if risk_score >= 70
                    else "MEDIUM" if risk_score >= 40
                    else "LOW"
                )
            })

    return {
        "count": len(results),
        "asteroids": sorted(results, key=lambda x: x["risk_score"], reverse=True)[:20]
    }
