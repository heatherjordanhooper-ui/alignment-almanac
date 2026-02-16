export const metadata = {
  title: 'The Alignment Almanac',
  description: 'Test how your ideas will land culturally before you launch them',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
