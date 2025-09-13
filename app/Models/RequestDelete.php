<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RequestDelete extends Model
{
    protected $table = 'request_delete';
    protected $primaryKey = 'id';
    protected $fillable = [
        'voterid',
        'reason',
        'status'
    ];
    use HasFactory;
}
