<?php

namespace Database\Seeders;

use App\Models\Jugador;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class JugadorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Jugador::create([
            'nombre' => 'Mario Gil',
            'posicion' => 'Portero',
            'dorsal' => 1,
            'club_id' => 2
        ]);
        Jugador::create([
            'nombre' => 'Juan Pérez',
            'posicion' => 'Delantero',
            'dorsal' => 9,
            'club_id' => 1
        ]);

        Jugador::create([
            'nombre' => 'Manuel López',
            'posicion' => 'Centrocampista',
            'dorsal' => 12,
            'club_id' => 3
        ]);

        Jugador::create([
            'nombre' => 'Alex Johnson',
            'posicion' => 'Base',
            'dorsal' => 23,
            'club_id' => 4
        ]);

        Jugador::create([
            'nombre' => 'Marcus White',
            'posicion' => 'Pivot',
            'dorsal' => 46,
            'club_id' => 5
        ]);
    }
}
