<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Categoria extends Model
{
    protected $table = 'categorias';

    public $timestamps = false;

    protected $fillable = ['descripcion', 'abreviatura'];

    protected function casts(): array
    {
        return ['sn_activo' => 'boolean'];
    }

    public function items(): HasMany
    {
        return $this->hasMany(Item::class, 'id_categoria');
    }
}
