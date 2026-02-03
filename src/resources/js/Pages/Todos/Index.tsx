import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { PageProps, Todo } from '@/types';
import { FormEventHandler, useState } from 'react';

export default function Index({ todos }: PageProps<{ todos: Todo[] }>) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editTitle, setEditTitle] = useState('');

    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('todos.store'), {
            onSuccess: () => reset(),
        });
    };

    const toggleComplete = (todo: Todo) => {
        router.patch(route('todos.update', todo.id), {
            completed: !todo.completed,
        });
    };

    const deleteTodo = (todo: Todo) => {
        router.delete(route('todos.destroy', todo.id));
    };

    const startEdit = (todo: Todo) => {
        setEditingId(todo.id);
        setEditTitle(todo.title);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditTitle('');
    };

    const saveEdit = (todo: Todo) => {
        if (editTitle.trim() === '') return;
        router.patch(route('todos.update', todo.id), {
            title: editTitle,
        }, {
            onSuccess: () => {
                setEditingId(null);
                setEditTitle('');
            },
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Todo List
                </h2>
            }
        >
            <Head title="Todos" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <form onSubmit={submit} className="mb-6">
                                <div className="flex gap-4">
                                    <input
                                        type="text"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        placeholder="新しいタスクを入力..."
                                        className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    />
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
                                    >
                                        追加
                                    </button>
                                </div>
                                {errors.title && (
                                    <p className="mt-2 text-sm text-red-600">{errors.title}</p>
                                )}
                            </form>

                            <ul className="space-y-2">
                                {todos.map((todo) => (
                                    <li
                                        key={todo.id}
                                        className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
                                    >
                                        {editingId === todo.id ? (
                                            <>
                                                <div className="flex flex-1 items-center gap-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={todo.completed}
                                                        onChange={() => toggleComplete(todo)}
                                                        className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                                    />
                                                    <input
                                                        type="text"
                                                        value={editTitle}
                                                        onChange={(e) => setEditTitle(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') saveEdit(todo);
                                                            if (e.key === 'Escape') cancelEdit();
                                                        }}
                                                        className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                                        autoFocus
                                                    />
                                                </div>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => saveEdit(todo)}
                                                        className="text-green-600 hover:text-green-800"
                                                    >
                                                        保存
                                                    </button>
                                                    <button
                                                        onClick={cancelEdit}
                                                        className="text-gray-600 hover:text-gray-800"
                                                    >
                                                        キャンセル
                                                    </button>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <div className="flex items-center gap-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={todo.completed}
                                                        onChange={() => toggleComplete(todo)}
                                                        className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                                    />
                                                    <span
                                                        className={
                                                            todo.completed
                                                                ? 'text-gray-400 line-through'
                                                                : 'text-gray-900'
                                                        }
                                                    >
                                                        {todo.title}
                                                    </span>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => startEdit(todo)}
                                                        className="text-indigo-600 hover:text-indigo-800"
                                                    >
                                                        編集
                                                    </button>
                                                    <button
                                                        onClick={() => deleteTodo(todo)}
                                                        className="text-red-600 hover:text-red-800"
                                                    >
                                                        削除
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </li>
                                ))}
                            </ul>

                            {todos.length === 0 && (
                                <p className="text-center text-gray-500">
                                    タスクがありません
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
