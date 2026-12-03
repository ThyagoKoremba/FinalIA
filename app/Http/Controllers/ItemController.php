<?php

namespace App\Http\Controllers;

use App\Http\Requests\ItemRequest;
use App\Models\Categoria;
use App\Models\Item;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Pagination\Paginator;
use Inertia\Inertia;
use Inertia\Response;

class ItemController extends Controller
{
    public function index(): Response
    {
        return $this->listado();
    }

    public function create(): Response
    {
        return $this->formulario();
    }

    public function store(ItemRequest $request): RedirectResponse
    {
        Item::create($request->validated());

        return $this->volverAlListado('Ítem registrado.');
    }

    public function edit(Item $item): Response
    {
        abort_unless($item->sn_activo, 404);

        return $this->formulario($item);
    }

    public function update(ItemRequest $request, Item $item): RedirectResponse
    {
        $item->update($request->validated());

        return $this->volverAlListado('Ítem actualizado.');
    }

    public function destroy(Item $item): RedirectResponse
    {
        $item->sn_activo = false;
        $item->save();

        return $this->volverAlListado('Ítem dado de baja.');
    }

    public function activar(Item $item): RedirectResponse
    {
        $item->sn_activo = true;
        $item->save();

        return $this->volverAlListado('Ítem activado.');
    }

    private function volverAlListado(string $mensaje): RedirectResponse
    {
        $pagina = Paginator::resolveCurrentPage();

        return to_route('items.index', $pagina > 1 ? ['page' => $pagina] : [])
            ->with('success', $mensaje);
    }

    private function formulario(?Item $item = null): Response
    {
        $categorias = Categoria::query()
            ->where(function (Builder $query) use ($item): void {
                $query->where('sn_activo', true);

                if ($item) {
                    $query->orWhereKey($item->id_categoria);
                }
            })
            ->orderBy('descripcion')
            ->get(['id', 'descripcion', 'sn_activo']);

        return $this->listado([
            'item' => $item,
            'categorias' => $categorias,
        ]);
    }

    private function listado(?array $formulario = null): Response
    {
        $consulta = Item::query()
            ->with('categoria:id,descripcion')
            ->orderByDesc('sn_activo')
            ->orderBy('descripcion');

        $porPagina = 5;
        $total = $consulta->count();
        $ultimaPagina = max(1, (int) ceil($total / $porPagina));
        $pagina = min(Paginator::resolveCurrentPage(), $ultimaPagina);

        $items = $consulta->paginate($porPagina, page: $pagina, total: $total)
            ->withPath(route('items.index'));

        return Inertia::render('Items/Index', [
            'items' => $items,
            'formulario' => $formulario,
        ]);
    }
}
