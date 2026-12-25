#!/usr/bin/env python3
"""
Pramudito Backend + Admin CMS
- Serve public website (static files)
- Serve admin dashboard (/dashboard)
- API for content management
- Admin authentication
"""

import os
import json
import hashlib
from datetime import datetime
from pathlib import Path
from functools import wraps

from flask import Flask, render_template, request, jsonify, session, redirect, url_for
from werkzeug.utils import secure_filename

# ============================================================================
# Config
# ============================================================================

app = Flask(__name__, static_folder='.', template_folder='.')
app.secret_key = os.getenv('SECRET_KEY', 'pramudito-dev-key-change-in-production')

UPLOAD_FOLDER = 'assets/uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'}
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_FILE_SIZE

# ============================================================================
# Data Storage
# ============================================================================

DATA_DIR = Path('data')
DATA_DIR.mkdir(exist_ok=True)

CONTENT_FILE = DATA_DIR / 'content.json'
ADMIN_FILE = DATA_DIR / 'admin.json'

def load_content():
    """Load content from JSON file or return default."""
    if CONTENT_FILE.exists():
        with open(CONTENT_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {}

def save_content(data):
    """Save content to JSON file."""
    with open(CONTENT_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def load_admin_config():
    """Load admin credentials."""
    if ADMIN_FILE.exists():
        with open(ADMIN_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {
        'users': [
            {
                'username': 'pramudito',
                'password_hash': hash_password('pramudito123'),
                'created_at': datetime.now().isoformat()
            }
        ]
    }

def save_admin_config(config):
    """Save admin configuration."""
    with open(ADMIN_FILE, 'w', encoding='utf-8') as f:
        json.dump(config, f, indent=2)

def hash_password(password):
    """Hash password with SHA256."""
    return hashlib.sha256(password.encode()).hexdigest()

# ============================================================================
# Authentication
# ============================================================================

def login_required(f):
    """Decorator for admin-only routes."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'admin_user' not in session:
            return redirect(url_for('admin_login'))
        return f(*args, **kwargs)
    return decorated_function

# ============================================================================
# Public Routes
# ============================================================================

@app.route('/')
def index():
    """Serve index.html"""
    return render_template('index.html')

@app.route('/<page>.html')
def page(page):
    """Serve page HTML (tentang, fokus, proyek, kontak)"""
    allowed_pages = ['tentang', 'fokus', 'proyek', 'kontak']
    if page in allowed_pages:
        return render_template(f'{page}.html')
    return "Page not found", 404

@app.route('/content.js')
def content_js():
    """Serve dynamic content.js with data from JSON."""
    content = load_content()
    js_content = f"window.SITE_CONTENT = {json.dumps(content, ensure_ascii=False)};"
    return app.response_class(js_content, mimetype='application/javascript')

# ============================================================================
# Admin Routes
# ============================================================================

@app.route('/dashboard')
@login_required
def admin_dashboard():
    """Serve admin dashboard."""
    return render_template('admin-dashboard.html')

@app.route('/admin/login', methods=['GET', 'POST'])
def admin_login():
    """Admin login page."""
    if request.method == 'POST':
        username = request.form.get('username')
        password = request.form.get('password')
        
        admin_config = load_admin_config()
        
        for user in admin_config.get('users', []):
            if user['username'] == username and user['password_hash'] == hash_password(password):
                session['admin_user'] = username
                return redirect(url_for('admin_dashboard'))
        
        return render_template('admin-login.html', error='Username atau password salah')
    
    return render_template('admin-login.html')

@app.route('/admin/logout')
def admin_logout():
    """Admin logout."""
    session.pop('admin_user', None)
    return redirect(url_for('admin_login'))

# ============================================================================
# API Routes (Admin)
# ============================================================================

@app.route('/api/admin/content', methods=['GET', 'POST'])
@login_required
def api_content():
    """Get or update content."""
    if request.method == 'GET':
        return jsonify(load_content())
    
    elif request.method == 'POST':
        data = request.get_json()
        save_content(data)
        return jsonify({'status': 'success', 'message': 'Content saved'})

@app.route('/api/admin/upload', methods=['POST'])
@login_required
def api_upload():
    """Upload asset (image)."""
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    
    if not allowed_file(file.filename):
        return jsonify({'error': 'File type not allowed'}), 400
    
    filename = secure_filename(file.filename)
    # Add timestamp to avoid collisions
    name, ext = os.path.splitext(filename)
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    filename = f"{name}_{timestamp}{ext}"
    
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)
    
    # Return relative path
    return jsonify({
        'status': 'success',
        'url': f'/assets/uploads/{filename}',
        'filename': filename
    })

@app.route('/api/admin/password', methods=['POST'])
@login_required
def api_change_password():
    """Change admin password."""
    data = request.get_json()
    current_password = data.get('current_password')
    new_password = data.get('new_password')
    
    if not new_password or len(new_password) < 8:
        return jsonify({'error': 'Password minimal 8 karakter'}), 400
    
    admin_config = load_admin_config()
    username = session['admin_user']
    
    for user in admin_config.get('users', []):
        if user['username'] == username:
            if user['password_hash'] != hash_password(current_password):
                return jsonify({'error': 'Password saat ini salah'}), 400
            
            user['password_hash'] = hash_password(new_password)
            save_admin_config(admin_config)
            return jsonify({'status': 'success', 'message': 'Password berhasil diubah'})
    
    return jsonify({'error': 'User not found'}), 404

# ============================================================================
# Utilities
# ============================================================================

def allowed_file(filename):
    """Check if file extension is allowed."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# ============================================================================
# Error Handlers
# ============================================================================

@app.errorhandler(404)
def not_found(error):
    return "Not found", 404

@app.errorhandler(500)
def server_error(error):
    return "Server error", 500

# ============================================================================
# Run
# ============================================================================

if __name__ == '__main__':
    # Determine port from environment or default
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('DEBUG', 'false').lower() == 'true'
    
    # For S20 hosting, should be production mode
    app.run(host='0.0.0.0', port=port, debug=debug)
