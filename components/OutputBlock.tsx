import Projects from './Projects'
import styles from './OutputBlock.module.css'
import type { OutputEntry } from '../lib/commands'

function colorClass(color?: string): string {
    const map: Record<string, string> = {
        purple: styles.purple,
        green: styles.green,
        amber: styles.amber,
        blue: styles.blue,
        red: styles.red,
    }
    return color ? (map[color] ?? '') : ''
}

export default function OutputBlock({ entry }: {entry: OutputEntry }) {
    const { input, result } = entry 

    const renderResult = () => {
        switch (result.type) {
            case 'text':
                return (
                    <div>
                        {result.lines.map((line, i) => (
                            <div key={i} className={`${styles.line} ${colorClass(line.color)}`}>
                                {line.text}
                            </div>
                        ))}
                    </div>
                )
            
            case 'table':
                return (
                    <div className={styles.table}>
                        {result.rows.map((row, i) => (
                            <div key={i} className={styles.tableRow}>
                                <span className={`${styles.tableKey} ${colorClass(row.keyColor)}`}>
                                    {row.key}
                                </span>
                                <span className={styles.tableVal}>{row.value}</span>
                            </div>
                        ))}
                    </div>
                )
            
            case 'download':
                return (
                    <div>
                        {result.lines.map((line, i) => (
                            <div key={i} className={`${styles.line} ${colorClass(line.color)}`}>
                                {line.text}
                            </div>
                        ))}
                    </div>
                )
            
            case 'projects':
                return <Projects />
            
            case 'error':
                return (
                    <div className={`${styles.line} ${styles.red}`}>
                        bash: {result.message}: command not found
                    </div>
                )
            
            case 'llm':
                return (
                    <div className={styles.llmBlock}>
                        <div className={styles.llmBadge}>
                            <span className={styles.llmDot}>◆</span>
                            <span>groq · responding as yash</span>
                        </div>
                        <div className={styles.llmContent}>
                            {result.content
                                ? result.content
                                : <span className={styles.thinking}>▌ thinking...</span>
                            }
                            {result.streaming && result.content && (
                                <span className={styles.streamCursor} />
                            )}
                        </div>
                    </div>
                )
            
            default:
                return null 
        }
    }

    return (
        <div className={styles.block}>
        {/* The command the user typed */}
        <div className={styles.promptRow}>
            <span className={styles.user}>visitor</span>
            <span className={styles.at}>@</span>
            <span className={styles.dir}>portfolio</span>
            <span className={styles.sym}>:~$</span>
            <span className={styles.cmd}>{input}</span>
        </div>

        {/* The result */}
        <div className={styles.result}>
            {renderResult()}
        </div>
        </div>
    )
}