import { Link } from 'react-router-dom'
import styles from "./Navbar.module.css"

function Navbar() {
    return (
        <nav className={styles.navbar}>
            <Link to="/" className={styles.logo}>
                <span className={styles.logoIcon}>🎓</span>
                <span className={styles.logoText}>Gulf Training</span>
            </Link>
            <ul className={styles.navLinks}>
                <li className={styles.navItem}>
                    <Link to="/" className={styles.navLink}>
                        <span className={styles.linkIcon}>📚</span>
                        <span>Training</span>
                    </Link>
                </li>
                <li className={styles.navItem}>
                    <Link to="/best-companies" className={styles.navLink}>
                        <span className={styles.linkIcon}>🏢</span>
                        <span>Best Companies</span>
                    </Link>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar