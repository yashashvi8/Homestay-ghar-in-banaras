import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Rooms from './components/Room/Room'
import Gallery from './components/Gallery/Gallery';

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Gallery/>
      </main>
    </div>
  )
}

export default App