import styles from './projects.module.css'
import projectsData from '../../lib/projects'
import Link from 'next/link'

type GithubRepo = {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  topics: string[]
  fork: boolean
  archived: boolean
}

async function getGithubRepos(): Promise<GithubRepo[]> {
  try {
    const res = await fetch(
      'https://api.github.com/users/OnlineBunker/repos?per_page=100&sort=updated',
      {
        next: { revalidate: 3600 },
        headers: { Accept: 'application/vnd.github+json' },
      }
    )
    if (!res.ok) return []
    const data = await res.json()
    return data
      .filter((r: GithubRepo) => !r.fork && !r.archived)
      .sort((a: GithubRepo, b: GithubRepo) => b.stargazers_count - a.stargazers_count)
  } catch {
    return []
  }
}

const LANG_COLORS: Record<string, string> = {
  TypeScript:  '#3178c6',
  JavaScript:  '#f7df1e',
  Python:      '#3572A5',
  HTML:        '#e34c26',
  CSS:         '#563d7c',
  Rust:        '#dea584',
  Go:          '#00ADD8',
}

export default async function ProjectsPage() {
  const githubRepos = await getGithubRepos()
  const totalStars  = githubRepos.reduce((sum, r) => sum + r.stargazers_count, 0)
  const topLanguages = [...new Set(
    githubRepos.map(r => r.language).filter(Boolean)
  )].slice(0, 5) as string[]

  return (
    <div className={styles.page}>

      {/* ── Nav ──────────────────────────────────────────────── */}
      <header className={styles.nav}>
        <div className={styles.navBrand}>
          <div className={styles.navAvatar}>Y</div>
          <div>
            <div className={styles.navName}>Yash Dhankhar</div>
            <div className={styles.navSub}>CS & AI · Builder</div>
          </div>
        </div>
        <nav className={styles.navLinks}>
          <a href="#about"    className={styles.navLink}>About</a>
          <a href="#projects" className={styles.navLink}>Projects</a>
          <a href="#github"   className={styles.navLink}>GitHub</a>
          <a href="#skills"   className={styles.navLink}>Skills</a>
          <a href="#contact"  className={styles.navLink}>Contact</a>
        </nav>
        <Link href="/" className={styles.navTerminal}>
          &gt;_ terminal
        </Link>
      </header>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className={styles.hero} id="about">

        {/* Background grid decoration */}
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.heroBgGrid} />
          <div className={styles.heroBgGlow1} />
          <div className={styles.heroBgGlow2} />
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroLeft}>
            <div className={styles.heroTag}>
              <span className={styles.heroTagDot} />
              Available for internships & collaborations
            </div>

            <h1 className={styles.heroTitle}>
              Hi, I'm{' '}
              <span className={styles.gradientText}>Yash Dhankhar</span>
            </h1>

            <div className={styles.heroRoles}>
              <span className={styles.roleChip} style={{ borderColor: '#7c6af7', color: '#7c6af7' }}>GenAI Engineer</span>
              <span className={styles.roleChip} style={{ borderColor: '#41d99c', color: '#41d99c' }}>Full-Stack Dev</span>
              <span className={styles.roleChip} style={{ borderColor: '#f7c948', color: '#f7c948' }}>Data Enthusiast</span>
            </div>

            <p className={styles.heroBody}>
              19-year-old CS & AI student at Newton School of Technology, Rishihood University.
              I build RAG systems, agentic AI pipelines, full-stack products, and data
              visualizations — things that are actually useful, not just demos.
              Currently exploring the intersection of LLMs and real-world applications.
            </p>

            <div className={styles.heroStats}>
              <div className={styles.heroStat}>
                <span className={styles.heroStatNum}>{githubRepos.length}</span>
                <span className={styles.heroStatLabel}>Public Repos</span>
              </div>
              <div className={styles.heroStatDivider} />
              <div className={styles.heroStat}>
                <span className={styles.heroStatNum}>{totalStars}</span>
                <span className={styles.heroStatLabel}>GitHub Stars</span>
              </div>
              <div className={styles.heroStatDivider} />
              <div className={styles.heroStat}>
                <span className={styles.heroStatNum}>{projectsData.length}</span>
                <span className={styles.heroStatLabel}>Featured Projects</span>
              </div>
            </div>

            <div className={styles.heroActions}>
              <a href="mailto:yash.dhankhar06@gmail.com" className={styles.btnPrimary}>
                Hire Me →
              </a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className={styles.btnSecondary}>
                Resume ↗
              </a>
              <a href="https://github.com/OnlineBunker" target="_blank" rel="noreferrer" className={styles.btnGhost}>
                GitHub
              </a>
            </div>
          </div>

          {/* Info card */}
          <div className={styles.heroRight}>
            <div className={styles.infoCard}>
              <div className={styles.infoCardHeader}>
                <div className={styles.infoCardDots}>
                  <span style={{ background: '#ff5f57' }} />
                  <span style={{ background: '#febc2e' }} />
                  <span style={{ background: '#28c840' }} />
                </div>
                <span className={styles.infoCardTitle}>yash.config.ts</span>
              </div>
              <div className={styles.infoCardBody}>
                <div className={styles.codeLine}>
                  <span className={styles.codeKey}>name</span>
                  <span className={styles.codePunct}>:</span>
                  <span className={styles.codeStr}>"Yash Dhankhar"</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.codeKey}>age</span>
                  <span className={styles.codePunct}>:</span>
                  <span className={styles.codeNum}>19</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.codeKey}>location</span>
                  <span className={styles.codePunct}>:</span>
                  <span className={styles.codeStr}>"New Delhi, India"</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.codeKey}>university</span>
                  <span className={styles.codePunct}>:</span>
                  <span className={styles.codeStr}>"NST, Rishihood"</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.codeKey}>degree</span>
                  <span className={styles.codePunct}>:</span>
                  <span className={styles.codeStr}>"B.Tech CS & AI"</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.codeKey}>focus</span>
                  <span className={styles.codePunct}>:</span>
                  <span className={styles.codeArr}>["GenAI", "Data", "Backend"]</span>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.codeKey}>status</span>
                  <span className={styles.codePunct}>:</span>
                  <span className={styles.codeGreen}>"open to work ✓"</span>
                </div>
              </div>
            </div>

            {/* Top languages from GitHub */}
            <div className={styles.langCard}>
              <div className={styles.langCardTitle}>Top Languages on GitHub</div>
              <div className={styles.langList}>
                {topLanguages.map(lang => (
                  <div key={lang} className={styles.langRow}>
                    <span
                      className={styles.langDot}
                      style={{ background: LANG_COLORS[lang] ?? '#7c6af7' }}
                    />
                    <span className={styles.langName}>{lang}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Projects ─────────────────────────────────── */}
      <section className={styles.section} id="projects">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionNum}>01</div>
          <div>
            <h2 className={styles.sectionTitle}>Featured Projects</h2>
            <p className={styles.sectionSub}>things I've built and shipped</p>
          </div>
        </div>

        <div className={styles.featuredGrid}>
          {projectsData.map((project, i) => (
            <div
              key={project.name}
              className={`${styles.featuredCard} ${i === 0 ? styles.featuredCardWide : ''}`}
            >
              <div className={styles.featuredCardGlow} aria-hidden="true" />
              <div className={styles.featuredTop}>
                <span className={styles.featuredIcon}>📁</span>
                <div className={styles.featuredLinks}>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className={styles.featuredLinkPurple}>
                      GitHub →
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer" className={styles.featuredLinkGreen}>
                      Live ↗
                    </a>
                  )}
                </div>
              </div>
              <h3 className={styles.featuredName}>{project.name}</h3>
              <p className={styles.featuredDesc}>{project.description}</p>
              <div className={styles.featuredStack}>
                {project.stack.map(tag => (
                  <span key={tag} className={styles.stackTag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── GitHub Repos ──────────────────────────────────────── */}
      <section className={styles.section} id="github">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionNum}>02</div>
          <div>
            <h2 className={styles.sectionTitle}>GitHub Repositories</h2>
            <p className={styles.sectionSub}>
              {githubRepos.length} public repos · sorted by stars
            </p>
          </div>
        </div>

        <div className={styles.repoGrid}>
          {githubRepos.map(repo => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className={styles.repoCard}
            >
              <div className={styles.repoTop}>
                <span className={styles.repoName}>{repo.name}</span>
                {repo.stargazers_count > 0 && (
                  <span className={styles.repoStars}>★ {repo.stargazers_count}</span>
                )}
              </div>

              <p className={styles.repoDesc}>
                {repo.description ?? 'No description provided.'}
              </p>

              <div className={styles.repoBottom}>
                {repo.language && (
                  <div className={styles.repoLang}>
                    <span
                      className={styles.repoLangDot}
                      style={{ background: LANG_COLORS[repo.language] ?? '#7c6af7' }}
                    />
                    <span>{repo.language}</span>
                  </div>
                )}

                {repo.forks_count > 0 && (
                  <span className={styles.repoForks}>⑂ {repo.forks_count}</span>
                )}

                {repo.topics?.slice(0, 2).map(topic => (
                  <span key={topic} className={styles.repoTopic}>
                    {topic}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── Skills ────────────────────────────────────────────── */}
      <section className={styles.section} id="skills">
        <div className={styles.sectionHeader}>
          <div className={styles.sectionNum}>03</div>
          <div>
            <h2 className={styles.sectionTitle}>Skills & Stack</h2>
            <p className={styles.sectionSub}>what I work with every day</p>
          </div>
        </div>

        <div className={styles.skillsGrid}>
          {[
            {
              label: 'Languages',
              color: '#7c6af7',
              items: ['Python', 'TypeScript', 'JavaScript'],
            },
            {
              label: 'Frontend',
              color: '#41d99c',
              items: ['React.js', 'Next.js', 'Tailwind CSS', 'Streamlit'],
            },
            {
              label: 'Backend',
              color: '#f7c948',
              items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
            },
            {
              label: 'AI & GenAI',
              color: '#ff6b8a',
              items: ['LangChain', 'LangGraph', 'Groq', 'Gemini API', 'RAG', 'Embeddings', 'Prompt Engineering'],
            },
            {
              label: 'Data & ML',
              color: '#5eaeff',
              items: ['Pandas', 'NumPy', 'Plotly', 'Scikit-learn', 'EDA', 'Logistic Regression', 'Decision Trees'],
            },
            {
              label: 'Tools & Infra',
              color: '#f7c948',
              items: ['Git', 'GitHub', 'Docker', 'Vercel', 'Vector DBs', 'Semantic Search'],
            },
          ].map(group => (
            <div key={group.label} className={styles.skillCard}>
              <div
                className={styles.skillCardAccent}
                style={{ background: group.color }}
              />
              <div className={styles.skillCardLabel} style={{ color: group.color }}>
                {group.label}
              </div>
              <div className={styles.skillCardItems}>
                {group.items.map(item => (
                  <span key={item} className={styles.skillItem}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Contact ───────────────────────────────────────────── */}
      <section className={styles.contactSection} id="contact">
        <div className={styles.contactGlow} aria-hidden="true" />
        <h2 className={styles.contactTitle}>Let's build something.</h2>
        <p className={styles.contactSub}>
          I'm actively looking for internships, freelance projects, and startup
          collaborations. If you're building something interesting — reach out.
        </p>
        <div className={styles.contactActions}>
          <a href="mailto:yash.dhankhar06@gmail.com" className={styles.btnPrimary}>
            Email me →
          </a>
          <a
            href="https://linkedin.com/in/yash-d-dhankhar"
            target="_blank"
            rel="noreferrer"
            className={styles.btnSecondary}
          >
            LinkedIn ↗
          </a>
        </div>
        <div className={styles.contactLinks}>
          <a href="https://github.com/OnlineBunker" target="_blank" rel="noreferrer" className={styles.contactLink}>
            github.com/OnlineBunker
          </a>
          <span className={styles.contactDivider}>·</span>
          <a href="mailto:yash.dhankhar06@gmail.com" className={styles.contactLink}>
            yash.dhankhar06@gmail.com
          </a>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <span className={styles.footerText}>
          built by Yash Dhankhar · Next.js + Groq
        </span>
        <Link href="/" className={styles.footerTerminal}>
          &gt;_ switch to terminal
        </Link>
      </footer>

    </div>
  )
}