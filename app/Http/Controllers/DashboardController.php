<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Show the executive dashboard.
     */
    public function index(): Response
    {
        return Inertia::render('dashboard');
    }
}
