<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InsuranceLog extends Model
{
    protected $fillable = ['event_type', 'message', 'payload', 'user_ip'];
    protected $casts = [
        'payload' => 'array',
    ];
}
