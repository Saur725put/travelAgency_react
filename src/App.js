import './App.css';
import Navbar from './component/Navbar';
import Home from './component/Home';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faEarthAfrica, faLocationDot, faListCheck } from '@fortawesome/free-solid-svg-icons'
import TopSpots from './component/TopSpots';
import Offer from './component/Offer';
import Deals from './component/Deals';
import NewsLetter from './component/NewsLetter';
import Testimonial from './component/Testimonial';
import Footers from './component/Footers';

function App() {
  const HomeInputValue = [
    {
      url: <FontAwesomeIcon icon={faEarthAfrica} />,
      pHolder:"Place You Want To Visit"
    },
    {
      url: <FontAwesomeIcon icon={faLocationDot} />,
      pHolder:"Map"
    },
    {
      url:<FontAwesomeIcon icon={faListCheck} />,
      pHolder:"Package Type"
    }
  ]
  return (<div>
    <Navbar />
    <Home value={HomeInputValue}/>
    <TopSpots />
    <Offer />
    <Deals />
    <NewsLetter />
    <Testimonial />
    <Footers />
  </div>
  );
}

export default App;
