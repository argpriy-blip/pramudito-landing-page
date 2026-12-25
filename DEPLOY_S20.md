# Pramudito Landing Page — Deploy to S20 Hosting

Pramudito.id sekarang hosted di S20 panel. Panduan ini untuk deploy update dari local ke S20.

## ✅ Deployment Workflow

### 1️⃣ Update & Test Local (di Mac)
```bash
cd ~/Projects/pramudito-landing-page

# Edit file yang ingin di-update
# (mis. dashboard.html, styles.css, main.js, dll)

# Test localhost preview
# Server sudah berjalan di localhost:4173

# Verify changes di http://localhost:4173/index.html
```

### 2️⃣ Build Deployment Package
```bash
python3 build-s20.py
# Generates: dist/pramudito-s20.zip (0.77 MB)
```

### 3️⃣ Deploy ke S20 Panel

#### Access S20 Dashboard:
```bash
# Pastikan S20 phone terhubung & Termux running
# Buka: http://127.0.0.1:8600
```

#### Upload Steps:
1. **Delete old site**: 
   - Di dashboard, cari "pramudito" site
   - Klik tombol delete/hapus
   - Confirm

2. **Upload new ZIP**:
   - Klik tombol "Upload" atau "Tambah situs"
   - Choose: `dist/pramudito-s20.zip`
   - Slug: `pramudito` (must match untuk domain)
   - Pilih runtime: "Static HTML"
   - Klik Upload

3. **Start site**:
   - Tunggu upload selesai
   - Klik tombol Start/Jalankan
   - Tunggu status jadi "Running"

4. **Online-kan domain**:
   - Klik "Online" atau "Hubungkan domain"
   - Pilih domain: `pramudito.id`
   - Confirm

5. **Verify**:
   - Buka https://pramudito.id
   - Cek apakah semua change tampil dengan benar

### 4️⃣ Verify Changes Live

Setelah deploy, test di https://pramudito.id:
- [ ] Dashboard accessible di /dashboard.html
- [ ] Save button bekerja
- [ ] Save & reload preview button ada
- [ ] Email & WhatsApp validation bekerja
- [ ] Semua halaman (tentang, fokus, proyek, kontak) accessible
- [ ] Assets/images loading dengan benar

## 🔄 Rollback (jika ada masalah)

Kalau deployment error:
1. Di S20 dashboard, klik Delete pada "pramudito"
2. Upload ZIP dari backup/sebelumnya
3. Start & Online-kan lagi

ZIP backup tersimpan di `dist/` folder.

## 📝 Important Notes

- **Slug harus** `pramudito` (match dengan domain)
- **Runtime** harus "Static HTML" 
- **ZIP size limit** 50 MB (aman, punya hanya 0.77 MB)
- **Domain** harus `pramudito.id` (atau sesuai config)
- **Cloudflare** automatically update DNS ke S20 tunnel

## 🛠️ Local Testing Workflow (Recommended)

Sebelum upload ke S20, test di localhost dulu:

```bash
# Terminal 1: Start local server
cd ~/Projects/pramudito-landing-page
python3 -m http.server 4173 --bind 127.0.0.1

# Terminal 2: Buka browser
open http://localhost:4173/dashboard.html

# Edit & save
# Verify di http://localhost:4173/index.html
```

## 📋 Quick Checklist Before Deploy

- [ ] All local changes tested dan working
- [ ] `build-s20.py` run successfully
- [ ] ZIP file created di `dist/pramudito-s20.zip`
- [ ] S20 phone powered on & connected
- [ ] Dashboard 127.0.0.1:8600 accessible
- [ ] Old site backup (if needed)
- [ ] Ready to delete & re-upload

## 🚨 Troubleshooting

**"ZIP upload failed"**
- Check ZIP size < 50 MB ✓ (kami 0.77 MB)
- Confirm file is valid ZIP `unzip -t dist/pramudito-s20.zip`
- Try again

**"Site not accessible after deploy"**
- Confirm site status = "Running" di dashboard
- Confirm domain "Online" di dashboard
- Clear browser cache & refresh
- Wait 1-2 min untuk Cloudflare propagate

**"Changes not showing on live site"**
- Hard refresh browser (`Cmd+Shift+R` Mac)
- Check Safari cache (`Safari → Develop → Empty Caches`)
- Verify uploaded ZIP has latest changes

**"Can't connect to S20 dashboard"**
- Check phone is powered on
- Check USB/WiFi connection
- Check laptop S20 SSH config correct
- Try: `nc -vz -w 3 192.168.0.101 8022`

## 📞 Need Help?

Kalau ada yang tidak jelas, hubungi atau cek:
- S20 hosting references: `references/s20-hosting-deploy.md`
- Local preview: `localhost:4173`
- Dashboard: `127.0.0.1:8600`

---

**Last Updated**: 2026-12-25
