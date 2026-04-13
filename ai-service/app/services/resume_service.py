import re


KNOWN_SKILLS = {
    "react",
    "node.js",
    "node",
    "express",
    "mongodb",
    "python",
    "flask",
    "nlp",
    "machine learning",
    "razorpay",
    "javascript",
    "typescript",
    "docker",
    "aws",
    "sql",
    "rest api",
    "next.js",
}


def parse_resume(resume_text, target_skills):
    lowered = resume_text.lower()
    extracted = sorted({skill for skill in KNOWN_SKILLS if skill in lowered})
    normalized_target_skills = [skill.lower() for skill in target_skills]
    matched = [skill for skill in normalized_target_skills if skill in lowered]
    match_score = len(matched) / max(len(normalized_target_skills), 1)
    lines = [line.strip() for line in resume_text.splitlines() if line.strip()]
    words = re.findall(r"[a-zA-Z0-9\.\+#]+", resume_text)
    years = re.findall(r"\b20\d{2}\b", resume_text)
    recent_year_span = max(len(set(years)) - 1, 0)

    return {
        "extracted_skills": extracted,
        "matched_target_skills": matched,
        "match_score": round(match_score, 4),
        "experience_estimate_years": min(recent_year_span, 15),
        "resume_length_words": len(words),
        "highlights": lines[:3],
        "summary": f"Detected {len(extracted)} skills and matched {len(matched)} requested skills.",
    }
