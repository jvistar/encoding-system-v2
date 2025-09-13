<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Voter;
use Illuminate\Support\Facades\DB;
use App\Models\RequestEdit; // Assuming the RequestEdit model exists for the request_edit table
use App\Models\AuditTrail; // Assuming the AuditTrail model exists for the audit_trail table
use App\Models\RequestDelete;
use App\Models\Duplicate;
use App\Models\EncoderBarangay;
use App\Models\ImportedVoters;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;

class VoterController extends Controller
{

    public function __construct()
    {
        $this->voter = new Voter();
    }
    
    public function index()
    {
        $voters = DB::table('voters AS v')
                        ->leftJoin('barangay AS b', 'v.brgy', '=', 'b.id')
                        ->leftJoin('category AS c', 'v.category', '=', 'c.id')
                        ->leftJoin('users AS u', 'v.userid', '=', 'u.id')
                        ->leftJoin('voters AS t', 'v.top', '=', 't.id')
                        ->leftJoin('voters AS co', 'v.coordinator', '=', 'co.id')
                        ->leftJoin('voters AS l', 'v.leader', '=', 'l.id')
                        ->select([
                            'v.id',
                            'v.firstname',
                            'v.lastname',
                            'v.middle',
                            'v.brgy AS brgyid',
                            'b.name AS brgyname',
                            'v.category AS categoryid',
                            'c.name AS categoryname',
                            'v.dob as dob',
                            'v.address as address',
                            'v.precinct as precinct',
                            'v.top AS topid',
                            't.firstname AS top_firstname',
                            't.lastname AS top_lastname',
                            'v.coordinator AS coordinatorid',
                            'co.firstname AS coordinator_firstname',
                            'co.lastname AS coordinator_lastname',
                            'v.leader AS leaderid',
                            'l.firstname AS leader_firstname',
                            'l.lastname AS leader_lastname',
                            'v.assigned as assigned',
                            'u.name as username',
                            DB::raw('(SELECT id FROM request_edit WHERE request_edit.voterid = v.id AND request_edit.status = 0 ORDER BY id DESC LIMIT 1) AS request_edit_id'),
                            DB::raw('(SELECT id FROM request_delete WHERE request_delete.voterid = v.id AND request_delete.status = 0 ORDER BY id DESC LIMIT 1) AS request_delete_id'),
                        ])
                        ->where('v.assigned', 1)
                        ->orderBy('v.lastname', 'asc')
                        ->get();
    

        $response['status'] = 'success';
        $response['message'] = 'list of voters';
        $response['data'] = $voters;

        return response()->json($response);
    }

    public function show(String $userid)
    {
        // Get the barangay IDs assigned to the user
        $assignedBarangays = DB::table('encoder_brgy')
            ->where('userid', $userid)
            ->pluck('brgyid');

        // Query voters based on the assigned barangays and encoded by the user
        $voters = DB::table('voters AS v')
            ->leftJoin('barangay AS b', 'v.brgy', '=', 'b.id')
            ->leftJoin('category AS c', 'v.category', '=', 'c.id')
            ->leftJoin('voters AS t', 'v.top', '=', 't.id')
            ->leftJoin('voters AS co', 'v.coordinator', '=', 'co.id')
            ->leftJoin('voters AS l', 'v.leader', '=', 'l.id')
            ->select([
                'v.id',
                'v.firstname',
                'v.lastname',
                'v.middle',
                'v.brgy AS brgyid',
                'b.name AS brgyname',
                'v.category AS categoryid',
                'c.name AS categoryname',
                'v.dob as dob',
                'v.precinct as precinct',
                'v.address as address',
                'v.top AS topid',
                't.firstname AS top_firstname',
                't.lastname AS top_lastname',
                'v.coordinator AS coordinatorid',
                'co.firstname AS coordinator_firstname',
                'co.lastname AS coordinator_lastname',
                'v.leader AS leaderid',
                'l.firstname AS leader_firstname',
                'l.lastname AS leader_lastname',
                DB::raw('(SELECT id FROM request_edit WHERE request_edit.voterid = v.id AND request_edit.status = 0 ORDER BY id DESC LIMIT 1) AS request_edit_id'),
                DB::raw('(SELECT id FROM request_delete WHERE request_delete.voterid = v.id AND request_delete.status = 0 ORDER BY id DESC LIMIT 1) AS request_delete_id'),
            ])
            ->whereIn('v.brgy', $assignedBarangays) // Filter by assigned barangays
            ->where('v.assigned', 1) // Filter by assigned voters
            ->where('v.userid', $userid) // Filter by voters encoded by the user
            ->orderBy('v.lastname', 'asc')
            ->get();

        // Prepare the response
        $response['status'] = 'success';
        $response['message'] = 'list of voters assigned to the user and encoded by the user';
        $response['data'] = $voters;

        return response()->json($response);
    }

    public function getAllUnassignedVoters()
    {
        $voters = DB::table('voters')
            ->join('barangay', 'voters.brgy', '=', 'barangay.id')
            ->select('voters.id', 'voters.firstname', 'voters.lastname', 'voters.middle', 'barangay.name as brgyName')
            ->where('voters.assigned', 0)
            ->orderBy('voters.lastname')
            ->get();

        $response['status'] = 'success';
        $response['message'] = 'list of unassigned voters';
        $response['data'] = $voters;

        return response()->json($response);
    }

