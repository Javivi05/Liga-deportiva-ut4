<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VerificarAdminRol
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        //Verificar si existe un header llamado 'X-Admin-Role' con valor de admin
        if($request->header('X-Admin-Role') !== 'admin'){
            return response()->json([
                'message' => 'No tienes permisos de administrador para realizar la acción'], 403);
        }
        return $next($request);
    }
}
