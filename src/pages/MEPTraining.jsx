import { useNavigate } from 'react-router-dom'
import styles from '../components/Training.module.css'

const mepTrades = ['Pipefitter']

function MEPTraining() {
    const navigate = useNavigate()

    const handleTradeClick = (trade) => {
        navigate(`/trade/${trade}`)
    }

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>MEP Training Trades</h2>
            <div className={styles.buttonContainer}>
                {mepTrades.map((trade) => (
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

export default MEPTraining
