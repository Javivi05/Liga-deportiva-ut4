<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Models\Jugador;
use App\Models\Club;
use Illuminate\Foundation\Testing\RefreshDatabase;

class JugadorControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_index_devuelve_lista_de_jugadores(): void
    {
        $club = Club::factory()->create();
        Jugador::factory()->count(3)->create(['club_id' => $club->id]);

        $response = $this->getJson('/api/jugadores');

        $response->assertStatus(200)
                 ->assertJsonCount(3);
    }

    public function test_store_crea_un_jugador_correctamente(): void
    {
        $club = Club::factory()->create();

        $datos = [
            'nombre' => 'Pedro Sánchez',
            'posicion' => 'Defensa',
            'dorsal' => 5,
            'club_id' => $club->id,
        ];

        $response = $this->withHeaders(['X-Admin-Role' => 'admin'])->postJson('/api/jugadores', $datos);

        $response->assertStatus(201)
                 ->assertJsonFragment(['nombre' => 'Pedro Sánchez']);
    }

    public function test_show_devuelve_un_jugador(): void
    {
        $club = Club::factory()->create();
        $jugador = Jugador::factory()->create(['club_id' => $club->id]);

        $response = $this->getJson('/api/jugadores/' . $jugador->id);

        $response->assertStatus(200)
                 ->assertJsonFragment(['nombre' => $jugador->nombre]);
    }

    public function test_update_actualiza_un_jugador(): void
    {
        $club = Club::factory()->create();
        $jugador = Jugador::factory()->create(['club_id' => $club->id]);

        $datos = [
            'nombre' => 'Nombre Actualizado',
            'posicion' => 'Portero',
            'dorsal' => 1,
            'club_id' => $club->id,
        ];

        $response = $this->withHeaders(['X-Admin-Role' => 'admin'])->putJson('/api/jugadores/' . $jugador->id, $datos);

        $response->assertStatus(200)
                 ->assertJsonFragment(['nombre' => 'Nombre Actualizado']);
    }

    public function test_destroy_elimina_un_jugador(): void
    {
        $club = Club::factory()->create();
        $jugador = Jugador::factory()->create(['club_id' => $club->id]);

        $response = $this->withHeaders(['X-Admin-Role' => 'admin'])->deleteJson('/api/jugadores/' . $jugador->id);

        $response->assertStatus(200)
                 ->assertJsonFragment(['message' => 'Jugador eliminado correctamente']);

        $this->assertDatabaseMissing('jugadores', ['id' => $jugador->id]);
    }
}