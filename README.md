# Sales Dashboard — Laravel

Dashboard penjualan bergaya *soft glass* dengan animasi transisi, dibangun di atas Laravel. Template ini mencakup:

- **Login beranimasi**: kartu login menyusut jadi bola, meluncur ke kiri, lalu memanjang menjadi sidebar sebelum dashboard muncul.
- **Sidebar ikon** (Home, Sales, Analytics, Customers, Settings) dengan menu aktif yang menyembul keluar.
- **Mode gelap/terang** lewat ikon lampu, dengan efek lingkaran yang melebar (di browser yang mendukung View Transitions).
- **Panel akun** yang meluncur dari kanan: profil, pengaturan toko, notifikasi, billing, activity log, sign out.
- Halaman **Orders** (filter tab, pencarian, filter channel, detail pesanan), **Create order**, **Payments**, **Returns**, **Discounts**, **Sales report**, **Top products**, **Customers**, **Segments**, dan **Settings**.
- Tampilan **responsif**: di HP, sidebar pindah ke bawah sebagai tab bar.

## Kebutuhan

- PHP 8.3 atau lebih baru dan Composer
- Node.js 20 atau lebih baru dan npm

## Instalasi

```bash
git clone https://github.com/rumtechid/sales-dashboard-laravel.git
cd sales-dashboard-laravel

composer install
cp .env.example .env
php artisan key:generate

npm install
npm run build      # atau: npm run dev, saat mengembangkan

php artisan serve
```

Buka `http://127.0.0.1:8000`. Halaman login menerima password apa saja: login di sini hanya simulasi.

## Struktur yang penting

| File | Isi |
| --- | --- |
| `routes/web.php` | Rute `/` ke dashboard |
| `app/Http/Controllers/DashboardController.php` | Data contoh pesanan, nama toko dan user yang dikirim ke tampilan |
| `resources/views/dashboard.blade.php` | Kerangka halaman Blade |
| `resources/js/dashboard.js` | Seluruh tampilan dan animasi (Preact + htm) |
| `resources/css/dashboard.css` | Gaya, tema gelap/terang, keyframe animasi, aturan responsif |

## Memakai data sendiri

Ganti array `$orders` di `DashboardController` dengan query ke model Anda, dengan kunci yang sama:

```php
'id', 'date', 'name', 'ch' /* Online | In store | Wholesale */, 'units', 'total',
'ful' /* Processing | Shipped | Completed | Draft | Cancelled */,
'pay' /* Paid | Unpaid | Partial | Refunded | Draft | Cancelled */
```

Nama toko diambil dari `APP_NAME` di `.env`. Jika masih `Laravel`, nama contoh yang dipakai.
Untuk membuka dashboard tanpa layar login, ubah `'startOnLogin' => false` di controller.

Perubahan yang dibuat di dashboard (order baru, status, pengaturan) hanya disimpan di browser selama halaman terbuka. Untuk menyimpannya, hubungkan aksi-aksi di `dashboard.js` ke rute API Laravel Anda.

## Lisensi

Kerangka Laravel berlisensi [MIT](https://opensource.org/licenses/MIT).
