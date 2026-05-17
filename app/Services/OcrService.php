<?php

namespace App\Services;

use thiagoalessio\TesseractOCR\TesseractOCR;
use Imagick;
use Illuminate\Support\Str;

class OcrService
{
    public function preprocess(string $path): string
    {
        $imagick = new Imagick($path);

        $imagick->autoOrient();

        // Upscale 2x
        $imagick->resizeImage(
            $imagick->getImageWidth() * 2,
            $imagick->getImageHeight() * 2,
            Imagick::FILTER_LANCZOS,
            1
        );

        // Convert to grayscale
        $imagick->setImageColorspace(Imagick::COLORSPACE_GRAY);

        // Slight contrast boost (lebih soft dari sebelumnya)
        $imagick->contrastImage(1);

        // Light sharpen
        $imagick->sharpenImage(0, 0.8);

        // Adaptive threshold (lebih natural daripada thresholdImage)
        $imagick->adaptiveThresholdImage(15, 15, 5);

        // Set DPI
        $imagick->setImageResolution(300, 300);
        $imagick->setImageFormat('png');

        // Generate unique filename
        $processedPath = storage_path('app/public/ocr_' . Str::uuid() . '.png');
        $imagick->writeImage($processedPath);
        $imagick->clear();
        $imagick->destroy();

        return $processedPath;
    }

    public function extract(string $path): string
    {
        $processed = $this->preprocess($path);

        $ocr = new TesseractOCR($processed);

        // $ocr->oem(1)
        //     ->psm(3)
        //     ->lang('eng');
        //     ->config('tessedit_char_whitelist', '0123456789.:/kmCalMorningRun ');
        
        $ocr->psm(3)
            ->lang('eng');
            // ->config('tessedit_char_whitelist', '0123456789.:/kmCalMorningRun ');
        
        try {
            return $ocr->run();
        } catch (\Exception $e) {
            dd($e->getMessage()); // Lihat pesan error sistem yang lebih detail di sini
        }
        // return $ocr->run();
    }

    public function parse(string $text): array
    {
        $data = [];

        // Normalize text
        $text = str_replace(',', '.', $text);

        // Distance (support 9114 km OR 9.114 km)
        if (preg_match('/(\d+(\.\d+)?)\s?km/i', $text, $m)) {
            $data['distance_km'] = (float) $m[1];
        }

        // Pace
        if (preg_match('/(\d+:\d{2})\s?\/km/i', $text, $m)) {
            $data['pace'] = $m[1];
        }

        // Calories
        if (preg_match('/(\d+)\s?Cal/i', $text, $m)) {
            $data['calories'] = (int) $m[1];
        }

        // Elevation (harus ada spasi sebelum m biar gak tabrakan sama km)
        if (preg_match('/(\d+)\s+m(?![a-z])/i', $text, $m)) {
            $data['elevation_m'] = (int) $m[1];
        }

        // Moving time (ambil yang format mm:ss paling masuk akal)
        if (preg_match_all('/\b\d{1,2}:\d{2}\b/', $text, $matches)) {
            $data['moving_time'] = $matches[0][0] ?? null;
        }

        return $data;
    }
}