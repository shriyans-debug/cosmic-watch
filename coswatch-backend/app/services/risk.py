def calculate_risk(diameter_km, velocity_kms, miss_distance_km, hazardous):
    score = 0

    score += 30 if diameter_km > 1 else 20 if diameter_km > 0.5 else 10
    score += 30 if velocity_kms > 20 else 20 if velocity_kms > 10 else 10
    score += 30 if miss_distance_km < 500000 else 20 if miss_distance_km < 1000000 else 10

    if hazardous:
        score += 10

    return min(score, 100)
