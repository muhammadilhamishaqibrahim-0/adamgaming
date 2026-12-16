<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\Pesanan;
use App\Models\Transaksi;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class MetaController extends ApiController
{
    public function __invoke(): JsonResponse
    {
        return $this->ok([
            'app' => 'E-LPG Rayhan API',
            'version' => 'v1',
            'roles' => User::LABEL_ROLE,
            'status_pesanan' => Pesanan::LABEL_STATUS,
            'jenis_pesanan' => ['antar', 'ambil'],
            'jenis_transaksi' => ['pemasukan', 'pengeluaran'],
            'kategori_transaksi' => Transaksi::query()->distinct()->orderBy('kategori')->pluck('kategori'),
            'satuan_produk' => ['tabung', 'unit', 'pcs'],
        ], 'Metadata API.');
    }
}
