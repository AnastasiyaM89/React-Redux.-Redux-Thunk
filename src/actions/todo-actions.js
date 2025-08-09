import { ACTION_TYPE } from './action-types';

export const toggleTodo = (id) => ({
	type: ACTION_TYPE.TOGGLE_TODO,
	payload: id,
});

export const setTodos = (todos) => ({
	type: ACTION_TYPE.SET_TODOS,
	payload: todos,
});

export const setLoading = (isLoading) => ({
	type: ACTION_TYPE.SET_LOADING,
	payload: isLoading,
});

export const setError = (error) => ({
	type: ACTION_TYPE.SET_ERROR,
	payload: error,
});

export const setSearchQuery = (query) => ({
	type: ACTION_TYPE.SET_SEARCH_QUERY,
	payload: query,
});

export const setSortByAlphabet = (sortByAlphabet) => ({
	type: ACTION_TYPE.SET_SORT_BY_ALPHABET,
	payload: sortByAlphabet,
});
