export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="text-xl font-bold text-gradient">daoNexus</span>
        </div>
        
        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#apps" className="text-muted-foreground hover:text-foreground transition-colors">
            应用中心
          </a>
          <a 
            href="https://github.com/daoApps" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            GitHub
          </a>
        </nav>
        
        {/* Status */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success/10 text-success text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            运行中
          </span>
        </div>
      </div>
    </header>
  )
}
