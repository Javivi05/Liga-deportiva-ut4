<?php

namespace App\Http\Controllers;

use App\Models\Club;
use Illuminate\Http\Request;

class ClubController extends Controller
{
    
    //GET /api/clubs - Listar todos los clubes
    public function index()
    {
        $clubs = Club::with('jugadores')->get(); // Incluye los jugadores de cada club
        return response()->json($clubs);
    }

    //POST /api/clubs - Crear un nuevo club
    public function store(Request $request)
    {
        $validado= $request->validate([
            'nombre' => 'required|string|max:255',
            'ciudad' => 'required|string|max:255',
            'categoria' => 'required|string|max:255'
        ]);

        $club = Club::create($validado);
        return response()->json($club, 201);
    }

    // GET /api/clubs/{id} - Mostrar un club específico
    public function show(string $id)
    {
        $club = Club::with('jugadores')->findOrFail($id);
        return response()->json($club);
    }

    // PUT/PATCH /api/clubs/{id} - Actualizar un club
    public function update(Request $request, string $id)
    {
        $club = Club::findOrFail($id);
        $validado= $request->validate([
            'nombre' => 'required|string|max:255',
            'ciudad' => 'required|string|max:255',
            'categoria' => 'required|string|max:255'
        ]);

        $club->update($validado);
        return response()->json($club);
    }

    // DELETE /api/clubs/{id} - Eliminar un club
    public function destroy(string $id)
    {
        $club = Club::findOrFail($id);
        $club->delete();
        return response()->json(['message' => 'Club eliminado correctamente'], 200);
    }
}
