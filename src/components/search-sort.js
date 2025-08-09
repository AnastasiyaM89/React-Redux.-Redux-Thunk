import React, { useState, useCallback, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { setSearchQuery, setSortByAlphabet } from '../actions';
import debounce from 'lodash.debounce';

export const SearchAndSort = () => {
	const [currentSearchTerm, setCurrentSearchTerm] = useState('');
	const dispatch = useDispatch();

	const debouncedSetSearchQuery = useRef(
		debounce((query) => {
			dispatch(setSearchQuery(query));
		}, 300),
	).current;

	const performSearch = useCallback(() => {
		debouncedSetSearchQuery(currentSearchTerm);
	}, [debouncedSetSearchQuery, currentSearchTerm]);

	const clearSearch = () => {
		setCurrentSearchTerm('');
		performSearch();
	};

	const handleSearchInputChange = (event) => {
		setCurrentSearchTerm(event.target.value);
	};

	const handleSort = () => {
		dispatch(setSortByAlphabet(true));
	};

	return (
		<div>
			<input
				type="text"
				value={currentSearchTerm}
				onChange={handleSearchInputChange}
				placeholder="Введите текст для поиска"
			/>
			<button onClick={performSearch}>Поиск</button>
			<button onClick={clearSearch}>Очистить</button>
			<button onClick={handleSort}>Сортировать по алфавиту</button>
		</div>
	);
};
