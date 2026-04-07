export function HeroSection() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero opacity-50" />
      
      {/* Floating orbs */}
      <div className="absolute top-10 left-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      
      {/* Content */}
      <div className="relative container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          <span className="text-gradient">daoNexus</span>
          <br />
          <span className="text-foreground">应用枢纽中心</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          一站式访问所有 daoApps 应用，整合社区、效率工具、实用工具与系统管理
        </p>
        
        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-foreground">9</div>
            <div className="text-sm text-muted-foreground">应用集成</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-foreground">4</div>
            <div className="text-sm text-muted-foreground">功能分类</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-foreground">∞</div>
            <div className="text-sm text-muted-foreground">无限可能</div>
          </div>
        </div>
      </div>
    </section>
  )
}
