import { useState } from "react"
import "./country.css"
const Country = ({element, handleVisitedCountries, handleVisitedFlag}) => {

  const [visited, setVisited] = useState(false)
    const handleVisited = ()=>{
    setVisited(!visited)
    handleVisitedCountries(element)
    }
  return (
    <div className={`border ${visited && "country-visited"}`}>
    <img src={element.flags.flags.png} alt={element.flags.flags.alt} />
     <h3>name: {element.name.common}</h3>
     <p>Population: {element.population.population}</p>
     <p>Area: {element.area.area} {element.area.area > 300000 ? "BIG COUNTRY" : "small country"}</p>
     <div className="btn">
      <button onClick={handleVisited}>{
       visited ? "visited" : "not visited"
      }</button>
      <button onClick={() => handleVisitedFlag(element.flags.flags.png)}>Add Visited Country</button>
     </div>
    </div>
  )
}

export default Country
