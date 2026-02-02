<?php

namespace App\Http\Controllers;

use App\Models\Todo;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TodoController extends Controller
{
    public function index()
    {
        /** @var User $user */
        $user = Auth::user();
        $todos = $user->todos()->latest()->get();

        return Inertia::render('Todos/Index', [
            'todos' => $todos,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
        ]);

        /** @var User $user */
        $user = Auth::user();
        $user->todos()->create([
            'title' => $request->title,
        ]);

        return back();
    }

    public function update(Request $request, Todo $todo)
    {
        /** @var User $user */
        $user = Auth::user();
        if ($todo->user_id !== $user->id) {
            abort(403);
        }

        $todo->update([
            'completed' => $request->completed,
        ]);

        return back();
    }

    public function destroy(Todo $todo)
    {
        /** @var User $user */
        $user = Auth::user();
        if ($todo->user_id !== $user->id) {
            abort(403);
        }

        $todo->delete();

        return back();
    }
}
