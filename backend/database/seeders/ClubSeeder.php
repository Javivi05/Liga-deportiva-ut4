<?php

namespace Database\Seeders;

use App\Models\Club;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ClubSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Club::create([
            'nombre' => 'Los Tigres FC',
            'ciudad' => 'Ciudad Real',
            'categoria' => 'Liga Deportiva',
        ]);

        Club::create([
            'nombre' => 'Leones del Sur',
            'ciudad' => 'Ciudad Real',
            'categoria' => 'Liga Deportiva',
        ]);

        Club::create([
            'nombre' => 'Los Cracks FC',
            'ciudad' => 'Ciudad Real',
            'categoria' => 'Liga Deportiva',
        ]);

        Club::create([
            'nombre' => 'Dragones Basketball',
            'ciudad' => 'Ciudad Real',
            'categoria' => 'Liga Deportiva',
        ]);

        Club::create([
            'nombre' => 'Panteras BC',
            'ciudad' => 'Ciudad Real',
            'categoria' => 'Liga Deportiva',
        ]);
    }
}
