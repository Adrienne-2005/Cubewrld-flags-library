import './components/data/flags'
import FlagCard from './components/FlagCard.jsx';
import countries from './components/data/flags.js';

export default function App() {
  return (
    <>  
      
      <main className="flag-container">
        {countries
          .map(country => (
              <FlagCard
                  key={country.id}
                  name={country.name}
                  svg={country.svg}
              />
          ))
        }
      </main>
    </>
  )
}