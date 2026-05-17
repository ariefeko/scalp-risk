<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Services\OcrService;

class OcrController extends Controller
{
    public function index()
    {
        return Inertia::render('Ocr/Test');
    }

    public function upload(Request $request, OcrService $ocr)
    {
        $request->validate([
            'image' => 'required|image|max:5120',
        ]);

        // simpan file upload
        $path = $request->file('image')->store('ocr', 'public');
        $fullPath = storage_path("app/public/{$path}");

        // OCR process
        $text = $ocr->extract($fullPath);
        $data = $ocr->parse($text);

        return Inertia::render('Ocr/Test', [
            'text' => $text,
            'data' => $data,
        ]);
    }
}
