import { useParams } from 'react-router-dom'
import styles from './TradeDetail.module.css'

// Video data for each trade
const tradeVideos = {
    'carpenter': {
        lectures: [
            { id: 1, title: 'Carpenter Training - Part 1', videoId: 'SEcPWEm3eU8' },
            { id: 2, title: 'Carpenter Training - Part 2', videoId: '505s-Keyjm0' },
            { id: 3, title: 'Carpenter Training - Part 3', videoId: 'CMxmvsjrf6g' },
            { id: 4, title: 'Gypsum False Ceiling Process', videoId: '9ZleQpYdh80' },
            { id: 5, title: 'False ceiling work', videoId: 'lDgr0V7Pk2w' },
            { id: 6, title: 'Jypsum बोर्ड पर पेंट कैसे होता हैं', videoId: 'lspEuZN4CuA' },


        ],
        interviews: [
            { id: 1, title: 'Carpenter Interview Tips', videoId: 'bCI-Mz47NSg' },
            { id: 2, title: 'Common Interview Questions 1', videoId: '3c97uTHsz9Y' },
            { id: 3, title: 'Common Interview Questions 2', videoId: 'UorEk6so1_k' },
            { id: 4, title: 'Common Interview Questions 3', videoId: 'aS2x_rLIpDo' },
            { id: 5, title: 'Common Interview Questions 4', videoId: 'XDI787VX4zw' },
            { id: 6, title: 'Common Interview Questions 5', videoId: 'EMoSXmR0T5w' },
            { id: 7, title: 'Common Interview Questions 6', videoId: 'W2eYIFQFN0o' },
            { id: 8, title: 'Gypsum carpenter', videoId: 'Zw3Ds2V5auE' },
            { id: 9, title: 'Gypsum carpenter 2', videoId: 'n6yyaoKe8e4' },

        ]
    },
    'painter': {
        lectures: [
            { id: 1, title: 'Painter Training - Part 1', videoId: 'szzia8DPNrY' },
            { id: 2, title: 'Painter Training - Part 2', videoId: 'dLaR6j7amBo' },
            { id: 3, title: 'Painter Training - Part 3', videoId: 'I1Lcpps_DyE' },
            { id: 4, title: 'Painter Training - Part 4', videoId: 'JAtLV_vfq6k' },
            { id: 5, title: 'Painter Training - Part 5', videoId: 'qZxQ7sb77Tw' },
        ],
        interviews: [
            { id: 1, title: 'Painter Interview Tips', videoId: 'd_uGF20Tr6Q' },
        ]
    },
    'rigger': {
        lectures: [],
        interviews: []
    },
    'mason': {
        lectures: [],
        interviews: []
    },
    'steel-fixer': {
        lectures: [],
        interviews: []
    },
    'scaffolder': {
        lectures: [],
        interviews: []
    },
    'plumber': {
        lectures: [],
        interviews: []
    },
    'electrician': {
        lectures: [],
        interviews: []
    },
    'hvac-technician': {
        lectures: [],
        interviews: []
    },
    'pipefitter': {
        lectures: [
            { id: 1, title: 'Pipefitter Training - Part 1', videoId: 'StMpRdLaE34' },
            { id: 2, title: 'Pipefitter Training - Part 2', videoId: '6CV0HceSG_0' },
            { id: 3, title: 'Pipefitter Training - Part 3', videoId: 'tT2ks3g3NsM' }
        ],
        interviews: [
            { id: 1, title: 'Pipefitter Interview Tips', videoId: 'PSXciVNSPmI' },
            { id: 2, title: 'Common Interview Questions 1', videoId: '00_6vaa21FU' },
        ]
    },
    'welder': {
        lectures: [],
        interviews: []
    },
    'fire-fighting': {
        lectures: [],
        interviews: []
    }
}

function TradeDetail() {
    const { trade } = useParams()
    const tradeKey = trade.toLowerCase().replace(/\s+/g, '-')
    const videos = tradeVideos[tradeKey] || { lectures: [], interviews: [] }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>{trade} Training</h1>

            {/* Lectures Section */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>📚 Lecture Videos</h2>
                <div className={styles.videoGrid}>
                    {videos.lectures.length > 0 ? (
                        videos.lectures.map((video) => (
                            <div key={video.id} className={styles.videoCard}>
                                <div className={styles.videoWrapper}>
                                    <iframe
                                        src={`https://www.youtube.com/embed/${video.videoId}`}
                                        title={video.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className={styles.videoIframe}
                                    ></iframe>
                                </div>
                                <h3 className={styles.videoTitle}>{video.title}</h3>
                            </div>
                        ))
                    ) : (
                        <p className={styles.noVideos}>No lecture videos available yet.</p>
                    )}
                </div>
            </section>

            {/* Interviews Section */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>💼 Interview Videos</h2>
                <div className={styles.videoGrid}>
                    {videos.interviews.length > 0 ? (
                        videos.interviews.map((video) => (
                            <div key={video.id} className={styles.videoCard}>
                                <div className={styles.videoWrapper}>
                                    <iframe
                                        src={`https://www.youtube.com/embed/${video.videoId}`}
                                        title={video.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className={styles.videoIframe}
                                    ></iframe>
                                </div>
                                <h3 className={styles.videoTitle}>{video.title}</h3>
                            </div>
                        ))
                    ) : (
                        <p className={styles.noVideos}>No interview videos available yet.</p>
                    )}
                </div>
            </section>
        </div>
    )
}

export default TradeDetail
