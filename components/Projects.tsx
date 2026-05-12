'use client'
import { useState } from 'react'
import projects, { type Project } from '../lib/projects'
import styles from './Projects.module.css'
 
export default function Projects() {
    const [ expanded, setExpanded ] = useState<number | null>(null)

    const toggle = (index: number) => {
        setExpanded(prev => (prev == index ? null : index))
    }

    return (
        <>
            <div className={styles.wrapper}>

                <div className={styles.header}>
                    <span className={styles.user}>yash</span>
                    <span className={styles.at}>@</span>
                    <span className={styles.dir}>portfolio</span>
                    <span className={styles.sym}>~/projects$</span>
                    <span className={styles.cmd}> ls -la</span>
                </div>
            </div>

            <div className={styles.subheader}>
                {projects.length} items · click any row to expand 
            </div>

            <div className={styles.colHeader}>
                <span>permissions</span>
                <span>name</span>
                <span>stack</span>
                <span>links</span>
            </div>

            {projects.map((project: Project, index: number) => (
                <div key={project.name}>

                {/* The row you click */}
                <div
                    className={`${styles.row} ${expanded === index ? styles.rowActive : ''}`}
                    onClick={() => toggle(index)}
                >
                    <span className={styles.perms}>drwxr-xr-x</span>

                    <span className={styles.name}>
                    <span className={styles.folderIcon}>📁</span>
                    {project.name}
                    </span>

                    <div className={styles.stack}>
                    {project.stack.map(tag => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                    </div>

                    <span className={styles.viewHint}>
                    {expanded === index ? '[close ↑]' : '[view →]'}
                    </span>
                </div>

                {/* Expanded detail panel */}
                {expanded === index && (
                    <div className={styles.detail}>
                    <p className={styles.desc}>{project.description}</p>
                    <div className={styles.links}>
                        <a href={project.github} target="_blank" rel="noreferrer" className={styles.link}>
                        github →
                        </a>
                        {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer" className={styles.link}>
                            live demo →
                        </a>
                        )}
                    </div>
                    </div>
                )}

                </div>
      ))}
        </>
    )
}