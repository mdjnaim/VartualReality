import Navbar from './components/navbar'
import Herosection from './components/herosection'
import FeatureSection from './components/featuresection'
import WorkFlow from './components/workflow'
import Price from './components/price'
import Testimonial from './components/testimonial'
import Footer from './components/footer'

function App() {

  return (
   <div>
   <Navbar />
   <div className="max-w-7xl mx-auto pt-20 px-6"><Herosection /></div> 
   <FeatureSection />
   <WorkFlow />
   <Price />
   <Testimonial />
   <Footer />
   </div>
   
  )
}

export default App
