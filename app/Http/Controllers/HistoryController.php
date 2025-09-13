<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class HistoryController extends Controller
{
    public function index() {
        $results = DB::table('audit_trail')
                    ->join('users', 'audit_trail.userid', '=', 'users.id')
                    ->select('users.id', 'audit_trail.userid', 'users.name', 'audit_trail.action', 'audit_trail.did', 'audit_trail.ref_table', 'audit_trail.ref_table_id', 'audit_trail.created_at', 'audit_trail.updated_at')
                    ->orderBy('audit_trail.id', 'desc')
                    ->get();

        $response['status'] = 'success';
        $response['message'] = 'history';
        $response['data'] = $results;

        return response()->json($response);
    }

    public function getHistoryByUser($userId) {
        $results = DB::table('audit_trail')
                    ->join('users', 'audit_trail.userid', '=', 'users.id')
                    ->select('users.id', 'audit_trail.userid', 'users.name', 'audit_trail.action', 'audit_trail.did', 'audit_trail.ref_table', 'audit_trail.ref_table_id', 'audit_trail.created_at', 'audit_trail.updated_at')
                    ->orderBy('audit_trail.id', 'desc')
                    ->where('audit_trail.userid', $userId)
                    ->get();

        $response['status'] = 'success';
        $response['message'] = 'history';
        $response['data'] = $results;

        return response()->json($response);
    }
}
