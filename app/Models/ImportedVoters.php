<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ImportedVoters extends Model
{
    protected $table = 'imported_voters';
    protected $primaryKey = 'id';
    protected $fillable = [
        'firstname',
        'middle',
        'lastname',
        'precinct',
        'address',
        'brgy',
        'assigned',
        'userid'
    ];
}
