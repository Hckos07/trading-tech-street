import { Brokers, Community, FinalCTA, Footer, Header, Join, Membership, PageIntro, Safety } from '@/components/home-sections'

export default function CommunityPage() {
  return <><Header /><main className="page-enter inner-page"><PageIntro label="OUR COMMUNITY" title="Learn together. Grow with purpose." description="Explore a community built around thoughtful conversations and trading education." /><Community /><Membership /><Join /><Brokers /><Safety /><FinalCTA /></main><Footer /></>
}
