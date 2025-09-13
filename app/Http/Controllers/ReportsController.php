<?php

namespace App\Http\Controllers;

use App\Models\Barangay;
use App\Models\Voter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportsController extends Controller
{
    public function getEncodingProgressReport()
    {
        /* $report = DB::table('voters as v')
            ->join('barangay as b', 'v.brgy', '=', 'b.id')
            ->select(
                'v.brgy',
                DB::raw('COUNT(v.brgy) as encoded'),
                'b.name',
                'b.target',
                'b.population',
                DB::raw('(COUNT(v.brgy) / NULLIF(b.target, 0)) * 100 as progress')
            )
            ->groupBy('b.id', 'b.name', 'b.target', 'b.population') // Group by all non-aggregated columns
            ->orderBy('b.name')
            ->get(); */

        $report = DB::table('barangay as b')
            ->leftJoin('voters as v', 'v.brgy', '=', 'b.id')
            ->select(
                'b.id',
                'b.name',
                'b.target',
                'b.population',
                DB::raw('COUNT(v.id) as encoded'),
                DB::raw('(COUNT(v.id) / NULLIF(b.target, 0)) * 100 as progress')
            )
            ->groupBy('b.id', 'b.name', 'b.target', 'b.population')
            ->orderBy('b.name')
            ->get();

        $response['status'] = 'success';
        $response['message'] = 'getEncodingProgressReport';
        $response['data'] = $report;

        return response()->json($response);
    }

    public function getTopSummary($brgy)
    {
        $voters = Voter::where('brgy', $brgy)
                       ->where('assigned', 1)
                       ->orderBy('lastname')
                       ->orderBy('firstname')
                       ->get();

        $response['status'] = 'success';
        $response['message'] = 'getTopSummary';
        $response['data'] = $voters;

        return response()->json($response);
    }

    public function getBarangaySummary() {
        $barangays = Barangay::select([
            'barangay.id',
            'barangay.name',
            DB::raw("COUNT(CASE WHEN voters.category = 1 THEN 1 END) AS tops"),
            DB::raw("COUNT(CASE WHEN voters.category = 2 THEN 1 END) AS coordinators"),
            DB::raw("COUNT(CASE WHEN voters.category = 3 THEN 1 END) AS leaders"),
            DB::raw("COUNT(CASE WHEN voters.category = 4 THEN 1 END) AS members"),
            DB::raw("COUNT(CASE WHEN voters.category = 5 THEN 1 END) AS top_directs"),
            DB::raw("COUNT(CASE WHEN voters.category = 6 THEN 1 END) AS coor_directs"),
            DB::raw("COUNT(voters.id) AS total"), // safer to count by ID
            'barangay.target'
        ])
        ->leftJoin('voters', 'voters.brgy', '=', 'barangay.id')
        ->groupBy('barangay.id', 'barangay.name', 'barangay.target')
        ->orderBy('barangay.name')
        ->get();

        $response['status'] = 'success';
        $response['message'] = 'getBarangaySummary';
        $response['data'] = $barangays;

        return response()->json($response);
    }
}
