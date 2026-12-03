<?php

namespace App\Http\Requests;

use App\Models\Categoria;
use App\Models\Item;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ItemRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->route('item')?->sn_activo ?? true;
    }

    protected function prepareForValidation(): void
    {
        $descripcion = $this->input('descripcion');

        if (is_string($descripcion)) {
            $this->merge(['descripcion' => Str::upper($descripcion)]);
        }
    }

    public function rules(): array
    {
        $item = $this->route('item');
        $descripcion = Rule::unique(Item::class, 'descripcion');
        $categoria = Rule::exists(Categoria::class, 'id');

        if ($item) {
            $descripcion->ignore($item);
        }

        if (! $item || ! in_array($this->input('id_categoria'), [$item->id_categoria, (string) $item->id_categoria], true)) {
            $categoria->where('sn_activo', true);
        }

        return [
            'descripcion' => ['bail', 'required', 'string', 'max:150', $descripcion],
            'precio' => ['bail', 'required', 'numeric', 'decimal:0,2', 'between:0,9999999999.99'],
            'cantidad' => ['sometimes', 'bail', 'required', 'integer', 'min:0', 'max:4294967295'],
            'id_categoria' => ['bail', 'required', 'integer', $categoria],
        ];
    }

    public function messages(): array
    {
        return [
            'descripcion.required' => 'Ingresá una descripción.',
            'descripcion.string' => 'La descripción debe ser texto.',
            'descripcion.max' => 'La descripción admite hasta 150 caracteres.',
            'descripcion.unique' => 'Ya existe un ítem con esa descripción.',
            'precio.required' => 'Ingresá un precio.',
            'precio.numeric' => 'El precio debe ser un número.',
            'precio.decimal' => 'El precio admite hasta dos decimales.',
            'precio.between' => 'El precio debe estar entre 0 y 9.999.999.999,99.',
            'cantidad.required' => 'Ingresá la cantidad disponible.',
            'cantidad.integer' => 'La cantidad debe ser un número entero.',
            'cantidad.min' => 'La cantidad no puede ser negativa.',
            'cantidad.max' => 'La cantidad no puede superar 4.294.967.295 unidades.',
            'id_categoria.required' => 'Seleccioná una categoría.',
            'id_categoria.integer' => 'Seleccioná una categoría válida.',
            'id_categoria.exists' => 'La categoría seleccionada no está disponible.',
        ];
    }
}
