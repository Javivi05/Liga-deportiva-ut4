<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Partido extends Model
{
    protected $fillable = ['liga_id', 'club_local_id', 'club_visitante_id', 'fecha', 'resultado'];

    //Un partido pertenece a una liga
    public function Liga(){
        return $this->belongsTo(Liga::class);
    }

    //Un partido tiene un club local
    public function clubLocal(){
        return $this->belongsTo(Club::class, 'club_local_id');
    }

    //Un partido tiene un club visitante
    public function clubVisitante(){
        return $this->belongsTo(Club::class, 'club_visitante_id');
    }
}
