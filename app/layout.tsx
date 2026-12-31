import type { Metadata } from 'next'
import './global.css' 

export const metadata: Metadata = {
    title: 'Yash - Portfolio',
    description: 'AI Engineer and Full stack developer from New Delhi, India'
}

export default function RootLayout({ children }: { children: React.ReactNode}) {
    return (
        <html lang='eng'>
            <body>{children}</body>
        </html>
    )
} 