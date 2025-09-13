<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AuditTrail extends Model
{
    protected $table = 'audit_trail';
    protected $primaryKey = 'id';
    protected $fillable = [
        'userid',
        'action',
        'did',
        'ref_table',
        'ref_table_id'
    ];
    use HasFactory;
}
