<?php

namespace Database\Seeders;

use App\Models\Liga;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class LigaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Liga::create([
            'nombre' => 'Liga de Fútbol del Maestre',
            'deporte' => 'Fútbol',
            'temporada' => '2025/2026'
        ]);

        Liga::create([
            'nombre' => 'Liga de Baloncesto del Maestre ',
            'deporte' => 'Baloncesto',
            'temporada' => '2025/2026'
        ]);

        Liga::create([
            'nombre' => 'Liga de Tenis del Maestre ',
            'deporte' => 'Tenis',
            'temporada' => '2025/2026'
        ]);

        Liga::create([
            'nombre' => 'Liga de Balonmano del Maestre ',
            'deporte' => 'Balonmano',
            'temporada' => '2025/2026'
        ]);
    }
}
