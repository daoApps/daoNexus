import type { AppCategoryConfig, AppConfig } from '@/types/app'
import { AppCard } from './AppCard'

interface CategorySectionProps {
  category: AppCategoryConfig
  apps: AppConfig[]
}

export function CategorySection({ category, apps }: CategorySectionProps) {
  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          {category.nameZh}
        </h2>
        <p className="text-muted-foreground">
          {category.description}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {apps.map((app, index) => (
          <AppCard key={app.id} app={app} index={index} />
        ))}
      </div>
    </section>
  )
}
