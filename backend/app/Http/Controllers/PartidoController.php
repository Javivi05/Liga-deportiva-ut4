<?php

namespace App\Http\Controllers;

use App\Models\Partido;
use Illuminate\Http\Request;

class PartidoController extends Controller
{
    // GET /api/partidos - Listar todos los partidos
    public function index()
    {
        $partidos = Partido::with('liga', 'clubLocal', 'clubVisitante')->get();
        return response()->json($partidos);
    }

    // POST /api/partidos - Crear un nuevo partido
    public function store(Request $request)
    {
        $validado= $request->validate([
            'liga_id' => 'required|exists:ligas,id',
            'club_local_id' => 'required|exists:clubs,id',
            'club_visitante_id' => 'required|exists:clubs,id|different:club_local_id',
            'fecha' => 'required|date',
            'resultado' => 'nullable|string|max:20'
        ]);

        $partido = Partido::create($validado);
        return response()->json($partido, 201);
    }

    // GET /api/partidos/{id} - Mostrar un partido específico
    public function show(string $id)
    {
        $partido = Partido::with('liga', 'clubLocal', 'clubVisitante')->findOrFail($id);
        return response()->json($partido);
    }

    // PUT/PATCH /api/partidos/{id} - Actualizar un partido
    public function update(Request $request, string $id)
    {
        $partido = Partido::findOrFail($id);
        $validado= $request->validate([
            'liga_id' => 'required|exists:ligas,id',
            'club_local_id' => 'required|exists:clubs,id',
            'club_visitante_id' => 'required|exists:clubs,id|different:club_local_id',
            'fecha' => 'required|date',
            'resultado' => 'nullable|string|max:20'
        ]);
        $partido->update($validado);
        return response()->json($partido);
    }

    // DELETE /api/partidos/{id} - Eliminar un partido
    public function destroy(string $id)
    {
        $partido = Partido::findOrFail($id);
        $partido->delete();
        return response()->json(['message' => 'Partido eliminado correctamente'], 200);
    }
}
