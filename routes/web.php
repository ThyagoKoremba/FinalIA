<?php

use App\Http\Controllers\CategoriaController;
use App\Http\Controllers\ItemController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/items');

Route::patch('items/{item}/activar', [ItemController::class, 'activar'])->name('items.activar');
Route::resource('items', ItemController::class)->except('show');

Route::resource('categorias', CategoriaController::class)
    ->parameters(['categorias' => 'categoria'])
    ->except('show');
