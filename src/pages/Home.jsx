import { useNavigate } from 'react-router-dom'
import styles from '../components/Training.module.css'

function Home() {
    const navigate = useNavigate()

    return (
        <div className={styles.container}>
            <button className={styles.button} onClick={() => navigate('/departments')}>
                Training
            </button>
        </div>
    )
}

export default Home
