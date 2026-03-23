Berikut adalah **Product Requirements Document (PRD)** yang komprehensif, mencakup seluruh logika bisnis yang telah kita diskusikan, dengan tambahan spesifikasi **Design UI** dan **Integrasi Dummy Data**.

---

# **Product Requirements Document (PRD)**

**Nama Proyek:** OmniSaaS ERP-MRP Retail System  
**Tema UI:** Modern Glassmorphism (Frosted Glass)  
**Status:** Front-End Development Phase (Dummy Driven)

---

## **1. Identitas Visual (Frosted Glass Style)**

Untuk mencapai estetika _Glassmorphism_ yang fungsional (tidak melelahkan mata), kita akan mengikuti panduan ini:

- **Background:** Menggunakan gradien halus atau abstrak dengan warna yang kontras (biru tua/ungu/teal) agar efek _blur_ terlihat jelas.
- **Card Styling:** \* `backdrop-filter: blur(16px) saturate(180%)`.
  - `background-color: rgba(255, 255, 255, 0.4)`.
  - `border: 1px solid rgba(255, 255, 255, 0.2)`.
- **Typography:** Menggunakan font Sans-Serif (seperti Inter atau Plus Jakarta Sans) dengan ketebalan medium untuk menjaga keterbacaan di atas latar belakang transparan.
- **Icons:** Menggunakan ikon 3D atau ikon garis tipis dengan efek _glow_.

---

## **2. Modul Utama & Spesifikasi Fungsional**

### **A. Organisasi & Hierarki (Multi-Tenant)**

- **Fitur:** _Tenant Switcher_ (untuk admin global) dan _Hierarchy Navigator_.
- **Dummy Logic:** Setiap komponen UI harus menampilkan label "Company" dan "Branch" yang aktif.
- **Struktur:** Company $\rightarrow$ Business Line $\rightarrow$ Pusat $\rightarrow$ Cabang $\rightarrow$ Ranting.

### **B. Point of Sale (POS) & Membership**

- **Fitur POS:** Pencarian produk via barcode/nama, kalkulator diskon, dan pemilihan metode pembayaran.
- **Integrasi Member:** Input No. HP/Email $\rightarrow$ Muncul Nama Member + Poin + Benefit Aktif.
- **Reward:** Notifikasi otomatis jika transaksi memicu _Milestone Reward_ (hadiah barang).
- **Kode Transaksi:** Generator otomatis kode unik harian.

### **C. MRP & Inventory (Traceability)**

- **Bill of Materials (BOM):** Panel detail komposisi produk (misal: isi parfum).
- **Supplier Tracking:** Label "Origin Supplier" pada setiap detail stok barang.
- **Stock Opname:** Tabel perbandingan antara "Stok Sistem" vs "Input Fisik" dengan bar indikator selisih warna merah/hijau.

### **D. ERP Finance & HRIS**

- **Finance:** Dashboard ringkasan arus kas, hutang (AP), dan piutang (AR).
- **HRIS:** Kalender jadwal _shift_ karyawan dan log absensi.
- **Audit Trail:** Halaman riwayat aktivitas user yang mencatat setiap perubahan data penting.

---

## **3. Arsitektur Data Dummy (Integrated JSON)**

Untuk Front-End, kita akan menggunakan satu "Source of Truth" dalam bentuk file JSON agar data di halaman POS sinkron dengan halaman Gudang.

**Contoh Struktur Relasi:**

- `Product_A` memiliki `supplier_id: 501`.
- `Supplier_501` memiliki `name: "Batik Indonesia"`.
- Jika di UI Kasir kita klik "Detail" pada `Product_A`, maka secara otomatis UI akan menampilkan "Suplier: Batik Indonesia".

---

## **4. Notification Engine (UI Side)**

Notifikasi akan muncul sebagai _Toast_ atau _Floating Modal_ dengan gaya frosted glass.

- **Kategori:** \* 🔵 Info: Stok menipis.
  - 🟢 Success: Transaksi berhasil & Poin member bertambah.
  - 🟠 Warning: Barang mendekati masa expired.
  - 🔴 Critical: Permintaan approval dari cabang ditolak.

---

## **5. Aturan Keamanan & Audit (UI Representation)**

- **Soft Deletes Indicator:** Data yang dihapus akan tampil di "Recycle Bin" dengan opacity rendah (transparan) sebelum benar-benar di-restore atau dihapus permanen.
- **Permission Shield:** Tombol tertentu (misal: "Approve Supplier") akan disembunyikan atau di-disable jika role user dummy bukan "Manager".

---

## **6. Skema Halaman (Front-End Sitemap)**

1.  **Auth Page:** Login dengan latar belakang gradien bergerak.
2.  **Dashboard:** Ringkasan statistik (Cards) dengan efek kaca.
3.  **POS Interface:** Layar utama kasir (Sidebar untuk keranjang, Main area untuk grid produk).
4.  **Inventory Manager:** List tabel produk dengan fitur filter per suplier.
5.  **MRP Workshop:** Panel khusus untuk mengatur BOM dan rencana produksi.
6.  **Admin Panel:** Pengaturan tenant, role user, dan audit log.
