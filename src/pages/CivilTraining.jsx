import { useNavigate } from 'react-router-dom'
import styles from '../components/Training.module.css'

const civilTrades = ['Carpenter', 'Painter', 'Rigger', 'Mason', 'Steel Fixer', 'Scaffolder']

function CivilTraining() {
    const navigate = useNavigate()

    const handleTradeClick = (trade) => {
        navigate(`/trade/${trade}`)
    }

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Civil Training Trades</h2>
            <div className={styles.buttonContainer}>
                {civilTrades.map((trade) => (
                    <button
                        key={trade}
                        className={styles.button}
                        onClick={() => handleTradeClick(trade)}
                    >
                        {trade}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default CivilTraining
