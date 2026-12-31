export type TextLine = {
    text: string
    color?: 'purple' | 'green' | 'amber' | 'blue' | 'red'
}

export type TableRow = {
    key: string
    value: string 
    keyColor?: 'purple' | 'green' | 'amber' | 'blue' 
}

export type CommandResult = 
    | {type: 'text';    lines: TextLine[] }
    | {type: 'table';    rows: TableRow[] }
    | {type: 'error';    message: string }
    | {type: 'clear' }
    | {type: 'download';    url: string;    lines: TextLine[] }
    | {type: 'projects' }

export type LLMResult = {
    type: 'llm'
    content: string
    streaming: boolean
}

export type AnyResult = CommandResult | LLMResult 

export type OutputEntry = {
    id: number 
    input: string 
    result: AnyResult 
}

const INFO = {
  name: 'Yash Dhankhar',
  role: 'AI Engineer • Data Analytics • Full-Stack Developer',
  location: 'New Delhi, India',
  email: 'yash.dhankhar06@gmail.com',
  github: 'https://github.com/OnlineBunker',
  linkedin: 'https://linkedin.com/in/yash-d-dhankhar',
  status: 'Open to internships, freelance projects, and collaborations',
}

const COMMANDS: Record<string, () => CommandResult> = {
    help: () => ({
        type: 'table',
        rows: [
            { key: 'whoami',            value: 'about-me',                          keyColor: 'purple'},
            { key: 'skills',            value: 'my tech stack',                     keyColor: 'purple'},
            { key: 'experience',        value: 'my work history',                   keyColor: 'purple'},
            { key: 'projects',          value: 'view my projects',                  keyColor: 'purple'},
            { key: 'contact',           value: 'how to reach me',                   keyColor: 'purple'},
            { key: 'download resume',   value: 'download my CV',                    keyColor: 'purple'},
            { key: 'clear',             value: 'clear the screen (ctrl+k too)',     keyColor: 'purple'},
            { key: '[anything else',    value: 'Groq AI answers as me',             keyColor: 'purple'}
        ]
    }),

    whoami: () => ({
        type: 'text',
        lines: [
            {text: `Hi, I'm ${INFO.name} - ${INFO.role} all in one.` },
            {text: `Based in ${INFO.location}.`, color: 'blue' },
            {text: `${INFO.status}.`, color:'green'}
        ]
    }),

    skills: () => ({
        type: 'table',
        rows: [
            { key: 'Languages',     value: 'Python · JavaScript · TypeScript',},
            { key: 'Frontend',      value: 'React.js · Next.js · HTML · CSS · Tailwind CSS',},
            { key: 'Backend',       value: 'Node.js · Express.js · FastAPI · REST APIs',},
            { key: 'AI / GenAI',    value:'LangChain · LangGraph · Gemini API · Groq · RAG Pipelines · Prompt Engineering · Vector Embeddings',},
            { key: 'Data & ML',     value:'Pandas · NumPy · Scikit-learn · Plotly · Logistic Regression · Decision Trees · EDA · Data Visualization',},
            { key: 'Databases',     value: 'ChromaDB · FAISS · MongoDB',},
            { key: 'Tools',         value:'Git · GitHub · Vercel · Render · Streamlit · Streamlit Cloud',},
        ],
    }),

    experience: () => ({
        type: 'table',
        rows: [
            { key: 'April 2026 – now',  value: 'Building AI, analytics, and full-stack applications',                           keyColor: 'amber' },
            { key: 'December 2025 – January 2026', value: 'Embedded Systems & Data Analyst Intern · Rishihood University',      keyColor: 'amber' },
            { key: 'August 2025 – March 2026', value: 'Operations Executive · AIRIS Club, Rishihood University',                keyColor: 'amber' },
        ],
    }),

    contact: () => ({
        type: 'table',
        rows: [
            { key: 'email',     value: INFO.email,      keyColor: 'purple' },
            { key: 'github',    value: INFO.github,     keyColor: 'purple' },
            { key: 'linkedin',  value: INFO.linkedin,   keyColor: 'purple' },
        ]
    }),

    'download resume': () => ({
        type: 'download',
        url: '/resume.pdf',
        lines: [{ text: 'Downloading resume.pdf ...',   color: 'green'}],
    }),

}

COMMANDS['ls']      = COMMANDS['help']
COMMANDS['man']     = COMMANDS['help']
COMMANDS['about']   = COMMANDS['whoami']
COMMANDS['info']    = COMMANDS['whoami']
COMMANDS['stack']   = COMMANDS['skills']
COMMANDS['tech']    = COMMANDS['skills']
COMMANDS['history'] = COMMANDS['experience']
COMMANDS['jobs']    = COMMANDS['experience']
COMMANDS['socials'] = COMMANDS['contact']

export function parseCommand(raw: string): CommandResult | null {
    const input = raw.trim().toLowerCase()

    if (input == 'clear')       return { type: 'clear' }
    if (input == 'projects')    return { type: 'projects' }

    if (input == 'exit' || input == 'quit') {
        return {
            type: 'text',
            lines: [{ text: "Nice try. There's no exit from here.", color: 'amber' }],
        }
    }

    const handler = COMMANDS[input]
    if (handler) return handler()

    return null
}