import React from 'react';
import { AddTodo } from './components/add-todo';
import { TodoList } from './components/todo-list';
import { SearchAndSort } from './components/search-sort';
import { useRequestTodos } from './hooks/use-request-todos';
import './App.css';

export const App = () => {
	const { isLoading, error } = useRequestTodos();

	if (isLoading) {
		return <div>Loading...</div>;
	}

	if (error) {
		return <div className="error-message">{error}</div>;
	}

	return (
		<div className="app-container">
			<h1>Список дел</h1>
			<AddTodo />
			<SearchAndSort />
			<TodoList />
		</div>
	);
};
