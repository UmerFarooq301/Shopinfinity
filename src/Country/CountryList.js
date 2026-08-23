import { useState, useEffect } from "react";

export default function useCountryList() {
  
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() =>{

    const countriesData = async () =>{
      try{
        const response = await fetch("https://restcountries.com/v3.1/all?fields=name");

        if(!response.ok){
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        if(Array.isArray(data)){
          const countryNames = data.map((country) => country.name.common)
          .filter(Boolean)
          .sort((a, b) => a.localeCompare(b))
          setCountries(countryNames);
        }
        else{
          throw new Error("Unexpedted API resposne format")
        }
      }
      catch(err){
        console.error("Error fetching countries:", err);
        setError(err.message);
      }
      finally {
        setLoading(false);
      }
      
    };
    countriesData();

  }, []);

  return { countries, loading, error };
}