import os
import shutil
from datetime import datetime

UPLOAD_DIR = "./backend/uploads"
BACKUP_DIR = f"./backups/uploads_{datetime.now().strftime('%Y%m%d_%H%M%S')}"

def backup_uploads():
    if not os.path.exists(UPLOAD_DIR):
        print("Uploads directory not found.")
        return
    os.makedirs(BACKUP_DIR, exist_ok=True)
    for file in os.listdir(UPLOAD_DIR):
        src = os.path.join(UPLOAD_DIR, file)
        dst = os.path.join(BACKUP_DIR, file)
        shutil.copy2(src, dst)
    print(f"Backup saved to {BACKUP_DIR}")

if __name__ == "__main__":
    backup_uploads()