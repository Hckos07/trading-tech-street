import { Benefits, Community, FinalCTA, Footer, Header, Hero, Intro } from '@/components/home-sections'
import { ConceptStrip } from '@/components/market-visuals'

export default function Page() {
  return <><Header /><main className="page-enter"><Hero /><ConceptStrip /><Intro /><Benefits /><Community /><FinalCTA /></main><Footer /></>
}
