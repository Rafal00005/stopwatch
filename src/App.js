import { useState, useEffect } from 'react';
import FormattedTime from './FormattedTime';
import styles from './App.module.scss';

const App = () => {
	const [time, setTime] = useState(0);
	const [timer, setTimer] = useState(null);

	const start = () => {
		if (timer) return;
		const newTimer = setInterval(() => {
			setTime((prevValue) => prevValue + 1);
		}, 1);
		setTimer(newTimer);
	};

	const stop = () => {
		clearInterval(timer);
		setTimer(null);
	};

	const reset = () => {
		clearInterval(timer);
		setTime(0);
		setTimer(null);
	};

	useEffect(() => {
		return () => {
			if (timer) clearInterval(timer);
		};
	}, []);

	return (
		<div className={styles.container}>
			<div className={styles.box}>
				<div className={styles.timeDisplay}>
					<FormattedTime time={time} />
				</div>

				<div className={styles.buttons}>
					<button className={styles.btn} onClick={start}>
						Start
					</button>
					<button className={styles.btn} onClick={stop}>
						Stop
					</button>
					<button className={styles.btn} onClick={reset}>
						Reset
					</button>
				</div>
			</div>
		</div>
	);
};

export default App;
