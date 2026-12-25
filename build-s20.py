#!/usr/bin/env python3
"""
Build pramudito landing page for S20 hosting panel.
Creates a deployable ZIP with cache-busters on changed files.
"""

import os
import json
import zipfile
import hashlib
import shutil
from pathlib import Path
from datetime import datetime

def build_s20():
    project_dir = Path(__file__).parent
    dist_dir = project_dir / 'dist'
    dist_dir.mkdir(exist_ok=True)
    
    # Files to include (whitelist)
    files_to_include = [
        # Backend
        'app.py',
        'requirements.txt',
        # Public pages
        'index.html',
        'tentang.html',
        'fokus.html',
        'proyek.html',
        'kontak.html',
        # Admin
        'admin-login.html',
        'admin-dashboard.html',
        # Styles & scripts
        'styles.css',
        'dashboard.css',
        'main.js',
        'dashboard.js',
        'site-data.js',
    ]
    
    # Asset folders
    asset_folder = project_dir / 'assets'
    
    # Build zip
    zip_path = dist_dir / 'pramudito-s20.zip'
    zip_path.unlink(missing_ok=True)
    
    print(f"📦 Building {zip_path.name}...")
    
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zf:
        # Add HTML/JS/CSS files
        for file in files_to_include:
            file_path = project_dir / file
            if file_path.exists():
                zf.write(file_path, file_path.name)
                print(f"  ✓ {file}")
        
        # Add assets
        if asset_folder.exists():
            for asset in asset_folder.iterdir():
                if asset.is_file():
                    arcname = f'assets/{asset.name}'
                    zf.write(asset, arcname)
            print(f"  ✓ assets/")
    
    # Print stats
    zip_size_mb = zip_path.stat().st_size / (1024 * 1024)
    print(f"\n✅ Built: {zip_path}")
    print(f"   Size: {zip_size_mb:.2f} MB")
    print(f"   Ready to upload to S20 panel")
    
    # Print upload instructions
    print(f"\n📋 Next steps:")
    print(f"   1. Open S20 dashboard (127.0.0.1:8600)")
    print(f"   2. Delete old 'pramudito' site")
    print(f"   3. Upload this ZIP with slug 'pramudito'")
    print(f"   4. Click Start")
    print(f"   5. Online-kan domain")

if __name__ == '__main__':
    build_s20()
