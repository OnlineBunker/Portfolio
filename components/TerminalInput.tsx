'use client'
import { useState, forwardRef} from 'react'
import styles from './TerminalInput.module.css'

type Props = {
    history: string[]
    onSubmit: (value: string) => void
}

const TerminalInput = forwardRef<HTMLInputElement, Props>(
    function TerminalInput({ history, onSubmit }, ref) {
        const [value, setValue]                 = useState('')
        const [historyIndex, setHistoryIndex]   = useState(-1)

        const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {

            if (e.key == 'Enter') {
                if (!value.trim()) return 
                onSubmit(value)
                setValue('')
                setHistoryIndex(-1)
                return 
            }

            if (e.key === 'ArrowUp') {
                e.preventDefault()   
                const next = Math.min(historyIndex + 1, history.length - 1)
                if (history.length === 0) return
                setHistoryIndex(next)
                setValue(history[history.length - 1 - next])
                return
            }

            if (e.key === 'ArrowDown') {
                e.preventDefault()
                const next = historyIndex - 1
                if (next < 0) {
                setHistoryIndex(-1)
                setValue('')
                return
                }
                setHistoryIndex(next)
                setValue(history[history.length - 1 - next])
                return
            }
        }

        return (
            <div className={styles.row}>
                <span className={styles.user}>visitor</span>
                <span className={styles.at}>@</span>
                <span className={styles.dir}>portfolio</span>
                <span className={styles.sym}>:~$</span>

                <div className={styles.inputWrapper}>
                    <input
                        ref={ref}
                        className={styles.input}
                        value={value}
                        onChange={e => { setValue(e.target.value); setHistoryIndex(-1) }}
                        onKeyDown={handleKeyDown}
                        spellCheck={false}
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                        aria-label="Terminal input"
                    />
                    <span className={styles.cursor} aria-hidden="true" />
                </div>
            </div>
        )
    }
)

export default TerminalInput