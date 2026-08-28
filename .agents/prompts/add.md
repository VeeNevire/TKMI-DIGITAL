1. CRUD Admin & Master Data
      - Data Source
      - Fund
      - User
      - Role dan permission
      - Organization

  2. Penyempurnaan Excel Import
      - Preview sebelum import
      - Histori import
      - Detail error per baris
      - Validasi period_code
      - Validasi duplicate dan format tanggal

  3. Kalkulasi TKMI
      - Test formula RAW, RATIO, STDDEV_RETURNS, BETA
      - Validasi threshold score 1–5
      - Validasi total bobot harus 100%
      - Validasi missing input sebelum calculate

  4. Workflow Approval
      - UI approval multi-step
      - Tombol reject/return dengan catatan
      - Validasi role approver
      - Riwayat approval lengkap
      - Assessment locked tidak bisa diubah

  5. Dashboard
      - Filter berdasarkan assessment period
      - Trend score dari database
      - Factor breakdown aktual
      - KRI missing indicator
      - Data freshness dan action plan register

  6. AI Production
      - Laravel AI SDK belum terpasang karena akses Composer/Packagist sebelumnya gagal.
      - Saat ini sudah memakai OpenAI Responses API melalui Laravel HTTP Client.
      - Tambahkan rate limit, logging request ID, token/cost monitoring, dan structured response.
      - API key tetap server-side melalui .env.

  7. Security & Production
      - Audit log untuk semua perubahan penting
      - Rate limit endpoint AI, import, dan login
      - Policy authorization yang lebih granular
      - composer audit
      - Backup dan migration rollback test
      - Dokumentasi deployment dan environment