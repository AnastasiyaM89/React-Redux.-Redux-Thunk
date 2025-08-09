import React from 'react';

export const TodoItem = ({ todo, toggleTodo, deleteTodo, updateTodo }) => {
	const handleUpdate = () => {
		const newTitle = prompt('Новое название', todo.title);
		if (newTitle) {
			updateTodo(todo.id, newTitle);
		}
	};

	return (
		<li className="todo-item">
			<span
				style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
				onClick={toggleTodo}
			>
				{todo.title}
			</span>
			<button onClick={handleUpdate}>Изменить</button>
			<button onClick={deleteTodo}>Удалить</button>
		</li>
	);
};
