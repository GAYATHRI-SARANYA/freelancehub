from app.services.embedding_service import similarity_score


def recommend_jobs(profile_text, jobs):
    ranked = []
    for job in jobs:
        corpus = " ".join(
            [
                job.get("title", ""),
                job.get("description", ""),
                " ".join(job.get("skillsRequired", [])),
            ]
        )
        score = similarity_score(profile_text, corpus)
        ranked.append(
            {
                "job_id": str(job.get("_id", job.get("id", ""))),
                "title": job.get("title", ""),
                "score": round(score, 4),
                "category": job.get("category", ""),
                "skills_required": job.get("skillsRequired", []),
            }
        )

    ranked.sort(key=lambda item: item["score"], reverse=True)
    return {"recommendations": ranked[:5]}

