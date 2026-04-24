<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Offer extends Model
{
    protected $fillable = [
        'insurance_request_id', 'insurer_name', 'price',
        'currency', 'bm_class', 'external_id', 'raw_data'
    ];

    protected $casts = [
        'raw_data' => 'array',
    ];

    public function insuranceRequest()
    {
        return $this->belongsTo(InsuranceRequest::class);
    }
}
