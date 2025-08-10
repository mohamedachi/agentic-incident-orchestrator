# Agentic Incident Resolution Orchestrator (MVP)
**One-liner:** Autonomous multi-agent system that triages, diagnoses, and initiates incident remediation from enterprise knowledge sources via Google Gemini, integrated with ServiceNow ITSM.

## Contents
- architecture.md — architecture overview & technical design
- servicenow/incident_autoresolve.js — ServiceNow Glide script / Flow Designer snippet
- python/gemini_orchestrator.py — Python microservice skeleton that demonstrates Gemini + RAG orchestration
- n8n/workflow_incident.json — n8n workflow skeleton (importable)
- resume_pitch.txt — one-paragraph resume pitch

**Notes:** Replace `GEMINI_API_KEY`, `VECTOR_DB_KEY`, and ServiceNow credentials with secure secrets. This is a scaffold to accelerate prototyping.
