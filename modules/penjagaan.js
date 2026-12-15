/* Phase 1 navigation shell only. */
window.LIFI_MODULES=window.LIFI_MODULES||{};
window.LIFI_MODULES.guard=(group)=>`<div class="notice">Input dan edit transaksi serta perhitungan sisa anggaran akan dibangun pada Phase 5. Data yang tampil hanya simulasi. Tidak ada penyimpanan transaksi.</div>${renderSkeleton('guard')}`;
