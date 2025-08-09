import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo, setError } from '../actions';

export const AddTodo = () => {
	const [newTodo, setNewTodo] = useState('');
	const dispatch = useDispatch();

	const handleSubmit = async (event) => {
		event.preventDefault();
		if (newTodo.trim() !== '') {
			try {
				const result = await dispatch(addTodo(newTodo));
				if (result) {
					setNewTodo('');
				}
			} catch (error) {
				dispatch(setError('Ошибка при добавлении задачи'));
			}
		}
	};

	return (
		<form onSubmit={handleSubmit}>
			<input
				type="text"
				value={newTodo}
				onChange={(event) => setNewTodo(event.target.value)}
				placeholder="Новое дело"
			/>
			<button type="submit">Добавить</button>
		</form>
	);
};
