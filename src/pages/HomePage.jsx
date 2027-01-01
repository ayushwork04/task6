import BoxSection from '../components/sections/home/BoxSection.jsx'
import FoldStage from '../components/sections/home/FoldStage.jsx'
import MenuSection from '../components/sections/home/MenuSection.jsx'
import QuestionsSection from '../components/sections/home/QuestionsSection.jsx'
import StackStage from '../components/sections/home/StackStage.jsx'
import StepsSection from '../components/sections/home/StepsSection.jsx'
import VisitSection from '../components/sections/home/VisitSection.jsx'

export default function HomePage() {
  return (
    <div data-page-id="home">
      <StackStage />
      <FoldStage />
      {/* From here on the page scrolls normally and the header gets a backdrop. */}
      <span data-story-end="" />
      <MenuSection />
      <StepsSection />
      <BoxSection />
      <VisitSection />
      <QuestionsSection />
    </div>
  )
}
