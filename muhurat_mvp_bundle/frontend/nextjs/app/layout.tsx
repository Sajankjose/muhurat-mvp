export default function RootLayout({children}:{children:React.ReactNode}){
  return (
    <html lang="en">
      <body className="min-h-screen diyaa">{children}</body>
    </html>
  )
}