import {configureStore} from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';


export const store = configureStore({ // creates a cental Redux store
	reducer : {
		counter : counterReducer, // registers our conter reducer in the store
	},
});

