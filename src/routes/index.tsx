import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import styles from './index.module.css'

export const Route = createFileRoute('/')({
  component: IndexComponent,
})

function IndexComponent() {
  const [message, setMessage] = useState<string>('Loading...')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isActive = true

    async function loadMessage() {
      try {
        const response = await fetch('/api/hello')
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`)
        }
        const text = await response.text()
        if (isActive) {
          setMessage(text)
        }
      } catch (err) {
        if (isActive) {
          setError(err instanceof Error ? err.message : 'Unknown error')
        }
      }
    }

    loadMessage()

    return () => {
      isActive = false
    }
  }, [])

  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>Hello World</h1>
      <p className={styles.subtitle}>
        Your TanStack Start app is running with a shared root layout.
      </p>
      <p className={styles.apiResponse}>
        API says: {error ? `Error: ${error}` : message}
      </p>
    </section>
  )
}