    public function store(Request $request) {
        $encode = $request['toEncode'];
        $user = $request['user'];
        $data = [];
        $importedVoterUpdates = [];
    
        if (isset($encode) && is_array($encode)) {
            foreach ($encode as $info) {
                if (isset($info['firstname'], $info['lastname'], $info['brgy'], $info['category'])) {
                    $data[] = [
                        'firstname' => isset($info['firstname']) ? strtoupper((string)$info['firstname']) : '',
                        'lastname' => isset($info['lastname']) ? strtoupper((string)$info['lastname']) : '',
                        'middle' => isset($info['middle']) ? (is_array($info['middle']) ? strtoupper(implode(' ', $info['middle'])) : strtoupper((string)$info['middle'])) : null,
                        'brgy' => $info['brgy'],
                        'dob' => $info['dob'],
                        'address' => $info['address'],
                        'precinct' => $info['precinct'],
                        'category' => $info['category'],
                        'top' => $info['top'] ?? null,
                        'coordinator' => $info['coordinator'] ?? null,
                        'leader' => $info['leader'] ?? null,
                        'assigned' => $info['assigned'],
                        'userid' => $user['id']
                    ];
                    
                    // If comelec is true, prepare update for imported_voters
                    if (isset($info['comelec']) && $info['comelec'] === true && isset($info['recordId'])) {
                        $importedVoterUpdates[] = $info['recordId'];
                    }
                }
            }
        }
    
        if (empty($data)) {
            return response()->json([
                'status' => 'fail',
                'message' => 'No valid data to encode.'
            ]);
        }
    
        $inputDataMap = [];
        foreach ($data as $info) {
            $key = strtolower($info['lastname']) . '|' . strtolower($info['firstname']) . '|' . $info['brgy'];
            $inputDataMap[$key] = $info;
        }
    
        $existingUsers = DB::table('voters')
            ->whereIn(DB::raw('LOWER(lastname)'), array_map('strtolower', array_column($data, 'lastname')))
            ->whereIn(DB::raw('LOWER(firstname)'), array_map('strtolower', array_column($data, 'firstname')))
            ->whereIn('brgy', array_column($data, 'brgy'))
            ->get(['id', 'firstname', 'lastname', 'middle', 'address', 'dob', 'precinct', 'brgy', 'category', 'top', 'coordinator', 'leader'])
            ->keyBy(function ($item) {
                return strtolower($item->lastname) . '|' . strtolower($item->firstname) . '|' . $item->brgy;
            });
    
        $insertedData = [];
        $duplicateData = [];
    
        foreach ($inputDataMap as $key => $info) {
            if (isset($existingUsers[$key])) {
                $duplicateData[] = $info;
            } else {
                $insertedData[] = $info;
            }
        }
    
        DB::beginTransaction();
        try {
            foreach ($duplicateData as $duplicate) {
                $key = strtolower($duplicate['lastname']) . '|' . strtolower($duplicate['firstname']) . '|' . $duplicate['brgy'];
                if (isset($existingUsers[$key])) {
                    DB::table('duplicate')->insert([
                        'ref_id' => $existingUsers[$key]->id,
                        'firstname' => $duplicate['firstname'],
                        'lastname' => $duplicate['lastname'],
                        'middle' => $duplicate['middle'],
                        'address' => $duplicate['address'],
                        'dob' => $duplicate['dob'],
                        'precinct' => $duplicate['precinct'],
                        'brgy' => $duplicate['brgy'],
                        'category' => $duplicate['category'],
                        'top' => $duplicate['top'],
                        'coordinator' => $duplicate['coordinator'],
                        'leader' => $duplicate['leader'],
                        'userid' => $user['id']
                    ]);
                }
            }
    
            $inserted = false;
            if (!empty($insertedData)) {
                $inserted = DB::table('voters')->insertOrIgnore($insertedData);
            }
    
            if (!empty($importedVoterUpdates)) {
                DB::table('imported_voters')->whereIn('id', $importedVoterUpdates)->update(['assigned' => 1]);
            }
    
            DB::commit();
    
            $response = [
                'status' => $inserted ? 'success' : 'fail',
                'message' => count($duplicateData) > 0 ? 'Encoding was successful, but duplicate data was found and stored.' : 'Encoding was successful, no duplicate entry was found.',
                'data' => count($duplicateData) > 0 ? $duplicateData : null
            ];
    
            return response()->json($response);
        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Error in store method: ' . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'An error occurred while processing the request. Details: ' . $e->getMessage()
            ], 500);
        }
    }
    

    public function storeImportedVoters(Request $request)
    {
        $encode = $request['toEncode'];
        $user = $request['user'];
        $data = [];

        // Validate and prepare the data
        if (!empty($encode) && is_array($encode)) {
            foreach ($encode as $info) {
                if (isset($info['firstname'], $info['lastname'], $info['brgy'], $info['precinct'], $info['address'])) {
                    $data[] = [
                        'firstname' => strtoupper($info['firstname']),
                        'lastname' => strtoupper($info['lastname']),
                        'middle' => isset($info['middle']) ? strtoupper($info['middle']) : null,
                        'brgy' => $info['brgy'],
                        'address' => strtoupper($info['address']),
                        'precinct' => $info['precinct'],
                        'created_at' => now(),
                        'updated_at' => now()
                    ];
                }
            }
        }

        // If no valid data, return an error response
        if (empty($data)) {
            return response()->json([
                'status' => 'fail',
                'message' => 'No valid data to encode. Please check the input format and ensure all required fields are provided.'
            ]);
        }

        DB::beginTransaction();

        try {
            // Insert into imported_voters table using the ImportedVoters model
            ImportedVoters::insert($data);

            // Prepare audit trail data
            $auditTrailData = [];
            foreach ($data as $info) {
                $auditTrailData[] = [
                    'userid' => $user['id'],
                    'action' => 'Import',
                    'did' => "Imported {$info['firstname']} {$info['middle']} {$info['lastname']} to imported_voters on " . now(),
                    'ref_table' => 'imported_voters',
                    'created_at' => now(),
                    'updated_at' => now()
                ];
            }

            // Insert audit trail
            DB::table('audit_trail')->insert($auditTrailData);

            DB::commit();

            return response()->json([
                'status' => 'success',
                'message' => 'Importing was successful.',
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Error in storeImportedVoters method: ' . $e->getMessage());
            return response()->json([
                'status' => 'error',
                'message' => 'An error occurred while processing the request. Details: ' . $e->getMessage()
            ], 500);
        }
    }




    public function assignImportedVoters(Request $request)
    {
        // Validate the request data
        $request->validate([
            'data' => 'required|array',
            'user' => 'required|array',
            'user.id' => 'required|integer',
        ]);

        $data = $request->input('data');
        $user = $request->input('user');

        // Define categories for better readability
        $categories = [
            1 => 'Top Coordinator',
            2 => 'Coordinator',
            3 => 'Family Leader',
            4 => 'Member',
            5 => 'Top Direct',
            6 => 'Coordinator Direct',
        ];

        // Use a transaction to ensure data integrity
        DB::beginTransaction();

        try {
            foreach ($data as $voterData) {

                // Insert voter into voters table
                $voter = Voter::create([
                    'category' => $voterData['category'],
                    'brgy' => $voterData['brgy'],
                    'assigned' => 1,
                    'userid' => $user['id'],
                    'top' => $voterData['top'] ?? null,
                    'coordinator' => $voterData['coordinator'] ?? null,
                    'leader' => $voterData['leader'] ?? null,
                    'firstname' => strtoupper($voterData['firstname']) ?? '',
                    'lastname' => strtoupper($voterData['lastname']) ?? '',
                    'middle' => strtoupper($voterData['middle']) ?? '',
                    'precinct' => $voterData['precinct'] ?? '',
                    'address' => strtoupper($voterData['address']) ?? '',
                    'created_at' => now(),
                ]);

                // Update imported_voters table by setting assigned = 1
                DB::table('imported_voters')
                    ->where('id', $voterData['id'])
                    ->update(['assigned' => 1]);

                // Log the action in the audit trail
                DB::table('audit_trail')->insert([
                    'userid' => $user['id'],
                    'action' => 'Assign',
                    'did' => "Assigned {$voter->firstname} {$voter->lastname} as {$categories[$voter->category]}",
                    'ref_table' => 'voters',
                    'ref_table_id' => $voter->id,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            // Commit the transaction
            DB::commit();

            return response()->json(['message' => 'Voters assignment was successful!'], 200);
        } catch (\Exception $e) {
            // Rollback the transaction in case of an error
            DB::rollBack();

            return response()->json(['message' => 'Voters assignment failed: ' . $e->getMessage()], 500);
        }
    }


    public function getMultipleEntries()
    {
        // Retrieve original voters with duplicates
        $originalVoters = Voter::select(
                'voters.id',
                'voters.firstname',
                'voters.middle',
                'voters.lastname',
                'voters.precinct',
                'voters.dob',
                'voters.category',
                'voters.created_at',
                'voters.updated_at',
                'voters.userid',
                'voters.brgy',
                'voters.address',
                'voters.top',
                'voters.coordinator',
                'voters.leader',
                'barangay.name AS brgy_name',
                'category.name AS category_name',
                DB::raw('CONCAT(top_voter.firstname, " ", top_voter.lastname) AS top_name'),
                DB::raw('CONCAT(coordinator_voter.firstname, " ", coordinator_voter.lastname) AS coordinator_name'),
                DB::raw('CONCAT(leader_voter.firstname, " ", leader_voter.lastname) AS leader_name'),
                'users_voters.name AS encoded_by',
                DB::raw("'voters' AS ref_table")
            )
            ->leftJoin('barangay', 'voters.brgy', '=', 'barangay.id')
            ->leftJoin('category', 'voters.category', '=', 'category.id')
            ->leftJoin('voters AS top_voter', 'voters.top', '=', 'top_voter.id')
            ->leftJoin('voters AS coordinator_voter', 'voters.coordinator', '=', 'coordinator_voter.id')
            ->leftJoin('voters AS leader_voter', 'voters.leader', '=', 'leader_voter.id')
            ->leftJoin('users AS users_voters', 'voters.userid', '=', 'users_voters.id')
            ->whereIn('voters.id', function ($query) {
                $query->select('ref_id')
                    ->from('duplicate')
                    ->where('status', 0);
            })
            ->get();

        // Retrieve duplicate records with status = 0
        $duplicateVoters = Duplicate::select(
                'duplicate.ref_id AS id',
                'duplicate.firstname',
                'duplicate.middle',
                'duplicate.lastname',
                'duplicate.precinct',
                'duplicate.dob',
                'duplicate.category',
                'duplicate.created_at',
                'duplicate.updated_at',
                'duplicate.userid',
                'duplicate.brgy',
                'duplicate.address',
                'duplicate.top',
                'duplicate.coordinator',
                'duplicate.leader',
                'barangay_duplicate.name AS brgy_name',
                'category_duplicate.name AS category_name',
                DB::raw('CONCAT(top_duplicate.firstname, " ", top_duplicate.lastname) AS top_name'),
                DB::raw('CONCAT(coordinator_duplicate.firstname, " ", coordinator_duplicate.lastname) AS coordinator_name'),
                DB::raw('CONCAT(leader_duplicate.firstname, " ", leader_duplicate.lastname) AS leader_name'),
                'users_duplicate.name AS encoded_by',
                DB::raw("'duplicate' AS ref_table")
            )
            ->leftJoin('barangay AS barangay_duplicate', 'duplicate.brgy', '=', 'barangay_duplicate.id')
            ->leftJoin('category AS category_duplicate', 'duplicate.category', '=', 'category_duplicate.id')
            ->leftJoin('voters AS top_duplicate', 'duplicate.top', '=', 'top_duplicate.id')
            ->leftJoin('voters AS coordinator_duplicate', 'duplicate.coordinator', '=', 'coordinator_duplicate.id')
            ->leftJoin('voters AS leader_duplicate', 'duplicate.leader', '=', 'leader_duplicate.id')
            ->leftJoin('users AS users_duplicate', 'duplicate.userid', '=', 'users_duplicate.id')
            ->where('duplicate.status', 0)
            ->get();

        // Combine the results
        $combinedResults = $originalVoters->concat($duplicateVoters);

        // Group the results by ID
        $groupedResults = $combinedResults->groupBy('id');

        // Prepare the response
        $response['data'] = $groupedResults;
        return response()->json($response);
    }

    public function resolveMultipleEntry(Request $request)
    {
        $voterData = $request->input('toEncode');
        $user = $request->input('user');
        
        if (!isset($voterData['id'])) {
            return response()->json(['status' => 'fail', 'message' => 'Voter ID is required'], 400);
        }

        $originalVoter = DB::table('voters')->where('id', $voterData['id'])->first();

        if (!$originalVoter) {
            return response()->json(['status' => 'fail', 'message' => 'Voter not found'], 404);
        }

        $buEntryData = [
            'firstname' => $originalVoter->firstname,
            'lastname' => $originalVoter->lastname,
            'middle' => $originalVoter->middle,
            'dob' => $originalVoter->dob,
            'address' => $originalVoter->address,
            'precinct' => $originalVoter->precinct,
            'category' => $originalVoter->category,
            'brgy' => $originalVoter->brgy,
            'top' => $originalVoter->top,
            'coordinator' => $originalVoter->coordinator,
            'leader' => $originalVoter->leader,
            'userid' => $originalVoter->userid
        ];

        DB::table('bu_entry')->insert($buEntryData);

        $updateVoterData = [
            'firstname' => $voterData['firstname'],
            'lastname' => $voterData['lastname'],
            'middle' => $voterData['middle'],
            'dob' => $voterData['dob'],
            'address' => $voterData['address'],
            'precinct' => $voterData['precinct'],
            'category' => $voterData['category'],
            'brgy' => $voterData['brgy'],
            'top' => $voterData['top'],
            'coordinator' => $voterData['coordinator'],
            'leader' => $voterData['leader'],
            'userid' => $voterData['userid']
        ];

        DB::table('voters')->where('id', $voterData['id'])->update($updateVoterData);

        DB::table('duplicate')
            ->where('ref_id', $voterData['id'])
            ->update(['status' => 1]);

        $auditTrailData = [
            'userid' => $user['id'], 
            'action' => 'Accept',
            'did' => 'Resolved the multiple entry data of ' . $voterData['firstname'] . ' ' . $voterData['lastname'] . ' on',
            'ref_table' => $voterData['ref_table'],
            'ref_table_id' => $voterData['id'],
            'created_at' => now(),
        ];

        DB::table('audit_trail')->insert($auditTrailData);

        return response()->json([
            'status' => '1',
            'message' => 'Multiple data entry resolved.',
        ]);
    }

    public function getOriginalDataById(string $voterId) {
        $originalData = Voter::with(['barangay', 'category', 'topVoter', 'coordinatorVoter', 'leaderVoter'])
                               ->orderBy('lastname')
                               ->where('id', $voterId)
                               ->first();

        return response()->json([
            'message' => 'Original Data',
            'data' => $originalData
        ], 200);
    }

    public function getPendingEditList() {
        // Fetch the latest records from the request_edit table where status is 0, grouped by record ID
        $pendingEdits = RequestEdit::with(['barangay', 'category', 'topVoter', 'coordinatorVoter', 'leaderVoter'])
            ->where('status', 0)
            ->orderBy('lastname')
            ->get()
            ->groupBy('voterid') // Group by the record ID
            ->map(function ($group) {
                return $group->sortByDesc('created_at')->first(); // Get the latest record in each group
            })
            ->values(); // Reset the keys to sequential integers

        return response()->json([
            'message' => 'List of Pending Edits (Latest Requests Only)',
            'data' => $pendingEdits
        ], 200);
    }

    public function getPendingDeleteList() {
        // Subquery to get the latest request_delete ID for each voterid
        $latestDeleteRequests = DB::table('request_delete as rd')
            ->select('voterid', DB::raw('MAX(id) as latest_id'))
            ->where('status', 0)
            ->groupBy('voterid');

        // Main query to fetch the latest pending delete requests
        $pendingDelete = DB::table('request_delete as rd')
            ->select(
                'rd.id',
                'rd.voterid',
                'v.firstname',
                'v.lastname',
                'v.middle',
                'brgy.name as brgy',
                'cat.name as category',
                'rd.reason'
            )
            ->leftJoin('voters as v', 'rd.voterid', '=', 'v.id')
            ->leftJoin('barangay as brgy', 'v.brgy', '=', 'brgy.id')
            ->leftJoin('category as cat', 'v.category', '=', 'cat.id')
            ->joinSub($latestDeleteRequests, 'latest', function ($join) {
                $join->on('rd.id', '=', 'latest.latest_id');
            })
            ->where('rd.status', 0)
            ->orderBy('v.lastname')
            ->get();

        return response()->json([
            'message' => 'List of Pending Deletes (Latest Requests Only)',
            'data' => $pendingDelete
        ], 200);
    }

    public function requestEdit(Request $request) {
        // Start a database transaction
        DB::beginTransaction();

        try {
            // Decode the payload data
            $data = $request->input('data');
            $user = $request->input('user'); // User data from payload

            // Check if the voter exists in the voters table
            $voter = Voter::find($data['id']);

            if ($voter) {
                // Check if the voter already exists in the request_edit table
                $requestEdit = RequestEdit::where('voterid', $voter->id)->first();

                if (!$requestEdit) {
                    // Scenario 1: Voter exists but is not in request_edit table
                    // Create a new mirror of the voter's data in request_edit table
                    $requestEdit = RequestEdit::create([
                        'voterid' => $voter->id,
                        'firstname' => strtoupper($voter->firstname),
                        'lastname' => strtoupper($voter->lastname),
                        'middle' => strtoupper($voter->middle),
                        'dob' => $voter->dob,
                        'address' => strtoupper($voter->address),
                        'precinct' => $voter->precinct,
                        'brgy' => $voter->brgy,
                        'category' => $voter->category,
                        'top' => $voter->top,
                        'coordinator' => $voter->coordinator,
                        'leader' => $voter->leader,
                        'status' => 0 // Default status for new requests
                    ]);
                } elseif ($requestEdit->status != 0) {
                    // Scenario 2: Voter exists in request_edit table, but status is not 0
                    // Create a new mirror of the voter's data in request_edit table
                    $requestEdit = RequestEdit::create([
                        'voterid' => $voter->id,
                        'firstname' => strtoupper($voter->firstname),
                        'lastname' => strtoupper($voter->lastname),
                        'middle' => strtoupper($voter->middle),
                        'dob' => $voter->dob,
                        'address' => strtoupper($voter->address),
                        'precinct' => $voter->precinct,
                        'brgy' => $voter->brgy,
                        'category' => $voter->category,
                        'top' => $voter->top,
                        'coordinator' => $voter->coordinator,
                        'leader' => $voter->leader,
                        'status' => 0 // Default status for new requests
                    ]);
                }

                // Update the request_edit record with the incoming payload data
                $requestEdit->update([
                    'firstname' => strtoupper($data['firstname']),
                    'lastname' => strtoupper($data['lastname']),
                    'middle' => strtoupper($data['middle']),
                    'dob' => $data['dob'],
                    'address' => strtoupper($data['address']),
                    'precinct' => $data['precinct'],
                    'brgy' => $data['brgy'],
                    'category' => $data['category'],
                    'top' => $data['top'] ? $data['top'] : null,
                    'coordinator' => $data['coordinator'] ? $data['coordinator'] : null,
                    'leader' => $data['leader'] ? $data['leader'] : null
                ]);

                // Log the action in the audit_trail table
                AuditTrail::create([
                    'userid' => $user['id'],  // User ID from the payload
                    'action' => 'Request Edit',
                    'did' => "Requested an edit of record of {$voter->firstname} {$voter->lastname}",
                    'ref_table' => 'voters',
                    'ref_table_id' => $data['id'],
                ]);

                // Commit the transaction
                DB::commit();

                return response()->json(['message' => 'Request for edit is successful!'], 200);
            } else {
                // If the voter does not exist, rollback the transaction
                DB::rollBack();
                return response()->json(['message' => 'Unable to process request for edit!'], 404);
            }
        } catch (\Exception $e) {
            // Rollback the transaction in case of any exception
            DB::rollBack();
            return response()->json(['message' => 'An error occurred while processing the request.', 'error' => $e->getMessage()], 500);
        }
    }

    public function updateRequest(Request $request) { //update the request edit - (admin side)
        // Validate the incoming request
        $request->validate([
            'user.id' => 'required|integer',
            'request.approved' => 'required|boolean',
            'request.voterid' => 'required|integer',
        ]);

        // Extract the payload
        $user = $request->input('user');
        $requestData = $request->input('request');

        // Begin a database transaction
        DB::beginTransaction();

        try {
            // Find the request_edit record with status = 0
            $requestEdit = RequestEdit::where('voterid', $requestData['voterid'])
                                    ->where('status', 0) // Only fetch records with status = 0
                                    ->first();

            if (!$requestEdit) {
                return response()->json(['error' => 'Request not found or already processed'], 404);
            }

            if ($requestData['approved']) {
                // Update the voters table with data from request_edit
                Voter::where('id', $requestEdit->voterid)->update([
                    'firstname' => strtoupper($requestEdit->firstname),
                    'middle' => strtoupper($requestEdit->middle),
                    'lastname' => strtoupper($requestEdit->lastname),
                    'dob' => $requestEdit->dob,
                    'address' => strtoupper($requestEdit->address),
                    'precinct' => $requestEdit->precinct,
                    'brgy' => $requestEdit->brgy,
                    'category' => $requestEdit->category,
                    'top' => $requestEdit->top,
                    'coordinator' => $requestEdit->coordinator,
                    'leader' => $requestEdit->leader,
                ]);

                // Set the status of request_edit to 2 (approved)
                $requestEdit->status = 2;
                $requestEdit->save();

                // Prepare audit trail data
                $action = "Confirm Request";
                $details = "Confirmed the request to update the record of {$requestEdit->firstname} {$requestEdit->lastname} on ";
            } else {
                // Set the status of request_edit to 1 (denied)
                $requestEdit->status = 1;
                $requestEdit->save();

                // Prepare audit trail data
                $action = "Deny Request";
                $details = "Denied the request to update the record of {$requestEdit->firstname} {$requestEdit->lastname} on ";
            }

            // Create audit trail
            AuditTrail::create([
                'userid' => $user['id'],
                'action' => $action,
                'did' => $details,
                'ref_table' => 'voters',
                'ref_table_id' => $requestEdit->voterid,
            ]);

            // Commit the transaction
            DB::commit();

            return response()->json(['message' => 'Request processed successfully'], 200);

        } catch (\Exception $e) {
            // Rollback the transaction in case of error
            DB::rollBack();
            return response()->json(['error' => 'An error occurred: ' . $e->getMessage()], 500);
        }
    }

    public function updateVoterData(Request $request) //direct edit of voter data - encoder side
    {
        // Extract the payload
        $user = $request->input('user');
        $data = $request->input('data');
        $updateAsWell = $request->input('updateAsWell');

        // Begin a database transaction
        DB::beginTransaction();

        try {
            // Find the voter record
            $voter = Voter::find($data['id']);

            if (!$voter) {
                return response()->json(['error' => 'Voter not found'], 404);
            }

            // Update the voters table directly
            $voter->update([
                'firstname' => strtoupper($data['firstname']),
                'middle' => strtoupper($data['middle']),
                'lastname' => strtoupper($data['lastname']),
                'dob' => $data['dob'],
                'address' => strtoupper($data['address']),
                'precinct' => $data['precinct'],
                'brgy' => $data['brgy'],
                'category' => $data['category'],
                'top' => $data['top'],
                'coordinator' => $data['coordinator'],
                'leader' => $data['leader'],
            ]);

            if ($updateAsWell) {
                if ($data['category'] == 1) { 
                    Voter::where('top', $data['id'])
                    ->update([
                        'brgy' => $data['brgy'],
                    ]);
                } else if ($data['category'] == 2) {
                    Voter::where('coordinator', $data['id'])
                    ->update([
                        'brgy' => $data['brgy'],
                    ]);
                } else if ($data['category'] == 4) {
                    Voter::where('leader', $data['id'])
                    ->update([
                        'brgy' => $data['brgy'],
                    ]);
                }
                
            }

            // Prepare audit trail data
            $action = "Update Voter";
            $details = "Updated the record of {$data['firstname']} {$data['lastname']} on ";

            // Create audit trail
            AuditTrail::create([
                'userid' => $user['id'],
                'action' => $action,
                'did' => $details,
                'ref_table' => 'voters',
                'ref_table_id' => $data['id'],
            ]);

            // Commit the transaction
            DB::commit();

            return response()->json(['message' => 'Voter data updated successfully'], 200);
        } catch (\Exception $e) {
            // Rollback the transaction in case of error
            DB::rollBack();
            return response()->json(['error' => 'An error occurred: ' . $e->getMessage()], 500);
        }
    }


    public function storeRequestDelete(Request $request) // create a request of deletion - encoder side
    {
        // Validate the incoming request
        $request->validate([
            'user.id' => 'required|integer',
            'user.name' => 'required|string',
            'data.voterid' => 'required|integer',
            'data.reason' => 'required|string',
            'data.status' => 'required|integer',
        ]);

        // Extract data from the payload
        $user = $request->input('user');
        $data = $request->input('data');

        // Check if the voter already exists in the request_delete table
        $requestDelete = RequestDelete::where('voterid', $data['voterid'])->first();

        if ($requestDelete && $requestDelete->status == 0) {
            // Scenario 1: Voter exists in request_delete table and status is 0
            // Update the existing record with the data from the payload
            $requestDelete->update([
                'reason' => $data['reason'],
                'status' => $data['status'],
            ]);
        } else {
            // Scenario 2: Voter exists in request_delete table but status is not 0
            // OR
            // Scenario 3: Voter does not exist in request_delete table
            // Create a new record with the data from the payload
            $requestDelete = RequestDelete::create([
                'voterid' => $data['voterid'],
                'reason' => $data['reason'],
                'status' => $data['status'],
            ]);
        }

        // Fetch the voter's first name
        $voter = Voter::find($data['voterid']);
        $voterName = $voter ? ($voter->firstname . ' ' . $voter->lastname) : 'Unknown Voter';

        // Prepare the action description for the audit trail
        $actionDescription = "Requested to delete the record of {$voterName} for the reason of \"{$data['reason']}\" on ";

        // Store data in the audit_trail table
        AuditTrail::create([
            'userid' => $user['id'],
            'action' => 'Request Delete',
            'did' => $actionDescription,
            'ref_table' => 'voters',
            'ref_table_id' => $data['voterid'],
        ]);

        return response()->json([
            'message' => 'Request delete sent successfully',
            'data' => $requestDelete,
        ], 201);
    }

    public function processDeleteRequest(Request $request) // admin side
    {
        // Validate the incoming request
        $request->validate([
            'user.id' => 'required|integer',
            'voterid' => 'required|integer',
            'firstname' => 'required|string',
            'lastname' => 'required|string',
            'confirm' => 'required|boolean',
            'reason' => 'nullable|string',
        ]);

        // Extract the payload
        $user = $request->input('user');
        $id = $request->input('id');
        $voterid = $request->input('voterid');
        $firstname = $request->input('firstname');
        $lastname = $request->input('lastname');
        $confirm = $request->input('confirm');
        $reason = $request->input('reason');

        Log::info('Confirm value:', ['confirm' => $confirm]);

        // Begin a database transaction
        DB::beginTransaction();

        try {
            // Find the request_delete record
            $requestDelete = RequestDelete::where('id', $id)->first();

            if (!$requestDelete) {
                return response()->json(['error' => 'Delete request not found'], 404);
            }

            if ($confirm) {
                // Update request_delete status to 2 (confirmed)
                $requestDelete->status = 2;
                $requestDelete->save();

                // Delete the voter record
                Voter::where('id', $voterid)->delete();

                // Prepare audit trail data
                $action = 'Confirmed Deletion';
                $details = "Confirmed the deletion of record {$firstname} {$lastname} for the reason of {$reason} on";
            } else {
                // Update request_delete status to 1 (denied)
                $requestDelete->status = 1;
                $requestDelete->save();

                // Prepare audit trail data
                $action = 'Denied Deletion';
                $details = "Denied the deletion of record {$firstname} {$lastname} on";
            }

            // Create audit trail
            AuditTrail::create([
                'userid' => $user['id'],
                'action' => $action,
                'did' => $details . now()->toDateTimeString(),
                'ref_table' => 'voters',
                'ref_table_id' => $voterid,
            ]);

            // Commit the transaction
            DB::commit();

            return response()->json(['message' => 'Delete request processed successfully'], 200);

        } catch (\Exception $e) {
            // Rollback the transaction in case of error
            DB::rollBack();
            return response()->json(['error' => 'An error occurred: ' . $e->getMessage()], 500);
        }
    }


    public function getTopCoordinators()
    {
        $tops = DB::table('voters')
            ->where('category', '1')
            ->orderBy('lastname', 'asc')
            ->get();

        $response['status'] = 'success';
        $response['message'] = 'list of top coordinators';
        $response['data'] = $tops;

        return response()->json($response);
    }

    public function getCoordinators()
    {
        $coordinators = DB::table('voters')
            ->where('category', '2')
            ->orderBy('lastname', 'asc')
            ->get();

        $response['status'] = 'success';
        $response['message'] = 'list of coordinators';
        $response['data'] = $coordinators;

        return response()->json($response);
    }

    public function getLeaders()
    {
        $leaders = DB::table('voters')
            ->where('category', '3')
            ->orderBy('lastname', 'asc')
            ->get();

        $response['status'] = 'success';
        $response['message'] = 'list of leaders';
        $response['data'] = $leaders;

        return response()->json($response);
    }

    public function getTopDirects() {
        $directs = DB::table('voters')
                        ->where('category', '5')
                        ->orderBy('lastname', 'asc')
                        ->get();
        
        $response['status'] = 'success';
        $response['message'] = 'list of top directs';
        $response['data'] = $directs;

        return response()->json($response);           
    }

    public function getCoorDirects() {
        $coorDirects = DB::table('voters')
                        ->where('category', '6')
                        ->orderBy('lastname', 'asc')
                        ->get();
        
        $response['status'] = 'success';
        $response['message'] = 'list of top Coor Directs';
        $response['data'] = $coorDirects;

        return response()->json($response);           
    }

    public function getUnassignedVoters() //together with duplicate // assigned 1 and 0
    {
        $unassignedVoters = DB::table('imported_voters as i')
                ->leftJoin('voters as e', function ($join) {
                    $join->on('i.firstname', '=', 'e.firstname')
                        ->on('i.lastname', '=', 'e.lastname')
                        ->on('i.brgy', '=', 'e.brgy');
                })
                ->leftJoin('barangay as b', 'i.brgy', '=', 'b.id') // Join barangay table
                ->select([
                    'i.id as id',
                    'i.firstname as firstname',
                    'i.middle as middle',
                    'i.lastname as lastname',
                    'i.brgy as brgy',
                    'b.name as brgyName', // Include barangay name
                    'i.address as address',
                    'i.precinct as precinct',
                    'e.id as votersId',
                    'e.firstname as vfirstname',
                    'e.middle as vmiddle',
                    'e.lastname as vlastname',
                    'e.brgy as vbrgy',
                    'i.assigned as assigned'
                ])
                ->orderBy('lastname')
                ->orderBy('firstname')
                ->get();

            $response = [
                'status' => 200,
                'message' => 'list of unassigned voters',
                'data' => $unassignedVoters,
            ];

            return response()->json($response);

    }

    public function getImportedVoters() { //all unassigned voters without duplicate
        $imported_voters = DB::table('imported_voters as iv')
                    ->join('barangay as b', 'iv.brgy', '=', 'b.id')
                    ->select('iv.id', 'iv.lastname', 'iv.firstname', 'iv.middle', 'iv.precinct', 'iv.brgy', 'b.name as brgyName', 'iv.address')
                    ->orderBy('iv.lastname')
                    ->orderBy('iv.firstname')
                    ->get();

        $response['status'] = 200;
        $response['message'] = 'list of imported voters';
        $response['data'] = $imported_voters;

        return response()->json($response);
    }

    public function deleteImportedVoters(Request $request) {
        // Retrieve data from the request
        $userId = $request->input('userId');
        $data = $request->input('data');

        // Ensure required data exists
        if (!$userId || !$data || !isset($data['id'])) {
            return response()->json([
                'status' => 400,
                'message' => 'Invalid request data'
            ], 400);
        }

        try {
            DB::beginTransaction();

            // Mark the imported voter record as deleted
            DB::table('imported_voters')
                ->where('id', $data['id'])
                ->update([
                    'deleted_at' => Carbon::now(),
                    'assigned' => 2,
                    'userid' => $userId
                ]);

            // Insert into audit_trail
            DB::table('audit_trail')->insert([
                'userid' => $userId,
                'action' => 'Deleted',
                'did' => 'Deleted the record of ' . $data['firstname'] . ' ' . ($data['middle'] ?? '') . ' ' . $data['lastname'] . ' in imported voters on ',
                'ref_table' => 'imported_voters',
                'ref_table_id' => $data['id']
            ]);

            DB::commit();

            return response()->json([
                'status' => 200,
                'message' => 'Voter record successfully deleted'
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'status' => 500,
                'message' => 'Error deleting voter record',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function importedVoterMarkAsEncoded(Request $request) {
        // Retrieve data from the request
        $userId = $request->input('userId');
        $data = $request->input('data');
    
        // Ensure required data exists
        if (!$userId || !$data || !isset($data['id'])) {
            return response()->json([
                'status' => 400,
                'message' => 'Invalid request data'
            ], 400);
        }
    
        try {
            DB::beginTransaction();
    
            // Mark the imported voter record as assigned
            DB::table('imported_voters')
                ->where('id', $data['iId'])
                ->update([
                    'assigned' => 1,
                    'userid' => $userId
                ]);
    
            // Update the voters table
            DB::table('voters')
                ->where('id', $data['id'])
                ->update([
                    'firstname'  => $data['firstname'],
                    'middle'     => $data['middle'],
                    'lastname'   => $data['lastname'],
                    'dob'        => $data['dob'],
                    'address'    => $data['address'],
                    'precinct'   => $data['precinct']
                ]);
    
            // Insert into audit_trail
            DB::table('audit_trail')->insert([
                'userid'       => $userId,
                'action'       => 'Set Encoded',
                'did'          => 'Set the record of ' . $data['firstname'] . ' ' . ($data['middlename'] ?? '') . ' ' . $data['lastname'] . ' as already encoded in imported voters on ' . now(),
                'ref_table'    => 'imported_voters',
                'ref_table_id' => $data['id']
            ]);
    
            DB::commit();
    
            return response()->json([
                'status'  => 200,
                'message' => 'Voter record was marked as already encoded and updated successfully.'
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'status'  => 500,
                'message' => 'Failed to mark voter record as already encoded.',
                'error'   => $e->getMessage()
            ], 500);
        }
    }
    

    public function updateImportedVoterData(Request $request) {
        // Retrieve userId and data from the request
        $userId = $request->input('userid');
        $data = $request->input('data');

        // Ensure required data exists
        if (!$userId || !$data || !isset($data['id'])) {
            return response()->json([
                'status' => 400,
                'message' => 'Invalid request data'
            ], 400);
        }

        try {
            DB::beginTransaction();

            // Update the imported_voters record where id matches
            DB::table('imported_voters')
                ->where('id', $data['id'])
                ->update([
                    'lastname' => strtoupper($data['lastname']),
                    'firstname' => strtoupper($data['firstname']),
                    'middle' => strtoupper($data['middle']) ?? null,
                    'address' => strtoupper($data['address']),
                    'precinct' => $data['precinct'],
                    'brgy' => $data['brgy']
                ]);

            // Insert into audit_trail
            DB::table('audit_trail')->insert([
                'userid' => $userId,
                'action' => 'Updated',
                'did' => 'Edited the record of ' . $data['firstname'] . ' ' . ($data['middle'] ?? '') . ' ' . $data['lastname'] . ' in imported voters on ',
                'ref_table' => 'imported_voters',
                'ref_table_id' => $data['id']
            ]);

            DB::commit();

            return response()->json([
                'status' => 200,
                'message' => 'Voter record successfully updated'
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'status' => 500,
                'message' => 'Error updating voter record',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function searchComelecRecord(Request $request) 
    {
        $query = trim($request->query('query', ''));
        $brgy = $request->query('brgy'); // Barangay ID for filtering
        $guardian = $request->query('guardian');

        // Start query
        if (!$guardian) {
        $voters = DB::table('imported_voters as i')
            ->leftJoin('barangay as b', 'i.brgy', '=', 'b.id') // Join barangay table
            ->select([
                'i.id as id',
                'i.firstname as firstname',
                'i.middle as middle',
                'i.lastname as lastname',
                'i.brgy as brgy', // Barangay ID
                'b.name as brgyName', // Barangay Name
                'i.address as address',
                'i.precinct as precinct'
            ])
            ->where('i.assigned', 0);
        } else {
            $voters = DB::table('imported_voters as i')
            ->select([
                'i.id as id',
                'i.firstname as firstname',
                'i.middle as middle',
                'i.lastname as lastname',
                'i.brgy as brgy', // Barangay ID
                'i.address as address',
                'i.precinct as precinct'
            ])
            ->where('i.assigned', 0);
        }

        // Apply search filter if a query is provided
        if (!empty($query)) {
            $keywords = explode(' ', $query);
            $voters->where(function ($q) use ($keywords) {
                foreach ($keywords as $keyword) {
                    $q->where(function ($subQuery) use ($keyword) {
                        $subQuery->where('i.firstname', 'LIKE', "$keyword%")
                                ->orWhere('i.lastname', 'LIKE', "$keyword%");
                    });
                }
            });
        }

        // Filter by barangay if provided
        if (!empty($brgy)) {
            $voters->where('i.brgy', $brgy);
        }

        // Order results and limit
        $voters = $voters
            ->orderBy('i.lastname')
            ->orderBy('i.firstname')
            ->limit(50) // Limit for performance
            ->get();

        return response()->json([
            'status' => 200,
            'message' => 'Filtered list of voters',
            'data' => $voters,
        ]);
    }

    public function deleteVoters(Request $request)
    {
        $data = $request->input('data');
        $user = $request->input('user');

        if (!$data || !$user) {
            return response()->json(['message' => 'Invalid request data'], 400);
        }

        DB::beginTransaction();
        try {
            foreach ($data as $voter) {
                $voterRecord = DB::table('voters')->where('id', $voter['idkey'])->first();

                if ($voterRecord) {
                    // Delete voter record
                    DB::table('voters')->where('id', $voter['idkey'])->delete();

                    // Insert audit trail
                    DB::table('audit_trail')->insert([
                        'userid' => $user['id'],
                        'action' => 'Delete',
                        'did' => "Deleted a record of {$voter['firstname']} {$voterRecord->middle} {$voter['lastname']} on " . now(),
                        'ref_table' => 'voters',
                        'ref_table_id' => $voter['idkey'],
                        'created_at' => now(),
                        'updated_at' => now()
                    ]);
                }
            }

            DB::commit();
            return response()->json(['message' => 'Voters deleted successfully'], 200);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Failed to delete voters', 'error' => $e->getMessage()], 500);
        }
    }

    public function getVoterById($id)
    {
        $voter = Voter::find($id);

        if (!$voter) {
            return response()->json([
                'message' => 'Voter not found',
                'data' => null
            ], 200);
        }

        return response()->json([
            'status' => 200,
            'message' => 'Voter found',
            'data' => $voter
        ]);
    }

    public function getVotersWithMissingHeads()
    {
        $subquery = DB::table('voters')->select('id');

        $voters = DB::table('voters as v')
            ->leftJoin('barangay as b', 'v.brgy', '=', 'b.id')
            ->leftJoin('category as c', 'v.category', '=', 'c.id')
            ->select(
                'v.*',
                'b.id as brgyid',
                'b.name as barangay_name',
                'c.id as categoryid',
                'c.name as category_name',
                DB::raw("CASE WHEN v.leader NOT IN (" . $subquery->toSql() . ") THEN true ELSE false END as leader_status"),
                DB::raw("CASE WHEN v.coordinator NOT IN (" . $subquery->toSql() . ") THEN true ELSE false END as coordinator_status"),
                DB::raw("CASE WHEN v.top NOT IN (" . $subquery->toSql() . ") THEN true ELSE false END as top_status")
            )
            ->mergeBindings($subquery) // Required for binding the subquery properly
            ->where(function ($query) use ($subquery) {
                $query->where(function ($q) use ($subquery) {
                    $q->where('v.category', 4)
                    ->where(function ($inner) use ($subquery) {
                        $inner->whereNotIn('v.leader', $subquery)
                                ->orWhereNotIn('v.coordinator', $subquery)
                                ->orWhereNotIn('v.top', $subquery);
                    });
                })
                ->orWhere(function ($q) use ($subquery) {
                    $q->where('v.category', 3)
                    ->where(function ($inner) use ($subquery) {
                        $inner->whereNotIn('v.coordinator', $subquery)
                                ->orWhereNotIn('v.top', $subquery);
                    });
                })
                ->orWhere(function ($q) use ($subquery) {
                    $q->where('v.category', 2)
                    ->whereNotIn('v.top', $subquery);
                });
            })
            ->orderBy('v.lastname')
            ->get();

            return response()->json([
                'status' => 200,
                'message' => 'Voter found',
                'data' => $voters
            ]);
    }
}
