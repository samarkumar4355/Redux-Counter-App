import {useSelector, useDispatch} from 'react-redux'
import {decreament, increament, reset, increamentByAmount} from './counterSlice'

export default function Counter(){
	const count = useSelector((state)=> state.counter.value); // it reads data from the redux store

	const dispatch = useDispatch(); // it gives us dispatch function 

	return (
		<div>
			<h2> count : {count} </h2>
			 {/*we use dispatch() to send actions to redux */}

			<button onClick = {() =>dispatch(increament())}> +1 </button> {/* This tells Redux to execute the increment reducer.*/}
			<button onClick = {() =>dispatch(decreament())}> -1 </button>
			<button onClick = {() =>dispatch(reset())}> reset </button>
			<button onClick = {() =>dispatch(increamentByAmount(5))}> Add 5</button>


		</div>
		);
}