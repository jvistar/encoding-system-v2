<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RequestEdit extends Model
{
    protected $table = 'request_edit';
    protected $primaryKey = 'id';
    protected $fillable = [
        'voterid',
        'firstname',
        'middle',
        'lastname',
        'brgy',
        'dob',
        'precinct',
        'address',
        'category',
        'top',
        'coordinator',
        'leader',
        'status'
    ];
    use HasFactory;

    public function barangay()
    {
        return $this->belongsTo(Barangay::class, 'brgy', 'id');
    }

    // Relationship to the Category model
    public function category()
    {
        return $this->belongsTo(Category::class, 'category', 'id');
    }

    public function topVoter()
    {
        return $this->belongsTo(Voter::class, 'top', 'id');
    }

    // Self-referential relationship for 'coordinator'
    public function coordinatorVoter()
    {
        return $this->belongsTo(Voter::class, 'coordinator', 'id');
    }

    // Self-referential relationship for 'leader'
    public function leaderVoter()
    {
        return $this->belongsTo(Voter::class, 'leader', 'id');
    }
}
