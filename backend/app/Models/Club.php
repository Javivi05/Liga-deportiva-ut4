<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Club extends Model
{

    use HasFactory;
    protected $fillable = ['nombre', 'ciudad', 'categoria'];
    
    // Un club tiene muchos jugadores
    public function jugadores()
    {
        return $this->hasMany(Jugador::class);
    }

    // Un club puede ser local en muchos partidos
    public function partidosLocal()
    {
        return $this->hasMany(Partido::class, 'club_local_id');
    }

    // Un club puede ser visitante en muchos partidos
    public function partidosVisitante()
    {
        return $this->hasMany(Partido::class, 'club_visitante_id');
    }

}
