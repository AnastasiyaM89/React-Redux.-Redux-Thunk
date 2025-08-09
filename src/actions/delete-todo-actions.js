import { ACTION_TYPE } from './action-types';
import { setError } from './todo-actions';

export const deleteTodo = (id) => {
	return async (dispatch) => {
		try {
			const response = await fetch(`http://localhost:3003/todos/${id}`, {
				method: 'DELETE',
			});
			if (!response.ok) {
				throw new Error(`Ошибка:${response.status}`);
			}
			dispatch({
				type: ACTION_TYPE.DELETE_TODO,
				payload: id,
			});
			return true;
		} catch (error) {
			dispatch(setError('Не удалось удалить задачу'));
			return false;
		}
	};
};
