KNOWLEDGE_BASE = {
    "payment": "Clients can create a Razorpay order from the Payments area and verify it after checkout. Freelancers receive wallet credits after successful verification.",
    "job": "Clients post jobs with scope, budget, duration, and skills. Freelancers browse active jobs and apply with a proposal and budget.",
    "resume": "Paste resume text into the AI Studio to extract skills and compare them with target requirements.",
    "proposal": "Use the proposal generator to draft a tailored pitch from your profile skills and the job description.",
    "fraud": "Each new job can be screened for suspicious wording, extreme budgets, and off-platform contact language before it goes live.",
}


def respond_to_user(message, user_role):
    lowered = message.lower()
    match = next((topic for topic in KNOWLEDGE_BASE if topic in lowered), None)
    reply = KNOWLEDGE_BASE.get(
        match,
        "FreelanceHub can help with job posting, applying, payments, AI proposals, resume parsing, and job recommendations.",
    )
    return {
        "reply": f"As a {user_role}, here is the best next step: {reply}",
        "intent": match or "general_support",
        "suggested_actions": [
            "Open the relevant dashboard section",
            "Review the AI Studio tools",
            "Check payments or applications for the current workflow",
        ],
    }
