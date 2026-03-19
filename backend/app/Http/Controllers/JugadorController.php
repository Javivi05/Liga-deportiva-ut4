<?php

namespace App\Http\Controllers;

use App\Models\Jugador;
use Illuminate\Http\Request;

class JugadorController extends Controller
{
    // GET /api/jugadores - Listar todos los jugadores
    public function index()
    {
        $jugadores= Jugador::with('club')->get(); //Incluye el club de cada jugador
        return response()->json($jugadores);
    }

    // POST /api/jugadores - Crear un nuevo jugador
    public function store(Request $request)
    {
        $validado= $request->validate([
            'nombre' => 'required|string|max:255',
            'posicion' => 'required|string|max:255',
            'dorsal' => 'required|integer|min:1|max:99',
            'club_id' => 'required|exists:clubs,id'
        ]);

        $jugador = Jugador::create($validado);
        return response()->json($jugador, 201);
    }

    // GET /api/jugadores/{id} - Mostrar un jugador específico
    public function show(string $id)
    {
        $jugador = Jugador::with('club')->findOrFail($id);
        return response()->json($jugador);
    }

   // PUT/PATCH /api/jugadores/{id} - Actualizar un jugador
    public function update(Request $request, string $id)
    {
        $jugador = Jugador::findOrFail($id);

        $validado= $request->validate([
            'nombre' => 'required|string|max:255',
            'posicion' => 'required|string|max:255',
            'dorsal' => 'required|integer|min:1|max:99',
            'club_id' => 'required|exists:clubs,id'
        ]);
        $jugador->update($validado);
        return response()->json($jugador);
    }

   // DELETE /api/jugadores/{id} - Eliminar un jugador
    public function destroy(string $id)
    {
        $jugador = Jugador::findOrFail($id);
        $jugador->delete();
        return response()->json(['message' => 'Jugador eliminado correctamente'], 200);
    }
}
