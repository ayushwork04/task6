import FoldStage from '../components/sections/home/FoldStage.jsx'
import StackStage from '../components/sections/home/StackStage.jsx'

export default function HomePage() {
  return (
    <div data-page-id="home">
      <StackStage />
      <FoldStage />
    </div>
  )
}
