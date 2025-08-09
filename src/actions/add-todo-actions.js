import { ACTION_TYPE } from './action-types';
import { setError } from './todo-actions';

export const addTodo = (title) => {
	return async (dispatch) => {
		try {
			const response = await fetch('http://localhost:3003/todos', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ title: title, completed: false }),
			});
			if (!response.ok) {
				throw new Error(`Ошибка:${response.status}`);
			}
			const data = await response.json();
			dispatch({
				type: ACTION_TYPE.ADD_TODO,
				payload: data,
			});
			return data;
		} catch (error) {
			dispatch(setError('Не удалось добавить задачу'));
			return null;
		}
	};
};
