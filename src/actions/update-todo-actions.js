import { ACTION_TYPE } from './action-types';
import { setError } from './todo-actions';

export const updateTodo = (id, newTitle) => {
	return async (dispatch) => {
		try {
			const response = await fetch(`http://localhost:3003/todos/${id}`, {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ title: newTitle }),
			});
			if (!response.ok) {
				throw new Error(`Ошибка: ${response.status}`);
			}
			const data = await response.json();
			dispatch({
				type: ACTION_TYPE.UPDATE_TODO,
				payload: { id, title: data.title },
			});
			return data;
		} catch (error) {
			dispatch(setError('Не удалось обновить задачу'));
			return null;
		}
	};
};
