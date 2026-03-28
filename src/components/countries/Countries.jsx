import { use, useState } from "react";
import Country from "../country/Country";
import "./countries.css";
const Countries = ({ countriesPromise }) => {
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;

  const [visitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlag, setVisitedFlag] = useState([]);

  const handleVisitedCountries = (element) => {
    console.log("clicked", element);
    const newVisitedCountries = [...visitedCountries, element];
    setVisitedCountries(newVisitedCountries);
  };

  const handleVisitedFlag = (flag) =>{
    const newVisitedFlag = [...visitedFlag, flag];
    setVisitedFlag(newVisitedFlag);
  }
  return (
    <div>
      <h1>Total Countries {countries.length}</h1>
      <h2>Visited Countries : {visitedCountries.length}</h2>
      <h3>Total Visited Flags : {visitedFlag.length}</h3>
      <ol>
        {
          visitedCountries.map((element) => <li key={element.cca3.cca3}>{element.name.common}</li>)
        }
      </ol>
      <div className="visited-flag-container">
        {
          visitedFlag.map((element)=><img key={element} src={element} alt="flag" />)
        }
      </div>
      <div id="countries">
        {countries.map((element) => (
          <Country
            key={element.cca3.cca3}
            element={element}
            handleVisitedCountries={handleVisitedCountries}
            handleVisitedFlag = {handleVisitedFlag}
          />
        ))}
      </div>
    </div>
  );
};

export default Countries;
