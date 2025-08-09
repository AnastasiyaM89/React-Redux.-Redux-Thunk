import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTodo, deleteTodo, updateTodo, setError } from '../actions';
import { TodoItem } from './todo-item';

export const TodoList = () => {
	const dispatch = useDispatch();
	const todos = useSelector((state) => state.todos.todos);
	const searchQuery = useSelector((state) => state.filter.searchQuery);
	const sortByAlphabet = useSelector((state) => state.filter.sortByAlphabet);

	const deleteTodoHandler = useCallback(
		(id) => {
			dispatch(deleteTodo(id)).then((success) => {
				if (!success) {
					dispatch(setError('Не удалось удалить задачу'));
				}
			});
		},
		[dispatch],
	);

	const updateTodoHandler = useCallback(
		(id, title) => {
			dispatch(updateTodo(id, title)).then((data) => {
				if (!data) {
					dispatch(setError('Не удалось обновить задачу'));
				}
			});
		},
		[dispatch],
	);

	const toggleTodoHandler = useCallback(
		(id) => {
			dispatch(toggleTodo(id));
		},
		[dispatch],
	);

	const filteredTodos = todos.filter((todo) =>
		todo.title.toLowerCase().includes(searchQuery.toLowerCase()),
	);

	const sortedTodos = sortByAlphabet
		? [...filteredTodos].sort((a, b) => a.title.localeCompare(b.title))
		: filteredTodos;

	return (
		<ul>
			{sortedTodos.map((todo) => (
				<TodoItem
					key={todo.id}
					todo={todo}
					toggleTodo={() => toggleTodoHandler(todo.id)}
					deleteTodo={() => deleteTodoHandler(todo.id)}
					updateTodo={(id, title) => updateTodoHandler(id, title)}
				/>
			))}
		</ul>
	);
};

export default TodoList;
