def detect_fraud_probability(job_description, budget_min, budget_max):
    lowered = job_description.lower()
    risky_terms = ["telegram", "crypto", "quick money", "urgent transfer", "outside platform"]
    detected_terms = [term for term in risky_terms if term in lowered]
    signals = len(detected_terms)
    budget_span = max(budget_max - budget_min, 1)
    budget_ratio = budget_max / max(budget_min, 1)
    reasons = []

    if detected_terms:
        reasons.append(f"Risky phrases detected: {', '.join(detected_terms)}.")
    if budget_ratio > 10:
        reasons.append("Budget range is unusually wide.")
    if budget_span > 500000:
        reasons.append("Budget span is unusually large.")
    if "contact me on" in lowered or "whatsapp" in lowered:
        reasons.append("Off-platform contact language found.")

    risk_score = min(
        0.15
        + (signals * 0.18)
        + (0.12 if budget_ratio > 10 else 0)
        + (0.08 if budget_span > 500000 else 0)
        + (0.12 if "contact me on" in lowered or "whatsapp" in lowered else 0),
        0.97,
    )

    if risk_score >= 0.65:
        label = "high"
    elif risk_score >= 0.35:
        label = "medium"
    else:
        label = "low"

    return {
        "fraud_probability": round(risk_score, 4),
        "risk_label": label,
        "signals_found": signals,
        "reasons": reasons or ["No strong fraud signals detected."],
    }
