import { useState } from "react";
import { useTodo } from "../conexts/TodoContext";

function TodoForm() {
    const [todo, setTodo] = useState('')
    const { addTodo } = useTodo()

    const add = (e) => {
        e.preventDefault()
        if (!todo) return

        addTodo({ todo, completed: false })
        setTodo("")


    }
    return (
        <form className="flex items-center gap-2 shadow-sm border border-gray-200 p-2 rounded-lg" onSubmit={add}>
            <input
                type="text"
                placeholder="Write Todo..."
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg border border-black/10 rounded-l-lg outline-none duration-150 bg-white/20"
            />
            <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md frnt-medium cursor-pointer">
                Add
            </button>
        </form>
    );
}

export default TodoForm;