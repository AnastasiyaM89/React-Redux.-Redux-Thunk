import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	setTodos,
	setLoading,
	setError,
	addTodo as addTodoAction,
	updateTodo as updateTodoAction,
	deleteTodo as deleteTodoAction,
} from '../actions';

export const useRequestTodos = () => {
	const dispatch = useDispatch();
	const todos = useSelector((state) => state.todos.todos);
	const isLoading = useSelector((state) => state.todos.isLoading);
	const error = useSelector((state) => state.todos.error);

	const fetchTodos = useCallback(() => {
		dispatch(setLoading(true));
		fetch('http://localhost:3003/todos')
			.then((response) => {
				if (!response.ok) {
					throw new Error(`Ошибка:${response.status}`);
				}
				return response.json();
			})
			.then((data) => {
				const todosWithIds = data.map((todo) => ({
					...todo,
					id: todo.id || Date.now().toString(),
				}));
				dispatch(setTodos(todosWithIds));
				dispatch(setLoading(false));
			})
			.catch((error) => {
				dispatch(setError('Не удалось получить список задач'));
				dispatch(setLoading(false));
			});
	}, [dispatch]);

	useEffect(() => {
		fetchTodos();
	}, [fetchTodos]);

	const addTodo = useCallback(
		(title) => {
			dispatch(setLoading(true));
			fetch('http://localhost:3003/todos', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ title: title, completed: false }),
			})
				.then((response) => {
					if (!response.ok) {
						throw new Error(`Ошибка:${response.status}`);
					}
					return response.json();
				})
				.then((data) => {
					dispatch(addTodoAction(data));
					dispatch(setLoading(false));
					return data;
				})
				.catch((error) => {
					dispatch(setError('Не удалось добавить задачу'));
					dispatch(setLoading(false));
					return null;
				});
		},
		[dispatch],
	);

	const updateTodo = useCallback(
		(id, newTitle) => {
			dispatch(setLoading(true));
			fetch(`http://localhost:3003/todos/${id}`, {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ title: newTitle }),
			})
				.then((response) => {
					if (!response.ok) {
						throw new Error(`Ошибка: {response.status}`);
					}
					return response.json();
				})
				.then((data) => {
					dispatch(updateTodoAction(id, newTitle));
					dispatch(setLoading(false));
					return data;
				})
				.catch((error) => {
					dispatch(setError('Не удалось обновить задачу'));
					dispatch(setLoading(false));
					return null;
				});
		},
		[dispatch],
	);

	const deleteTodo = useCallback(
		(id) => {
			dispatch(setLoading(true));
			fetch(`http://localhost:3003/todos/${id}`, {
				method: 'DELETE',
			})
				.then((response) => {
					if (!response.ok) {
						throw new Error(`Ошибка:${response.status}`);
					}
					return response.json();
				})
				.then(() => {
					dispatch(deleteTodoAction(id));
					dispatch(setLoading(false));
					return true;
				})
				.catch((error) => {
					dispatch(setError('Не удалось удалить задачу'));
					dispatch(setLoading(false));
					return false;
				});
		},
		[dispatch],
	);

	return { todos, isLoading, error, fetchTodos, addTodo, updateTodo, deleteTodo };
};
