import styles from './Layout.module.css'

export default function Layout({ children }) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.emoji}>🐱</span>
          댄싱 캣
          <span className={styles.emoji}>🐱</span>
        </h1>
        <p className={styles.subtitle}>춤추는 고양이를 만나보세요!</p>
      </header>

      <main className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <p>Made with ❤️ and React</p>
      </footer>
    </div>
  )
}
