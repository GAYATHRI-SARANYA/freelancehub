def generate_proposal_text(freelancer_name, job_title, job_description, freelancer_skills, tone):
    skills_line = ", ".join(freelancer_skills)
    proposal = (
        f"Hello, I am {freelancer_name}, and I would love to support your project, {job_title}. "
        f"My background in {skills_line} maps well to the scope you outlined: {job_description[:180]}. "
        f"I would approach this with a {tone} tone, clear milestones, proactive communication, and a delivery plan focused on measurable outcomes. "
        "I can begin with discovery, confirm priorities, move into implementation, and share weekly updates with risks, progress, and next steps."
    )
    return {
        "proposal": proposal,
        "sections": [
            "Relevant experience",
            "Execution plan",
            "Timeline and communication",
        ],
    }
