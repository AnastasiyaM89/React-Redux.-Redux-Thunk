import { ACTION_TYPE } from '../actions';

const initialFilterState = {
	searchQuery: '',
	sortByAlphabet: false,
};

export const filterReducer = (state = initialFilterState, action) => {
	switch (action.type) {
		case ACTION_TYPE.SET_SEARCH_QUERY:
			return { ...state, searchQuery: action.payload };
		case ACTION_TYPE.SET_SORT_BY_ALPHABET:
			return { ...state, sortByAlphabet: action.payload };
		default:
			return state;
	}
};
