<?php

namespace App\Http\Controllers;

use App\Http\Requests\CategoriaRequest;
use App\Models\Categoria;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CategoriaController extends Controller
{
    public function index(): Response
    {
        return $this->listado();
    }

    public function create(): Response
    {
        return $this->listado(['categoria' => null]);
    }

    public function store(CategoriaRequest $request): RedirectResponse
    {
        Categoria::create($request->validated());

        return to_route('categorias.index')->with('success', 'Categoría registrada.');
    }

    public function edit(Categoria $categoria): Response
    {
        abort_unless($categoria->sn_activo, 404);

        return $this->listado(['categoria' => $categoria]);
    }

    public function update(CategoriaRequest $request, Categoria $categoria): RedirectResponse
    {
        $categoria->update($request->validated());

        return to_route('categorias.index')->with('success', 'Categoría actualizada.');
    }

    public function destroy(Categoria $categoria): RedirectResponse
    {
        $categoria->sn_activo = false;
        $categoria->save();

        return to_route('categorias.index')->with('success', 'Categoría dada de baja.');
    }

    private function listado(?array $formulario = null): Response
    {
        return Inertia::render('Categorias/Index', [
            'categorias' => Categoria::query()
                ->orderByDesc('sn_activo')
                ->orderBy('descripcion')
                ->get(),
            'formulario' => $formulario,
        ]);
    }
}
