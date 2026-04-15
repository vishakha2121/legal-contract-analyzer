from app.config import MAX_FILE_SIZE, ALLOWED_EXTENSIONS
import os

def validate_file_size(size: int) -> bool:
    return size <= MAX_FILE_SIZE

def validate_file_extension(filename: str) -> bool:
    ext = os.path.splitext(filename)[1].lower()
    return ext in ALLOWED_EXTENSIONS