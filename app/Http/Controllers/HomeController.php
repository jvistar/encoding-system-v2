<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class HomeController extends Controller
{

        public function getEncoded(Request $request) {
                $input = $request->all();

                $tops = DB::table('voters')
                        ->join('users', 'users.id', '=', 'voters.userid')
                        ->where('voters.category', 1)
                        ->when($input['level'] != 1, function ($query) use ($input) {
                                return $query->where('users.id', $input['id']);
                                })
                        ->count('voters.id');

                $coords = DB::table('voters')
                        ->join('users', 'users.id', '=', 'voters.userid')
                        ->where('voters.category', 2)
                        ->when($input['level'] != 1, function ($query) use ($input) {
                                return $query->where('users.id', $input['id']);
                        })
                        ->count('voters.id');

                $leaders = DB::table('voters')
                        ->join('users', 'users.id', '=', 'voters.userid')
                        ->where('voters.category', 3)
                        ->when($input['level'] != 1, function ($query) use ($input) {
                                return $query->where('users.id', $input['id']);
                        })
                        ->count('voters.id');

                $members = DB::table('voters')
                        ->join('users', 'users.id', '=', 'voters.userid')
                        ->where('voters.category', 4)
                        ->when($input['level'] != 1, function ($query) use ($input) {
                                return $query->where('users.id', $input['id']);
                        })
                        ->count('voters.id');

                $unassigned = DB::table('imported_voters')
                        ->where('imported_voters.assigned', 0)
                        ->count('imported_voters.id');

                $dateFirstEncodedByUser = DB::table('voters')
                        ->join('audit_trail', 'voters.id', '=', 'audit_trail.ref_table_id')
                        ->where('audit_trail.userid', $input['id'])
                        ->orderBy('voters.created_at', 'asc')
                        ->value('voters.created_at');

                $dateFirstEncoded = DB::table('voters')
                        ->orderBy('voters.created_at', 'asc')
                        ->value('voters.created_at');

                $encoded = DB::table('voters')->where('assigned', 1)->count('id');
                $total = DB::table('barangay')->sum('target');

                $hashedPassword = Hash::make('54321');

                $data['tops'] = $tops;
                $data['coords'] = $coords;
                $data['leaders'] = $leaders;
                $data['members'] = $members;
                $data['unassigned'] = $unassigned;
                $data['dateFirstEncoded'] = $dateFirstEncoded;
                $data['dateFirstEncodedByUser'] = $dateFirstEncodedByUser;
                $data['encoded'] = $encoded;
                $data['total'] = $total;
                $data['password']  =$hashedPassword;


                $response['status'] = 'success';
                $response['message'] = 'dashboard data';
                $response['data'] = $data;

                return response()->json($response);
        }

        /* public function countEncodedVotersByBarangay(String $userid)
        {
                // Get the barangay IDs assigned to the user
                $assignedBarangays = DB::table('encoder_brgy')
                        ->where('userid', $userid)
                        ->pluck('brgyid');

                // Count the number of encoded voters per barangay
                $encodedVotersCount = DB::table('voters AS v')
                                        ->leftJoin('barangay AS b', 'v.brgy', '=', 'b.id')
                                        ->select('v.brgy AS brgyid', 'b.name AS brgyname', 'b.target', 'b.population', DB::raw('COUNT(v.id) AS encoded_voters_count'))
                                        ->whereIn('v.brgy', $assignedBarangays)
                                        ->where('v.userid', $userid)
                                        ->where('v.assigned', 1)
                                        ->groupBy('v.brgy', 'b.name')
                                        ->get();

                // Prepare the response
                $response['status'] = 'success';
                $response['message'] = 'number of encoded voters by barangay assigned to the user';
                $response['data'] = $encodedVotersCount;

                return response()->json($response);
        } */

        public function countEncodedVotersByBarangay(String $userid)
        {
                // Get the barangay IDs assigned to the user
                $assignedBarangays = DB::table('encoder_brgy')
                        ->where('userid', $userid)
                        ->pluck('brgyid');

                // Count the number of encoded voters per barangay, including those encoded by other users
                $encodedVotersCount = DB::table('barangay AS b')
                        ->leftJoin('voters AS v', function($join) use ($userid) {
                                $join->on('v.brgy', '=', 'b.id')
                                ->where('v.assigned', 1);
                        })
                        ->select(
                                'b.id AS brgyid',
                                'b.name AS brgyname',
                                'b.target',
                                'b.population',
                                DB::raw('SUM(CASE WHEN v.userid = "' . $userid . '" THEN 1 ELSE 0 END) AS encoded_by_user'),
                                DB::raw('SUM(CASE WHEN v.userid != "' . $userid . '" THEN 1 ELSE 0 END) AS encoded_by_others')
                        )
                        ->whereIn('b.id', $assignedBarangays)
                        ->groupBy('b.id', 'b.name', 'b.target', 'b.population')
                        ->orderBy('b.name', 'asc')
                        ->get();


                // Prepare the response
                $response['status'] = 'success';
                $response['message'] = 'Number of encoded voters by barangay assigned to the user, including counts from other users';
                $response['data'] = $encodedVotersCount;

                return response()->json($response);
        }
}
