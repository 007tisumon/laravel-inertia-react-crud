<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
// use Illuminate\Validation\Rule;

class UpdateProductRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        // $product = $this->route('product');

        return [

            'title' => [
                'required',
                'string',
                'max:255',
            ],
            'desc' => ['nullable', 'string'],
            'price' => ['required'],
            'isActive' => ['required', 'boolean'],
        ];

    }
}
