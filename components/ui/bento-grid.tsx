import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

export const BentoGrid = ({ className, children }: { className?: string; children?: ReactNode }) => <div className={cn('grid gap-4 md:grid-cols-3', className)}>{children}</div>

export const BentoGridItem = ({ className, title, description, header, icon }: { className?: string; title?: ReactNode; description?: ReactNode; header?: ReactNode; icon?: ReactNode }) => <article className={cn('group/bento flex flex-col justify-between gap-8 rounded-sm border border-border bg-card p-7 transition duration-300 hover:border-primary/60 hover:bg-secondary', className)}>{header}<div className="flex flex-col gap-4"><div className="text-primary">{icon}</div><h3 className="text-xl font-medium text-foreground">{title}</h3><p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p></div></article>
