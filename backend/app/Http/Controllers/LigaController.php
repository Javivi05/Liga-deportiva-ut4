<?php

namespace App\Http\Controllers;

use App\Models\Liga;
use Illuminate\Http\Request;

class LigaController extends Controller
{
    // GET /api/ligas - Listar todas las ligas
    public function index()
    {
        $ligas= Liga::with('partidos')->get(); // Incluye los partidos de cada liga
        return response()->json($ligas);
    }

    // POST /api/ligas - Crear una nueva liga
    public function store(Request $request)
    {
        $validado= $request->validate([
            'nombre' => 'required|string|max:255',
            'deporte' => 'required|string|max:255',
            'temporada' => 'required|string|max:255'
        ]);

        $liga = Liga::create($validado);
        return response()->json($liga, 201);
    }

    // GET /api/ligas/{id} - Mostrar una liga específica
    public function show(string $id)
    {
        $liga = Liga::with('partidos.clubLocal', 'partidos.clubVisitante')->findOrFail($id);
        return response()->json($liga);
    }

    // PUT/PATCH /api/ligas/{id} - Actualizar una liga
    public function update(Request $request, string $id)
    {
        $liga = Liga::findOrFail($id);
        $validado= $request->validate([
            'nombre' => 'required|string|max:255',
            'deporte' => 'required|string|max:255',
            'temporada' => 'required|string|max:255'
        ]);
        $liga = Liga::update($validado);
        return response()->json($liga);
    }

    // DELETE /api/ligas/{id} - Eliminar una liga
    public function destroy(string $id)
    {
        $liga = Liga::findOrFail($id);
        $liga->delete();
        return response()->json(['message' => 'Liga eliminado correctamente'], 200);
    }
}
