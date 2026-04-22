def calculate_risk(rul: float, max_rul: float = 130.0):
    # Health Score
    health_score = max(0, min(100, (rul / max_rul) * 100))
    
    # Failure Probability
    failure_prob = max(0, min(1, 1 - (rul / max_rul)))
    
    # Risk Level
    if failure_prob > 0.75:
        risk_level = "HIGH"
    elif failure_prob > 0.4:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"
        
    return {
        "health_score": round(health_score, 2),
        "failure_prob": round(failure_prob, 4),
        "risk_level": risk_level
    }
