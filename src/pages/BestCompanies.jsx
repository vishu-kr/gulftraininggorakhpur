import { useState } from 'react'
import styles from './BestCompanies.module.css'

// Country video data - add more countries as needed
const countryVideos = {
    'India': { videoId: 'F3dTROiajP8', flag: '🇮🇳' },
    'Dubai': { videoId: 'TxprGMRjsiw', flag: '🇦🇪' },
    'Saudi Arabia': { videoId: '3wwAbAfJm6c', flag: '🇸🇦' },
    'Qatar': { videoId: 'zGu5T7DE7y0', flag: '🇶🇦' },
    'Kuwait': { videoId: 'AXD6Bu6G0fE', flag: '🇰🇼' },
    'Oman': { videoId: 'OtV4KunUOSA', flag: '🇴🇲' },
    'Bahrain': { videoId: 'QeztFfrbXTM', flag: '🇧🇭' },
}

function BestCompanies() {
    const [selectedCountry, setSelectedCountry] = useState(null)

    const handleCountryClick = (country) => {
        setSelectedCountry(country)
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Best Companies by Country</h1>
            <p className={styles.subtitle}>Select a country to watch videos about top companies</p>

            {/* Country Buttons Grid */}
            <div className={styles.countryGrid}>
                {Object.keys(countryVideos).map((country) => (
                    <button
                        key={country}
                        className={`${styles.countryButton} ${selectedCountry === country ? styles.active : ''}`}
                        onClick={() => handleCountryClick(country)}
                        disabled={!countryVideos[country].videoId}
                    >
                        <span className={styles.flag}>{countryVideos[country].flag}</span>
                        <span className={styles.countryName}>{country}</span>
                    </button>
                ))}
            </div>

            {/* Video Player */}
            {selectedCountry && countryVideos[selectedCountry].videoId && (
                <div className={styles.videoSection}>
                    <h2 className={styles.videoTitle}>
                        {countryVideos[selectedCountry].flag} {selectedCountry} - Top Companies
                    </h2>
                    <div className={styles.videoWrapper}>
                        <iframe
                            src={`https://www.youtube.com/embed/${countryVideos[selectedCountry].videoId}`}
                            title={`${selectedCountry} Companies`}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className={styles.videoIframe}
                        ></iframe>
                    </div>
                </div>
            )}

            {/* No Video Message */}
            {selectedCountry && !countryVideos[selectedCountry].videoId && (
                <div className={styles.noVideo}>
                    <p>Video for {selectedCountry} coming soon!</p>
                </div>
            )}
        </div>
    )
}

export default BestCompanies
