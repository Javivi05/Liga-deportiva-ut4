<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Models\Jugador;
use App\Models\Club;
use Illuminate\Foundation\Testing\RefreshDatabase;

class JugadorTest extends TestCase
{
    use RefreshDatabase;

    public function test_se_puede_crear_un_jugador(): void
    {
        $club = Club::factory()->create();

        $jugador = Jugador::factory()->create([
            'nombre' => 'Carlos García',
            'posicion' => 'Delantero',
            'dorsal' => 9,
            'club_id' => $club->id,
        ]);

        $this->assertDatabaseHas('jugadores', [
            'nombre' => 'Carlos García',
            'posicion' => 'Delantero',
            'dorsal' => 9,
        ]);
    }

    public function test_jugador_pertenece_a_un_club(): void
    {
        $club = Club::factory()->create();
        $jugador = Jugador::factory()->create(['club_id' => $club->id]);

        $this->assertEquals($club->id, $jugador->club->id);
    }

    public function test_jugador_tiene_campos_correctos(): void
    {
        $jugador = Jugador::factory()->make([
            'nombre' => 'Luis Martínez',
            'posicion' => 'Portero',
            'dorsal' => 1,
        ]);

        $this->assertEquals('Luis Martínez', $jugador->nombre);
        $this->assertEquals('Portero', $jugador->posicion);
        $this->assertEquals(1, $jugador->dorsal);
    }
}