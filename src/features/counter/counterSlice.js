import {createSlice} from '@reduxjs/toolkit';

const initialState = {
	value : 0,
};

const counterSlice = createSlice({  // creates redux slice
	name : 'counter',
	initialState,

	reducers: {
		increament : (state) => {
			state.value += 1;
		},
		decreament : (state)=>{
			state.value -= 1;
		},
		reset : (state)=>{
			state.value = 0;
		},
		increamentByAmount: (state, action)=>{
			state.value += action.payload;
		},


	},
});


export const {increament, decreament, reset, increamentByAmount} = counterSlice.actions;
// This exports the actions so our React component can dispatch them.

export default counterSlice.reducer;
// This exports the reducer so our Redux store can use it.