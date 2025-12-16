import os
import shutil
import zipfile
from typing import List


class FileManager:
    @staticmethod
    def create_zip(files: List[tuple], output_path: str):
        """Create ZIP from files list"""
        with zipfile.ZipFile(output_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
            for file_path, archive_name in files:
                if os.path.exists(file_path):
                    zipf.write(file_path, archive_name)

    @staticmethod
    def create_portfolio_structure(html: str, css: str, js: str, output_dir: str):
        """Create portfolio folder structure"""
        os.makedirs(output_dir, exist_ok=True)

        with open(os.path.join(output_dir, 'index.html'), 'w', encoding='utf-8') as f:
            f.write(html)

        with open(os.path.join(output_dir, 'styles.css'), 'w', encoding='utf-8') as f:
            f.write(css)

        if js:
            with open(os.path.join(output_dir, 'script.js'), 'w', encoding='utf-8') as f:
                f.write(js)

    @staticmethod
    def cleanup_directory(directory: str):
        """Remove directory and contents"""
        if os.path.exists(directory):
            shutil.rmtree(directory)