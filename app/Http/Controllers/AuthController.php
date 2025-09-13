<?php

namespace App\Http\Controllers;

use App\Models\AuditTrail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request) {
        $credentials = $request->only('username', 'password');

        if (Auth::attempt($credentials)) {
            $user = Auth::user();
            $token = $user->createToken('api-token')->plainTextToken;

            AuditTrail::create([
                'userid' => $user->id,
                'action' => 'Login',
                'did' => 'Logged in to the system on ',
                'ref_table' => 'users',
                'ref_table_id' => $user->id,
            ]);

            return response()->json([
                'token' => $token,
                'user' => $user
            ], 200);
        }

        return response()->json(['error' => 'Unauthorized'], 401);
    }

    public function logout(Request $request)
    {
        // Get the user before logging them out
        $user = $request->user();

        if ($user) {
            // Log the user out
            Auth::guard('web')->logout();
            $request->user()->currentAccessToken()->delete();

            // Create an audit trail record for the logout action
            AuditTrail::create([
                'userid' => $user->id,
                'action' => 'Logout',
                'did' => 'Logged out of the system on ',
                'ref_table' => 'users',
                'ref_table_id' => $user->id,
            ]);

            return response()->json(['status' => 200, 'message' => 'Successfully logged out'], 200);
        }

        // If no user was logged in
        return response()->json(['error' => 'No user was logged in'], 400);
    }

    public function requirePassword(Request $request)
    {
        $password = $request['password'];
        $user = $request['user'];
        $dataOf = $request['brgyname'];
        $credentials = $request->only('username', 'password');

        // Retrieve the user from the database
        $user = \App\Models\User::where('username', $request->username)->first();

        // Initialize audit trail data
        $auditTrail = [
            'userid' => $user ? $user->id : null,
            'action' => 'Export',
            'did' => null, // Will set later based on condition
            'ref_table' => 'N/A',
            'ref_table_id' => 0,
        ];

        // Check if user exists and password is correct
        if ($user && \Hash::check($request->password, $user->password)) {
            if ($user->level == 1) {
                // Access granted
                $auditTrail['did'] = "Are trying to export the record of $dataOf, and was granted on ";

                // Log the action
                \DB::table('audit_trail')->insert($auditTrail);

                return response()->json([
                    'status' => 1,
                    'message' => 'Access granted. File export allowed.'
                ], 200);
            } else {
                // Unauthorized (User does not have admin access)
                $auditTrail['did'] = "Are trying to export the record of $dataOf, but failed on ";

                // Log the action
                \DB::table('audit_trail')->insert($auditTrail);

                return response()->json([
                    'status' => 0,
                    'message' => 'Unauthorized. Admin access required.'
                ], 403);
            }
        }

        // Download denied (Invalid credentials)
        $auditTrail['did'] = "Are trying to export the record of $dataOf, but failed on ";

        // Log the action
        \DB::table('audit_trail')->insert($auditTrail);

        return response()->json([
            'status' => 0,
            'message' => "Download denied."
        ], 401);
    }


    /* public function requirePassword(Request $request) {
        $password = $request['password'];
        $user = $request['user'];
        $dataOf = $request['brgyname'];
        $credentials = $request->only('username', 'password');

        $user = \App\Models\User::where('username', $request->username)->first();

        if ($user && \Hash::check($request->password, $user->password)) {
            if ($user->level == 1) {
                return response()->json([
                    'status' => 1,
                    'message' => 'Access granted. File export allowed.'
                ], 200);
            } else {
                return response()->json([
                    'status' => 0,
                    'message' => 'Unauthorized. Admin access required.'
                ], 403); 
            }
        }

        return response()->json([
            'status' => 0,
            'message' => "Download denied."
        ], 401);
    } */
}
