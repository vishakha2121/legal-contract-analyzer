import google.generativeai as genai
from app.config import GOOGLE_API_KEY
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

genai.configure(api_key=GOOGLE_API_KEY)

# Dynamically find a working model
def get_available_model():
    try:
        models = genai.list_models()
        for m in models:
            if 'generateContent' in m.supported_generation_methods:
                # Prefer flash/pro models
                name = m.name
                if 'gemini-2.0' in name or 'gemini-1.5' in name or 'gemini-pro' in name:
                    logger.info(f"Using model: {name}")
                    return genai.GenerativeModel(name)
        # If no preferred, take first
        for m in models:
            if 'generateContent' in m.supported_generation_methods:
                logger.info(f"Using fallback model: {m.name}")
                return genai.GenerativeModel(m.name)
    except Exception as e:
        logger.error(f"Model listing failed: {e}")
    # Hardcoded fallbacks (try common names)
    for model_name in ["gemini-2.0-flash-exp", "gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"]:
        try:
            model = genai.GenerativeModel(model_name)
            # Quick test
            model.generate_content("test")
            logger.info(f"Hardcoded model works: {model_name}")
            return model
        except:
            continue
    raise Exception("No working Gemini model found. Check API key and enable Generative Language API.")

model = get_available_model()

def get_gemini_response(prompt: str) -> str:
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        logger.error(f"Gemini API error: {str(e)}")
        raise