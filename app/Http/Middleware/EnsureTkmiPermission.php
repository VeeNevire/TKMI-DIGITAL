<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureTkmiPermission
{
    public function handle(Request $request, Closure $next, string $permission = '*'): Response
    {
        $user = $request->user();
        abort_unless($user, 401);

        $hasPermission = $user->roles()
            ->where('roles.organization_id', $user->organization_id)
            ->get()
            ->contains(fn ($role): bool => in_array('*', $role->permissions ?? [], true)
                || in_array($permission, $role->permissions ?? [], true));

        abort_unless($hasPermission, 403);

        return $next($request);
    }
}
