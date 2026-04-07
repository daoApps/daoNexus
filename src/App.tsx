import { Header } from '@/components/Header'
import { HeroSection } from '@/components/HeroSection'
import { CategorySection } from '@/components/CategorySection'
import { Footer } from '@/components/Footer'
import { appCategories, getAppsByCategory } from '@/data/apps'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <div id="apps" className="container mx-auto px-4 py-8">
          {appCategories.map(category => {
            const categoryApps = getAppsByCategory(category.id)
            if (categoryApps.length === 0) return null
            return (
              <CategorySection
                key={category.id}
                category={category}
                apps={categoryApps}
              />
            )
          })}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
