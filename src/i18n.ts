import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  id: {
    translation: {
      "nav": {
        "home": "Beranda",
        "check_order": "Cek Pesanan",
        "order_history": "Riwayat",
        "promo": "Promo",
        "login": "Masuk",
        "signup": "Daftar"
      },
      "hero": {
        "title": "Top Up Game Favoritmu",
        "subtitle": "Proses Instan, Harga Termurah, & Terpercaya",
        "cta": "Mulai Sekarang"
      },
      "game": {
        "popular": "Game Populer",
        "all": "Lihat Semua",
        "search": "Cari Game...",
        "buy": "Beli Sekarang",
        "nominal": "Pilih Nominal",
        "account": "Data Akun",
        "payment": "Metode Pembayaran",
        "confirm": "Konfirmasi Pesanan",
        "error_account": "Harap lengkapi data akun kamu!",
        "error_nominal": "Harap pilih nominal top up!",
        "error_field_required": "Field ini wajib diisi"
      },
      "footer": {
        "about": "NovaStore adalah platform top up game termurah, tercepat, dan terpercaya di Indonesia.",
        "quick_links": "Menu Cepat",
        "support": "Dukungan",
        "rights": "Semua hak dilindungi."
      },
      "voucher": {
        "label": "Kode Voucher",
        "placeholder": "Masukkan kode voucher",
        "apply": "Gunakan",
        "invalid": "Kode voucher tidak valid",
        "success": "Voucher berhasil digunakan!"
      },
      "profile": {
        "edit": "Edit Profil",
        "display_name": "Nama Tampilan",
        "photo_url": "URL Foto Profil",
        "save": "Simpan Perubahan",
        "success": "Profil berhasil diperbarui!",
        "error": "Gagal memperbarui profil."
      },
      "order": {
        "check_now": "Cek Pesanan Sekarang",
        "status_desc": "Cek status pesanan kamu secara real-time di sini.",
        "already_paid": "Sudah Melakukan Pembayaran?",
        "history": "Riwayat Pesanan",
        "id": "ID Pesanan",
        "game": "Game",
        "item": "Item",
        "amount": "Total",
        "status": "Status",
        "date": "Tanggal",
        "no_orders": "Belum ada riwayat pesanan.",
        "login_required": "Silakan masuk untuk melihat riwayat pesanan kamu."
      },
      "notifications": {
        "title": "Notifikasi",
        "empty": "Tidak ada notifikasi baru",
        "mark_all_read": "Tandai semua dibaca",
        "order_completed": "Pesanan Selesai",
        "order_cancelled": "Pesanan Dibatalkan",
        "order_pending": "Pesanan Menunggu",
        "view_order": "Lihat Pesanan"
      },
      "loading": "Memproses...",
      "trust_score": "Skor Kepercayaan Pelanggan"
    }
  },
  en: {
    translation: {
      "nav": {
        "home": "Home",
        "check_order": "Check Order",
        "order_history": "History",
        "promo": "Promo",
        "login": "Login",
        "signup": "Sign Up"
      },
      "hero": {
        "title": "Top Up Your Favorite Games",
        "subtitle": "Instant Process, Best Price, & Trusted",
        "cta": "Start Now"
      },
      "game": {
        "popular": "Popular Games",
        "all": "See All",
        "search": "Search Games...",
        "buy": "Buy Now",
        "nominal": "Select Nominal",
        "account": "Account Data",
        "payment": "Payment Method",
        "confirm": "Confirm Order",
        "error_account": "Please complete your account data!",
        "error_nominal": "Please select a top up nominal!",
        "error_field_required": "This field is required"
      },
      "footer": {
        "about": "NovaStore is the cheapest, fastest, and most trusted game top up platform in Indonesia.",
        "quick_links": "Quick Links",
        "support": "Support",
        "rights": "All rights reserved."
      },
      "voucher": {
        "label": "Voucher Code",
        "placeholder": "Enter voucher code",
        "apply": "Apply",
        "invalid": "Invalid voucher code",
        "success": "Voucher applied successfully!"
      },
      "profile": {
        "edit": "Edit Profile",
        "display_name": "Display Name",
        "photo_url": "Photo URL",
        "save": "Save Changes",
        "success": "Profile updated successfully!",
        "error": "Failed to update profile."
      },
      "order": {
        "check_now": "Check Order Now",
        "status_desc": "Check your order status in real-time here.",
        "already_paid": "Already Made a Payment?",
        "history": "Order History",
        "id": "Order ID",
        "game": "Game",
        "item": "Item",
        "amount": "Amount",
        "status": "Status",
        "date": "Date",
        "no_orders": "No order history found.",
        "login_required": "Please login to view your order history."
      },
      "notifications": {
        "title": "Notifications",
        "empty": "No new notifications",
        "mark_all_read": "Mark all as read",
        "order_completed": "Order Completed",
        "order_cancelled": "Order Cancelled",
        "order_pending": "Order Pending",
        "view_order": "View Order"
      },
      "loading": "Processing...",
      "trust_score": "Customer Trust Score"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('lang') || 'id',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
