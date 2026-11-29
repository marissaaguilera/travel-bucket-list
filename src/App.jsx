import './App.css'
import DestinationCard from './DestinationCard.jsx'

const destination = {
    id: "buenos_aires_argentina",
    name: "Buenos Aires",
    country: "Argentina",
    visited: false
};

const destinations = [];
destinations.push(destination);
destinations.push({id: "medellin_colombia", name: "Medellin", country: "Colombia", visited: true});
destinations.push({id: "santiago_chile", name: "Santiago", country: "Chile", visited: false});

function App() {

  return (
    <>
      <section id="center">
        <div>
          <h1>Travel Bucket List</h1>
          <ul className="destination-list">
            {destinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
              ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default App
