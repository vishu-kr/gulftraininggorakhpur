import { useNavigate } from 'react-router-dom'
import styles from '../components/Training.module.css'

function Departments() {
    const navigate = useNavigate()

    return (
        <div className={styles.container}>
            <div className={styles.buttonContainer}>
                <button className={styles.button} onClick={() => navigate('/civil')}>
                    Civil Training
                </button>
                <button className={styles.button} onClick={() => navigate('/mep')}>
                    MEP Training
                </button>
            </div>
        </div>
    )
}

export default Departments
