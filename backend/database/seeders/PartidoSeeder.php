<?php

namespace Database\Seeders;

use App\Models\Partido;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PartidoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Partido::create([
            'liga_id' => 1,
            'club_local_id' => 1,  //Los Tigres FC
            'club_visitante_id' => 2,  //Leones del Sur
            'fecha' => '2025-12-15',
            'resultado' => '2-1'
        ]);

        Partido::create([
            'liga_id' => 1,
            'club_local_id' => 3,  //Los Cracks FC
            'club_visitante_id' => 1,  //Los Tigres FC
            'fecha' => '2025-12-17',
            'resultado' => '1-1'
        ]);

         Partido::create([
            'liga_id' => 2,
            'club_local_id' => 4,  //Dragones Basketball
            'club_visitante_id' => 5,  //Panteras BC
            'fecha' => '2025-12-20',
            'resultado' => '1-1'
        ]);

         Partido::create([
            'liga_id' => 2,
            'club_local_id' => 5,  //Panteras BC
            'club_visitante_id' => 4,  //Dragones Basketball
            'fecha' => '2025-12-19',
            'resultado' => '1-1'
        ]);
    }
}
