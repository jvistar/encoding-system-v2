<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use App\Models\Barangay;
use App\Models\EncoderBarangay;
use App\Models\AuditTrail;

class BarangayController extends Controller
{
    public function __construct() {
        $this->brgy = new Barangay();
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $brgys = $this->brgy->all();

        $response['status'] = 'success';
        $response['message'] = 'list of barangays';
        $response['data'] = $brgys;

        return response()->json($response);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        return $this->brgy->create($request->all());
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return $this->brgy->find($id);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $brgy = $this->brgy->find($id);
        $brgy->update($request->all());
        return $brgy;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $brgy = $this->brgy->find($id);
        return $brgy->delete();
    }

    public function getListBrgyPerUser(string $id)
    {
        $brgys = Barangay::select('barangay.id', 'barangay.name')
            ->join('encoder_brgy', 'encoder_brgy.brgyid', '=', 'barangay.id')
            ->where('encoder_brgy.userid', $id)
            ->groupBy('barangay.id')
            ->orderBy('barangay.name')
            ->get();

        $response['status'] = 200;
        $response['message'] = 'list of barangays assigned to user';
        $response['data'] = $brgys;

        return response()->json($response);
    }

    public function getBrgysListAssigned()
    {
        // Fetch all barangays with their assigned users, ordered by barangay name
        $barangays = Barangay::with('assignedUsers.user')
            ->orderBy('name', 'asc') // Order by barangay name in ascending order
            ->get();

        // Map the results to the desired format
        $result = $barangays->map(function ($barangay) {
            // Get all encoders assigned to this barangay as an array of objects
            $encoders = $barangay->assignedUsers->map(function ($assignedUser) {
                return [
                    'id' => $assignedUser->user->id, // Encoder's ID
                    'name' => $assignedUser->user->name, // Encoder's name
                    'username' => $assignedUser->user->username, // Encoder's username
                ];
            });

            return [
                'id' => $barangay->id,
                'barangayName' => $barangay->name,
                'target' => $barangay->target, // Assuming 'target' is a field in the Barangay model
                'population' => $barangay->population,
                'encoders' => $encoders->isEmpty() ? [] : $encoders, // If no encoders, set to empty array
            ];
        });

        $response['status'] = 'success';
        $response['message'] = 'list of barangays and encoders assigned to it.';
        $response['data'] = $result;

        return response()->json($response);
    }

    public function storeAssignedToBrgy(Request $request)
    {
        // Start a database transaction
        DB::beginTransaction();

        try {
            // Extract payload data
            $payload = $request->all();
            $barangayId = $payload['data']['id'];
            $target = $payload['data']['target'];
            $population = $payload['data']['population'];
            $assignedUsers = $payload['data']['assigned'];
            $userId = $payload['user']['id'];

            // Step 1: Update Barangay table
            $barangay = Barangay::find($barangayId);
            if ($barangay) {
                $barangay->update([
                    'target' => $target,
                    'population' => $population,
                ]);
            }

            // Step 2: Sync assigned users in EncoderBarangay table
            // Get existing assigned users for the barangay
            $existingAssignedUsers = EncoderBarangay::where('brgyid', $barangayId)->pluck('userid')->toArray();

            // Extract user IDs from the payload
            $newAssignedUserIds = array_column($assignedUsers, 'id');

            // Users to add (present in payload but not in the table)
            $usersToAdd = array_diff($newAssignedUserIds, $existingAssignedUsers);

            // Users to remove (present in the table but not in the payload)
            $usersToRemove = array_diff($existingAssignedUsers, $newAssignedUserIds);

            // Add new users
            foreach ($usersToAdd as $userIdToAdd) {
                EncoderBarangay::create([
                    'userid' => $userIdToAdd,
                    'brgyid' => $barangayId
                ]);
            }

            // Remove users not in the payload
            EncoderBarangay::where('brgyid', $barangayId)->whereIn('userid', $usersToRemove)->delete();

            // Step 3: Create audit trail
            $action = "Apply Changes";
            $did = "Made some changes in barangay and encoders assignment on barangay on : {$barangayId}";
            $refTable = "Barangay";
            $refTableId = $barangayId;

            AuditTrail::create([
                'userid' => $userId,
                'action' => $action,
                'did' => $did,
                'ref_table' => $refTable,
                'ref_table_id' => $refTableId,
            ]);

            // Commit the transaction if everything is successful
            DB::commit();

            return response()->json(['message' => 'Changes applied successfully'], 200);
        } catch (\Exception $e) {
            // Rollback the transaction in case of an error
            DB::rollBack();

            // Log the error (optional)
            \Log::error('Error in storeAssignedToBrgy: ' . $e->getMessage());

            // Return an error response
            return response()->json(['message' => 'An error occurred. Changes were not applied.', 'error' => $e->getMessage()], 500);
        }
    }

    public function newBarangay(Request $request)
    {
        DB::beginTransaction();

        try {
            $data = $request->input('data');
            $user = $request->input('user');

            // Store barangay
            $barangay = Barangay::create([
                'name' => $data['barangayName'],
                'population' => $data['population'],
                'target' => $data['target'],
                'particular' => $data['particular'] ? 1 : 0,
            ]);

            // Store audit trail
            AuditTrail::create([
                'userid' => $user['id'],
                'action' => 'New Barangay',
                'did' => 'Created a new barangay with name ' . $data['barangayName'] . ' on ',
                'ref_table' => 'NA',
                'ref_table_id' => 0,
            ]);

            DB::commit();

            return response()->json([
                'message' => 'Barangay created successfully.',
                'barangay' => $barangay
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'message' => 'Failed to create barangay.',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
