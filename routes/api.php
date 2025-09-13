<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BarangayController;
use App\Http\Controllers\VoterController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\HistoryController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ReportsController;

/* Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
 */
Route::post('/login', [AuthController::class, 'login']);

Route::post('/dashboard', [HomeController::class, 'getEncoded']);

Route::group(['prefix' => 'barangay'], function () {
    Route::apiResource('barangays', BarangayController::class);
});

Route::group(['prefix' => 'voter', 'middleware' => 'auth:sanctum'], function () {
    Route::apiResource('voters', VoterController::class);

    Route::group(['prefix' => 'category'], function () {
        Route::get('/top', [VoterController::class, 'getTopCoordinators']);
        Route::get('/coordinator', [VoterController::class, 'getCoordinators']);
        Route::get('/leader', [VoterController::class, 'getLeaders']);
        Route::get('/top-directs', [VoterController::class, 'getTopDirects']);
        Route::get('/coor-directs', [VoterController::class, 'getCoorDirects']);
    });
});

Route::group(['prefix'=> 'admin', 'middleware' => 'auth:sanctum'], function () {
    Route::post('/store/imported/voters', [VoterController::class,'storeImportedVoters']);

    Route::get('/voters/unassigned', [VoterController::class,'getAllUnassignedVoters']);
    //Route::post('/voters/assign', [VoterController::class,'assignImportedVoters']);

    Route::post('/voters/export/require-password', [AuthController::class,'requirePassword']);
    Route::get('/voters/pending-edit/list', [VoterController::class, 'getPendingEditList']);
    Route::get('/voters/pending-delete/list', [VoterController::class, 'getPendingDeleteList']);
    Route::get('/voters/orginal-data/{voterId}', [VoterController::class, 'getOriginalDataById']);
    Route::post('/voters/update-request', [VoterController::class, 'updateRequest']);
    Route::post('/voters/process-delete-request', [VoterController::class, 'processDeleteRequest']);

    Route::get('/voters/missing-heads/list', [VoterController::class, 'getVotersWithMissingHeads']);
    
    Route::apiResource('users', UserController::class);

    Route::patch('user/{id}', [UserController::class, 'resetUserPassword']);
    Route::patch('user/my-encoder-account/{id}', [UserController::class, 'updateMyEncoderAccount']);

    Route::get('/setting/barangay', [BarangayController::class, 'getBrgysListAssigned']);
    Route::post('/setting/barangay/store', [BarangayController::class, 'storeAssignedToBrgy']);
    Route::post('/setting/barangay/new', [BarangayController::class, 'newBarangay']);

    Route::get('/reports/encoding-summary', [ReportsController::class, 'getEncodingProgressReport']);
    Route::get('/reports/top-summary/{brgyId}', [ReportsController::class, 'getTopSummary']);
    Route::get('/reports/barangay-summary', [ReportsController::class, 'getBarangaySummary']);

    
});

Route::group(['prefix' => 'encoder', 'middleware' => 'auth:sanctum'], function () {
    Route::get('/voters/duplicate', [VoterController::class, 'getMultipleEntries']);
    Route::post('/voters/duplicate/resolve', [VoterController::class, 'resolveMultipleEntry']);
    Route::post('/voters/request-edit', [VoterController::class, 'requestEdit']);
    Route::post('/voters/update', [VoterController::class, 'updateVoterData']); //direct update
    Route::post('/voters/request-delete', [VoterController::class, 'storeRequestDelete']);
    Route::get('/dashboard/count-encoded/{userid}', [HomeController::class, 'countEncodedVotersByBarangay']);
    Route::get('/barangay/user/{id}', [BarangayController::class, 'getListBrgyPerUser']);
    Route::get('/unassigned/voters', [VoterController::class, 'getUnassignedVoters']);
    Route::get('/imported/voters', [VoterController::class, 'getImportedVoters']);
    Route::post('/voters/assign', [VoterController::class,'assignImportedVoters']);

    Route::post('/imported/voters/delete', [VoterController::class,'deleteImportedVoters']);
    Route::post('/imported/voters/mark-encoded', [VoterController::class,'importedVoterMarkAsEncoded']);
    Route::post('/imported/voters/update', [VoterController::class,'updateImportedVoterData']);

    Route::get('/imported/voters/search', [VoterController::class,'searchComelecRecord']);
    Route::post('/voters/delete', [VoterController::class,'deleteVoters']); //delete from hierarchy

    Route::get('/voters/id/{id}', [VoterController::class, 'getVoterById']);
});

Route::group(['prefix' => 'system-users', 'middleware' => 'auth:sanctum'], function() {
    Route::post('/logout', [AuthController::class, 'logout']);
});

Route::middleware('auth:sanctum')->get('/history', [HistoryController::class, 'index']);
Route::middleware('auth:sanctum')->get('/history/{userId}', [HistoryController::class, 'getHistoryByUser']);