import styles from './AnimationControls.module.css'

export default function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div className={styles.controls} role="group" aria-label="애니메이션 컨트롤">
      {/* Play/Pause button */}
      <button
        className={`${styles.playBtn} ${isPlaying ? styles.playing : ''}`}
        onClick={onToggle}
        aria-label={isPlaying ? '정지' : '재생'}
        title={isPlaying ? '정지 (Space)' : '재생 (Space)'}
      >
        <span className={styles.btnIcon}>{isPlaying ? '⏸' : '▶'}</span>
        <span className={styles.btnText}>{isPlaying ? '정지' : '재생'}</span>
      </button>

      {/* Speed control */}
      <div className={styles.speedControl}>
        <span className={styles.speedLabel}>속도</span>
        <div className={styles.speedBtns}>
          {[0.5, 1, 1.5, 2].map((s) => (
            <button
              key={s}
              className={`${styles.speedBtn} ${speed === s ? styles.active : ''}`}
              onClick={() => onSpeedChange(s)}
              aria-label={`속도 ${s}x`}
              aria-pressed={speed === s}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
