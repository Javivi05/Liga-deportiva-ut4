<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\Jugador;
use App\Models\Club;
use Illuminate\Foundation\Testing\RefreshDatabase;

class JugadorFeatureTest extends TestCase
{
    use RefreshDatabase;

    public function test_endpoint_jugadores_devuelve_json(): void
    {
        $club = Club::factory()->create();
        Jugador::factory()->count(3)->create(['club_id' => $club->id]);

        $response = $this->getJson('/api/jugadores');

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     '*' => ['id', 'nombre', 'posicion', 'dorsal', 'club_id']
                 ]);
    }

    public function test_endpoint_jugadores_devuelve_codigo_404_si_no_existe(): void
    {
        $response = $this->getJson('/api/jugadores/9999');

        $response->assertStatus(404);
    }

    public function test_endpoint_store_valida_datos_incorrectos(): void
    {
        $datos = [
            'nombre' => '',
            'posicion' => '',
            'dorsal' => 150,
            'club_id' => 9999,
        ];

        $response = $this->withHeaders(['X-Admin-Role' => 'admin'])
                         ->postJson('/api/jugadores', $datos);

        $response->assertStatus(422)
                 ->assertJsonValidationErrors(['nombre', 'posicion', 'dorsal', 'club_id']);
    }

    public function test_endpoint_store_crea_jugador_y_persiste_en_base_de_datos(): void
    {
        $club = Club::factory()->create();

        $datos = [
            'nombre' => 'Antonio López',
            'posicion' => 'Centrocampista',
            'dorsal' => 8,
            'club_id' => $club->id,
        ];

        $response = $this->withHeaders(['X-Admin-Role' => 'admin'])
                         ->postJson('/api/jugadores', $datos);

        $response->assertStatus(201);

        $this->assertDatabaseHas('jugadores', [
            'nombre' => 'Antonio López',
            'posicion' => 'Centrocampista',
            'dorsal' => 8,
        ]);
    }

    public function test_endpoint_delete_elimina_jugador_de_base_de_datos(): void
    {
        $club = Club::factory()->create();
        $jugador = Jugador::factory()->create(['club_id' => $club->id]);

        $response = $this->withHeaders(['X-Admin-Role' => 'admin'])
                         ->deleteJson('/api/jugadores/' . $jugador->id);

        $response->assertStatus(200);

        $this->assertDatabaseMissing('jugadores', ['id' => $jugador->id]);
    }
}
