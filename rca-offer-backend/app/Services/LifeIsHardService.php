<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class LifeIsHardService
{
    protected string $baseUrl = 'https://rca-qa.api.lifeishard.ro';

    public function getAuthToken(): ?string
    {
        $response = Http::post($this->baseUrl . '/auth', [
            'account' => 'test',
            'password' => 'test'
        ]);

        if ($response->successful()) {
            $data = $response->json();
            return $data['data']['token'] ?? null;
        }

        Log::error('LIH Auth Error: ' . $response->body());
        return null;
    }

    public function requestOffer(array $payload, string $token)
    {
        if (isset($payload['product']['policyholder']['taxId'])) {
            $cnp = preg_replace('/[^0-9]/', '', $payload['product']['policyholder']['taxId']);
            $payload['product']['policyholder']['taxId'] = (string)$cnp;
        }

        if (isset($payload['product']['vehicle']['owner']['taxId'])) {
            $cnp = preg_replace('/[^0-9]/', '', $payload['product']['vehicle']['owner']['taxId']);
            $payload['product']['vehicle']['owner']['taxId'] = (string)$cnp;
        }

        \Log::info('Payload RAW trimis la LIH:', ['json' => json_encode($payload)]);


        $response = Http::withHeaders([
            'token' => $token,
            'Accept' => 'application/json'
        ])->post($this->baseUrl . '/offer', $payload);

        if ($response->successful()) {
            return $response->json();
        }

        Log::error('LIH Offer Error: ' . $response->body());
        return $response->json();
    }
}
