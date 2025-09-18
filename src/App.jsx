// import { formatDate } from './utils';
import { useState } from 'react';
import styles from './app.module.css';

const NUMS = [
	{id:'001', number:'1'},
	{id:'002', number:'2'},
	{id:'003', number:'3'},
	{id:'004', number:'4'},
	{id:'005', number:'5'},
	{id:'006', number:'6'},
	{id:'007', number:'7'},
	{id:'008', number:'8'},
	{id:'009', number:'9'},
	{id:'0011', number:'0'},
]

export const App = () => {
	const[operand,setOperand] = useState('')
	const[operand1,setOperand1] = useState('')
	const[operator,setOperator] = useState('')
	const[isResult,setIsResult] = useState(false)


	const removeDisplay = ()=>{
		setOperand('')
		setOperator('')
		setOperand1('')
		setIsResult(false)
	}
	const edition = ()=>{
		setOperator('+')
		setIsResult(false)

	}
	const subtraction = ()=>{
		setOperator('-')
		setIsResult(false)
	}
	const calculation = ()=>{
		operator==='+'?(setOperand(Number(operand)+Number(operand1))):(setOperand(Number(operand)-Number(operand1)))
		setOperator('')
		setOperand1('')
		setIsResult(true)

	}

	

	return(
		<div className={styles['container']}>
			<div className={styles['calculator']}>
				<h1>КАЛЬКУЛЯТОР</h1>
				<div className={`${styles['display']}
					${!isResult ?(styles['button-black']):(styles['button-red'])}`
				}>
					{operand}{operator}{operand1}
				</div>
				<div className={styles['buttons']}>
  					{NUMS.map((number) => (
    				<button key={number.id} className={styles["button"]}
					onClick={()=>!operator ? (setOperand(operand+number.number)):(setOperand1(operand1+number.number))}
					>
      					{number.number}
    				</button>
  					))}
				</div>
				<div className={styles['sings']}>
					<button className={styles['button']}onClick={edition}>+</button>
					<button className={styles['button']}onClick={calculation}>=</button>
					<button className={styles['button']}onClick={subtraction}>-</button>
					<button className={styles['button']}onClick={removeDisplay}>C</button>
				</div>
			</div>
			

		</div>
	)
};
