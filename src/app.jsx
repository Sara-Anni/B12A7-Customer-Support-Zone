
import './app.css'
import Banner from './components/banner';
import Navbar from './components/navbar';

export function App() {
  

  return (
    <>
    <div className="bg-white min-h-screen" data-theme="light">
      <Navbar></Navbar>
      <Banner></Banner>
    </div>
     
    </>
  )
}


