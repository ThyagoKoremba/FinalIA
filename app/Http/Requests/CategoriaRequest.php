<?php

namespace App\Http\Requests;

use App\Models\Categoria;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class CategoriaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->route('categoria')?->sn_activo ?? true;
    }

    protected function prepareForValidation(): void
    {
        foreach (['descripcion', 'abreviatura'] as $campo) {
            $valor = $this->input($campo);

            if (is_string($valor)) {
                $this->merge([$campo => Str::upper($valor)]);
            }
        }
    }

    public function rules(): array
    {
        $descripcion = Rule::unique(Categoria::class, 'descripcion');
        $abreviatura = Rule::unique(Categoria::class, 'abreviatura');

        if ($categoria = $this->route('categoria')) {
            $descripcion->ignore($categoria);
            $abreviatura->ignore($categoria);
        }

        return [
            'descripcion' => ['bail', 'required', 'string', 'max:100', $descripcion],
            'abreviatura' => ['bail', 'required', 'string', 'max:12', $abreviatura],
        ];
    }

    public function messages(): array
    {
        return [
            'descripcion.required' => 'Ingresá una descripción.',
            'descripcion.string' => 'La descripción debe ser texto.',
            'descripcion.max' => 'La descripción admite hasta 100 caracteres.',
            'descripcion.unique' => 'Ya existe una categoría con esa descripción.',
            'abreviatura.required' => 'Ingresá una abreviatura.',
            'abreviatura.string' => 'La abreviatura debe ser texto.',
            'abreviatura.max' => 'La abreviatura admite hasta 12 caracteres.',
            'abreviatura.unique' => 'Ya existe una categoría con esa abreviatura.',
        ];
    }
}
