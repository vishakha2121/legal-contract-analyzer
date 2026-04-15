from app.services.gemini_service import get_gemini_response

def generate_improved_wording(clause_name: str, clause_text: str) -> str:
    if len(clause_text) > 2000:
        clause_text = clause_text[:2000] + "..."
    
    prompt = f"""
Rewrite the following {clause_name} clause to be less risky and more balanced. 
Keep legal tone. Output only the improved clause text, no extra words.

Original: {clause_text}

Improved version:
"""
    try:
        improved = get_gemini_response(prompt).strip()
        if len(improved) < 10:
            return f"[Could not generate suggestion] Original: {clause_text}"
        return improved
    except Exception as e:
        return f"Error: {str(e)}\n\nOriginal: {clause_text}"