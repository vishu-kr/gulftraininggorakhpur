import styles from './Footer.module.css'

function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.section}>
                    <h3 className={styles.heading}>Gulf Training Gorakhpur</h3>
                    <p className={styles.description}>
                        Providing quality training for Gulf countries employment opportunities
                    </p>
                </div>

                <div className={styles.section}>
                    <h4 className={styles.subheading}>Quick Links</h4>
                    <ul className={styles.links}>
                        <li><a href="/">Training</a></li>
                        <li><a href="/best-companies">Best Companies</a></li>
                        <li><a href="/civil">Civil Training</a></li>
                        <li><a href="/mep">MEP Training</a></li>
                    </ul>
                </div>

                <div className={styles.section}>
                    <h4 className={styles.subheading}>Contact</h4>
                    <p className={styles.contactInfo}>Gorakhpur, Uttar Pradesh</p>
                    <p className={styles.contactInfo}>India</p>
                </div>
            </div>

            <div className={styles.bottom}>
                <p>&copy; {currentYear} Gulf Training Gorakhpur. All rights reserved.</p>
            </div>
        </footer>
    )
}

export default Footer
