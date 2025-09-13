<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Barangay extends Model
{
    protected $table = 'barangay';
    protected $primaryKey = 'id';
    protected $fillable = [
        'name',
        'population',
        'target',
        'particular'
    ];

    public function assignedUsers()
    {
        return $this->hasMany(EncoderBarangay::class, 'brgyid', 'id');
    }

    public function voters()
    {
        return $this->hasMany(Voter::class, 'brgy', 'id');
    }
}
