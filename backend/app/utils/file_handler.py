import os
import shutil
from fastapi import UploadFile
from app.config import UPLOAD_DIR

os.makedirs(UPLOAD_DIR, exist_ok=True)

async def save_upload_file(file: UploadFile) -> str:
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    return file_path

def delete_temp_file(file_path: str):
    if os.path.exists(file_path):
        os.remove(file_path)