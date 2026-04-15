import os
import PyPDF2
from pdf2image import convert_from_path
import pytesseract
from docx import Document
import logging

logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

def extract_text_from_file(file_path: str) -> str:
    ext = os.path.splitext(file_path)[1].lower()
    logger.info(f"Extracting from {file_path}, extension: {ext}")
    if ext == ".pdf":
        return extract_from_pdf(file_path)
    elif ext == ".docx":
        return extract_from_docx(file_path)
    else:
        raise ValueError(f"Unsupported file type: {ext}")

def extract_from_pdf(pdf_path: str) -> str:
    text = ""
    # Try normal text extraction
    try:
        with open(pdf_path, "rb") as f:
            reader = PyPDF2.PdfReader(f)
            for page in reader.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
        if text.strip():
            logger.info("Text extracted from PDF normally")
            return text
    except Exception as e:
        logger.warning(f"Normal PDF extraction failed: {e}")
    
    # Fallback to OCR
    try:
        logger.info("Attempting OCR...")
        images = convert_from_path(pdf_path, dpi=200)
        for img in images:
            text += pytesseract.image_to_string(img) + "\n"
        logger.info("OCR successful")
        return text
    except Exception as e:
        logger.error(f"OCR failed: {e}")
        raise

def extract_from_docx(docx_path: str) -> str:
    try:
        doc = Document(docx_path)
        text = "\n".join([para.text for para in doc.paragraphs])
        logger.info("DOCX extracted successfully")
        return text
    except Exception as e:
        logger.error(f"DOCX extraction failed: {e}")
        raise
    