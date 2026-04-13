from flask import Blueprint, request

from app.services.chatbot_service import respond_to_user
from app.services.fraud_service import detect_fraud_probability
from app.services.proposal_service import generate_proposal_text
from app.services.recommendation_service import recommend_jobs
from app.services.resume_service import parse_resume

ai_blueprint = Blueprint("ai", __name__)


@ai_blueprint.get("/health")
def ai_health_route():
    return {
        "success": True,
        "message": "FreelanceHub AI routes healthy",
    }


@ai_blueprint.post("/recommend-jobs")
def recommend_jobs_route():
    payload = request.get_json(force=True)
    return recommend_jobs(payload.get("profile_text", ""), payload.get("jobs", []))


@ai_blueprint.post("/resume-parse")
def resume_parse_route():
    payload = request.get_json(force=True)
    return parse_resume(payload.get("resume_text", ""), payload.get("target_skills", []))


@ai_blueprint.post("/chatbot")
def chatbot_route():
    payload = request.get_json(force=True)
    return respond_to_user(payload.get("message", ""), payload.get("user_role", "freelancer"))


@ai_blueprint.post("/generate-proposal")
def proposal_route():
    payload = request.get_json(force=True)
    return generate_proposal_text(
        payload.get("freelancer_name", "Freelancer"),
        payload.get("job_title", ""),
        payload.get("job_description", ""),
        payload.get("freelancer_skills", []),
        payload.get("tone", "confident"),
    )


@ai_blueprint.post("/fraud-detect")
def fraud_route():
    payload = request.get_json(force=True)
    return detect_fraud_probability(
        payload.get("job_description", ""),
        payload.get("budget_min", 0),
        payload.get("budget_max", 0),
    )
