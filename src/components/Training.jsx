import { useState, useEffect } from 'react'
import styles from './Training.module.css'

// Trade options for each department
const civilTrades = ['Carpenter', 'Painter', 'Rigger', 'Mason', 'Steel Fixer', 'Scaffolder']
const mepTrades = ['Pipefitter']

function Training() {
    const [currentView, setCurrentView] = useState('home') // 'home', 'departments', 'civil', 'mep'
    const [selectedTrade, setSelectedTrade] = useState(null)

    useEffect(() => {
        // Handle browser/Android back button
        const handlePopState = (event) => {
            if (event.state?.view) {
                setCurrentView(event.state.view)
            } else {
                setCurrentView('home')
            }
        }

        window.addEventListener('popstate', handlePopState)

        return () => {
            window.removeEventListener('popstate', handlePopState)
        }
    }, [])

    const navigateTo = (view) => {
        setCurrentView(view)
        window.history.pushState({ view }, '')
    }

    const handleTradeClick = (trade) => {
        setSelectedTrade(trade)
        // You can add navigation or action here when a trade is clicked
        console.log(`Selected trade: ${trade}`)
    }

    // Render different views based on currentView state
    const renderView = () => {
        switch (currentView) {
            case 'home':
                return (
                    <div className={styles.container}>
                        <button className={styles.button} onClick={() => navigateTo('departments')}>
                            Training
                        </button>
                    </div>
                )

            case 'departments':
                return (
                    <div className={styles.container}>
                        <div className={styles.buttonContainer}>
                            <button className={styles.button} onClick={() => navigateTo('civil')}>
                                Civil Training
                            </button>
                            <button className={styles.button} onClick={() => navigateTo('mep')}>
                                MEP Training
                            </button>
                        </div>
                    </div>
                )

            case 'civil':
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

            case 'mep':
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

            default:
                return null
        }
    }

    return <>{renderView()}</>
}

export default Training