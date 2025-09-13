<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EncoderBarangay extends Model
{
    protected $table = 'encoder_brgy'; // Replace with your actual table name
    protected $primaryKey = 'id';
    protected $fillable = [
        'userid',
        'brgyid'
    ];

    public $timestamps = false;

    public function user()
    {
        return $this->belongsTo(User::class, 'userid', 'id');
    }

    public function barangay()
    {
        return $this->belongsTo(Barangay::class, 'brgyid', 'id');
    }
}
