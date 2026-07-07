import Banner from './Banner'
import FeatureList from './FeatureList'
import HeroContent from './HeroContent'

export default function Hero() {
  return (
    <div className="h-full flex-1">
      <Banner>
        <HeroContent />
        <FeatureList />
      </Banner>
    </div>
  )
}
