<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\AuditTrail;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $users = User::orderBy('name', 'asc')->get();

        $response['message'] = 'list of voters';
        $response['data'] = $users;

        return response()->json($response);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // Validate the input data
        $validated = $request->validate([
            'data.name' => 'required|string',
            'data.level' => 'required|string',
            'data.username' => 'required|string|unique:users,username',
            'data.password' => 'required|string|min:5',
            'user.id' => 'required|integer',
            'data.firstname' => 'required|string',
            'data.lastname' => 'required|string',
        ]);

        try {
            // Extract data from the validated request
            $userData = $validated['data'];
            $curUser = $validated['user'];

            // Create the new user
            $newUser = User::create([
                'name' => $userData['name'],
                'level' => $userData['level'],
                'username' => $userData['username'],
                'password' => Hash::make($userData['password']), // Encrypt password
            ]);

            // Create an entry in the audit_trail table
            AuditTrail::create([
                'userid' => $curUser['id'], // Logged-in user ID
                'action' => 'Created a user',
                'did' => 'Created ' . $userData['firstname'] . ' ' . $userData['lastname'] . ' as encoder on',
                'ref_table' => 'users',
                'ref_table_id' => $newUser->id, // ID of the newly created user
            ]);

            return response()->json([
                'message' => 'User created successfully.',
                'user' => $newUser
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to create user.',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        // Validate the input data
        $validated = $request->validate([
            'data.id' => 'required|integer|exists:users,id',
            'data.name' => 'required|string',
            'data.level' => 'required|string',
            'data.username' => 'required|string|unique:users,username,' . $request->input('data.id'),
            'data.firstname' => 'required|string',
            'data.lastname' => 'required|string',
            'user.id' => 'required|integer',
        ]);

        try {
            // Extract data from the validated request
            $userData = $validated['data'];
            $curUser = $validated['user'];

            // Find the existing user
            $user = User::findOrFail($userData['id']);

            // Update the user's data
            $user->update([
                'name' => $userData['name'],
                'level' => $userData['level'],
                'username' => $userData['username'],
            ]);

            // Create an entry in the audit_trail table
            AuditTrail::create([
                'userid' => $curUser['id'], // Logged-in user ID
                'action' => 'Updated a user',
                'did' => 'Updated ' . $userData['firstname'] . ' ' . $userData['lastname'] . ' details on',
                'ref_table' => 'users',
                'ref_table_id' => $user->id, // ID of the updated user
            ]);

            return response()->json([
                'message' => 'User updated successfully.',
                'user' => $user
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update user.',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function resetUserPassword(Request $request, string $id)
    {
        // Validate the request
        $request->validate([
            'adminPassword' => 'required|string',
            'password' => 'required|string',
        ]);

        // Get the currently logged user
        $loggedUser = auth()->user();

        // Check if the logged user exists in the database
        $adminUser = User::find($loggedUser->id);
        if (!$adminUser) {
            return response()->json(['message' => 'Admin user not found', 'status' => 0], 200);
        }

        // Compare the adminPassword with the logged user's password
        if (!Hash::check($request->adminPassword, $adminUser->password)) {
            return response()->json(['message' => 'Invalid admin password', 'status' => 0], 200);
        }

        // Find the user to reset password
        $user = User::find($id);
        if (!$user) {
            return response()->json(['message' => 'User not found', 'status' => 0], 200);
        }

        // Update the user's password
        $user->password = Hash::make($request->password);
        $user->save();

        // Log the action in the audit trail
        AuditTrail::create([
            'userid' => $loggedUser->id,
            'action' => 'Reset user password',
            'did' => 'Reset the password of ' . $request->firstname . '  ' . $request->lastname . ' on',
            'ref_table' => 'users',
            'ref_table_id' => $user->id,
        ]);

        return response()->json(['message' => 'Password reset successfully', 'status' => 1], 200);
    }

    public function updateMyEncoderAccount(Request $request, string $id)
    {
        // Validate the input data
        $validated = $request->validate([
            'data.name' => 'required|string',
            'data.level' => 'required|string',
            'data.username' => 'required|string|unique:users,username,' . $request->user['id'], // Exclude current user from unique check
            'data.password' => 'nullable|string|min:5', // Password is nullable for optional update
            'data.firstname' => 'required|string',
            'data.mi' => 'nullable|string',
            'data.lastname' => 'required|string',
            'data.editPassword' => 'required|boolean',
            'user.id' => 'required|integer',
        ]);

        try {
            // Extract data from the validated request
            $userData = $validated['data'];
            $curUser = $validated['user'];

            // Fetch the user to be updated
            $user = User::findOrFail($curUser['id']);

            // Update user data
            $user->name = $userData['firstname'] . ', ' . ($userData['mi'] ?? '') . ', ' . $userData['lastname'];
            $user->level = $userData['level'];
            $user->username = $userData['username'];

            // Update password only if editPassword is true
            if ($userData['editPassword']) {
                $user->password = Hash::make($userData['password']);
            }

            // Save the updated user data
            $user->save();

            // Create an entry in the audit_trail table
            AuditTrail::create([
                'userid' => $curUser['id'], // Logged-in user ID
                'action' => $userData['editPassword'] ? 'Update Details' : 'Update without password',
                'did' => $userData['editPassword'] 
                ? 'Updated (your/his/her) account details and changed password on '
                : 'Updated (your/his/her) account details without changing password on ',
                'ref_table' => 'users',
                'ref_table_id' => $user->id, // ID of the updated user
            ]);

            return response()->json([
                'status' => 200,
                'message' => 'You updated your account successfully.',
                'user' => $user
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update your account.',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
