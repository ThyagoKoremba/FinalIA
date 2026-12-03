<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Item extends Model
{
    public $timestamps = false;

    protected $fillable = ['descripcion', 'precio', 'cantidad', 'id_categoria'];

    protected function casts(): array
    {
        return ['precio' => 'decimal:2', 'cantidad' => 'integer', 'sn_activo' => 'boolean'];
    }

    public function categoria(): BelongsTo
    {
        return $this->belongsTo(Categoria::class, 'id_categoria');
    }
}
