<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('items', function (Blueprint $table): void {
            $table->id();
            $table->string('descripcion', 150)->unique();
            $table->decimal('precio', 12, 2);
            $table->foreignId('id_categoria')
                ->constrained('categorias')
                ->restrictOnDelete();
            $table->boolean('sn_activo')->default(true);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('items');
    }
};
