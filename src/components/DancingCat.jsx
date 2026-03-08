import catSvg from '../assets/images/cat.svg'
import styles from './DancingCat.module.css'

export default function DancingCat({ isPlaying, speed }) {
  const animationStyle = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    animationDuration: `${2 / speed}s`,
  }

  return (
    <div className={styles.stage}>
      {/* Music notes */}
      {isPlaying && (
        <div className={styles.notes}>
          <span className={styles.note} style={{ '--delay': '0s' }}>♪</span>
          <span className={styles.note} style={{ '--delay': '0.4s' }}>♫</span>
          <span className={styles.note} style={{ '--delay': '0.8s' }}>♩</span>
          <span className={styles.note} style={{ '--delay': '1.2s' }}>♬</span>
        </div>
      )}

      {/* Dancing cat container */}
      <div
        className={styles.catWrapper}
        style={animationStyle}
        aria-label="Dancing cat"
        role="img"
      >
        <img
          src={catSvg}
          alt="Dancing cat"
          className={styles.catImage}
        />
      </div>

      {/* Floor sparkles */}
      {isPlaying && (
        <div className={styles.sparkles}>
          <span className={styles.sparkle} style={{ '--delay': '0s', '--x': '20%' }}>✦</span>
          <span className={styles.sparkle} style={{ '--delay': '0.5s', '--x': '50%' }}>✧</span>
          <span className={styles.sparkle} style={{ '--delay': '1s', '--x': '80%' }}>✦</span>
        </div>
      )}
    </div>
  )
}
