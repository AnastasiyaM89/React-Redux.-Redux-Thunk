import { ACTION_TYPE } from '../actions';

const initialState = {
	todos: [],
};

export const todosReducer = (state = initialState, action) => {
	switch (action.type) {
		case ACTION_TYPE.SET_TODOS:
			return { ...state, todos: action.payload };
		case ACTION_TYPE.ADD_TODO:
			return { ...state, todos: [...state.todos, action.payload] };
		case ACTION_TYPE.TOGGLE_TODO:
			return {
				...state,
				todos: state.todos.map((todo) =>
					todo.id === action.payload
						? { ...todo, completed: !todo.completed }
						: todo,
				),
			};
		case ACTION_TYPE.DELETE_TODO:
			return {
				...state,
				todos: state.todos.filter((todo) => todo.id !== action.payload),
			};
		case ACTION_TYPE.UPDATE_TODO:
			return {
				...state,
				todos: state.todos.map((todo) =>
					todo.id === action.payload.id
						? { ...todo, title: action.payload.title }
						: todo,
				),
			};
		default:
			return state;
	}
};
