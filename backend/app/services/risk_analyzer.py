import json
import re
from app.services.gemini_service import get_gemini_response

def analyze_risk_of_clauses(clauses: list) -> list:
    result = []
    for clause in clauses:
        name = clause.get("clause_name", "Unknown")
        text = clause.get("clause_text", "")
        if len(text) > 2000:
            text = text[:2000] + "..."
        
        prompt = f"""
Analyze risk level of this {name} clause.
Risk levels: low (fair, balanced), medium (some concerns), high (very one-sided, dangerous).
Return ONLY valid JSON: {{"risk_level": "low/medium/high", "risk_reason": "one short sentence"}}

Clause: {text}
"""
        try:
            response = get_gemini_response(prompt)
            # Remove markdown and noise
            response = re.sub(r"```json\s*|\s*```", "", response).strip()
            # Find JSON object
            match = re.search(r'\{.*?"risk_level".*?\}', response, re.DOTALL)
            if match:
                data = json.loads(match.group(0))
            else:
                data = json.loads(response)
            clause["risk_level"] = data.get("risk_level", "medium").lower()
            clause["risk_reason"] = data.get("risk_reason", "")
        except:
            # Simple keyword-based fallback
            low_keywords = ["mutual", "both parties", "reasonable", "standard"]
            high_keywords = ["sole discretion", "unlimited", "no liability", "indemnify forever"]
            text_lower = text.lower()
            if any(k in text_lower for k in high_keywords):
                clause["risk_level"] = "high"
                clause["risk_reason"] = "Contains high-risk language (one-sided or unlimited liability)"
            elif any(k in text_lower for k in low_keywords):
                clause["risk_level"] = "low"
                clause["risk_reason"] = "Standard balanced language"
            else:
                clause["risk_level"] = "medium"
                clause["risk_reason"] = "Unable to parse, default medium risk"
        result.append(clause)
    return result