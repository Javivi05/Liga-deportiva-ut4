<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ClubController;
use App\Http\Controllers\JugadorController;
use App\Http\Controllers\LigaController;
use App\Http\Controllers\PartidoController;

// Rutas GET
Route::get('clubs', [ClubController::class, 'index']);
Route::get('clubs/{club}', [ClubController::class, 'show']);

Route::get('jugadores', [JugadorController::class, 'index']);
Route::get('jugadores/{jugador}', [JugadorController::class, 'show']);

Route::get('ligas', [LigaController::class, 'index']);
Route::get('ligas/{liga}', [LigaController::class, 'show']);

Route::get('partidos', action: [PartidoController::class, 'index']);
Route::get('partidos/{partido}', action: [PartidoController::class, 'show']);

//Rutas que requiren rol de admin
Route::middleware(['admin'])->group(function(){
    //Clubs
    Route::post('clubs',[ClubController::class, 'store']);
    Route::put('clubs/{club}',[ClubController::class,'update']);
    Route::patch('clubs/{club}',[ClubController::class,'update']);
    Route::delete('clubs/{club}',[ClubController::class,'destroy']);

    //Jugadores
    Route::post('jugadores', [JugadorController::class,'store']);
    Route::put('jugadores/{jugador}',[JugadorController::class,'update']);
    Route::patch('jugadores/{jugador}',[JugadorController::class,'update']);
    Route::delete('jugadores/{jugador}',[JugadorController::class,'destroy']);
    //Ligas
    Route::post('ligas',[LigaController::class,'store']);
    Route::put('ligas/{liga}',[LigaController::class,'update']);
    Route::patch('ligas/{liga}',[LigaController::class,'update']);
    Route::delete('ligas/{liga}',[LigaController::class,'destroy']);
    //Partidos
    Route::post('partidos',[PartidoController::class,'store']);
    Route::put('partidos/{partido}',[PartidoController::class,'update']);
    Route::patch('partidos/{partido}',[PartidoController::class,'update']);
    Route::delete('partidos/{partido}',[PartidoController::class,'destroy']);
});