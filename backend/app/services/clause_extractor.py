import json
import re
from app.services.gemini_service import get_gemini_response

def extract_clauses_from_text(text: str) -> list:
    max_len = 15000
    if len(text) > max_len:
        text = text[:max_len] + "... (truncated)"
    
    prompt = f"""
You are a legal contract analyzer. Extract all clauses from the contract below.

A clause is a section with a heading like "1. Definition", "Confidentiality", "Indemnification", "Termination", etc.

Return ONLY a JSON array. Each element is an object with:
- "clause_name": the heading/title (e.g., "Definition of Confidential Information")
- "clause_text": the full content of that clause (not just first line)

If no clear clauses, return a single clause named "Full Text" with the entire text.

Contract:
{text}

JSON output:
"""
    try:
        response = get_gemini_response(prompt)
        # Clean markdown
        response = re.sub(r"```json\s*|\s*```", "", response).strip()
        # Find first JSON array
        match = re.search(r'\[\s*\{.*?\}\s*\]', response, re.DOTALL)
        if match:
            clauses = json.loads(match.group(0))
        else:
            # Try parsing whole response as JSON
            clauses = json.loads(response)
        
        if isinstance(clauses, dict) and "clauses" in clauses:
            clauses = clauses["clauses"]
        if not isinstance(clauses, list):
            clauses = []
        
        if len(clauses) == 0:
            raise ValueError("No clauses extracted")
        
        return clauses
    except Exception as e:
        print(f"Clause extraction error: {e}. Using fallback regex extraction.")
        return fallback_clause_extraction(text)

def fallback_clause_extraction(text: str) -> list:
    """Extract clauses using common legal headings (regex fallback)"""
    # Common clause headings
    headings = [
        r"(?i)(definition of confidential information)",
        r"(?i)(confidentiality|non-disclosure)",
        r"(?i)(indemnification|indemnity)",
        r"(?i)(termination)",
        r"(?i)(limitation of liability)",
        r"(?i)(governing law|applicable law)",
        r"(?i)(force majeure)",
        r"(?i)(warranty|warranties)",
        r"(?i)(intellectual property)",
        r"(?i)(non-compete)",
        r"(?i)(return of property)",
        r"(?i)(entire agreement)",
        r"(?i)(severability)"
    ]
    clauses = []
    # Simple paragraph splitting
    paragraphs = re.split(r'\n\s*\n', text)
    current_name = "General"
    current_text = ""
    
    for para in paragraphs:
        para = para.strip()
        if not para:
            continue
        # Check if paragraph starts with a heading pattern
        matched = False
        for pattern in headings:
            if re.match(pattern, para, re.IGNORECASE):
                if current_text:
                    clauses.append({"clause_name": current_name, "clause_text": current_text.strip()})
                current_name = re.sub(r'^[\d\.\s]*', '', para[:50]).strip()
                current_text = para
                matched = True
                break
        if not matched:
            current_text += "\n" + para
    if current_text:
        clauses.append({"clause_name": current_name, "clause_text": current_text.strip()})
    
    if not clauses:
        clauses = [{"clause_name": "Full Text", "clause_text": text[:2000]}]
    return clauses