import { combineReducers } from 'redux';
import { todosReducer } from './todos-reducer';
import { filterReducer } from './filter-reducer';
import { ACTION_TYPE } from '../actions';

export const appReducer = combineReducers({
	todos: todosReducer,
	filter: filterReducer,
	isLoading: (state = false, action) => {
		switch (action.type) {
			case ACTION_TYPE.SET_LOADING:
				return action.payload;
			default:
				return state;
		}
	},
	error: (state = null, action) => {
		switch (action.type) {
			case ACTION_TYPE.SET_ERROR:
				return action.payload;
			default:
				return state;
		}
	},
});
