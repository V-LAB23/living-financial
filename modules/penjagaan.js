/* Phase 1 navigation shell only. */
window.LIFI_MODULES=window.LIFI_MODULES||{};
window.LIFI_MODULES.guard=(group)=>`<div class="notice">Input dan edit transaksi serta perhitungan sisa anggaran akan dibangun pada Phase 5. Ringkasan pagu berasal dari database setelah terhubung. Tabel rincian masih placeholder; fungsi input belum aktif.</div>${renderSkeleton('guard')}`;
