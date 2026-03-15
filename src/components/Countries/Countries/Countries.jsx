import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'


const Countries = ({countriesPromise}) => {
    const countriesData = use(countriesPromise)
    const countries = countriesData.countries
    const [visitedCountries , setVisitedCountries] = useState([])
    const [VisitedFlag ,   setVisitedFlags]= useState([])

    const handleVisitedCountries = (country)=> {
        // 
        const newVisitedCountries= [...visitedCountries,country]
        setVisitedCountries(newVisitedCountries)
    }


    const handleVisitedFlag= (flag)=>{
        const flagVisited = [...VisitedFlag, flag]
        setVisitedFlags(flagVisited)
    }

    // console.log(countries)
    return (
        <div >
            <h1>In the countries : {countries.length}</h1>
            <h3>Total Country Visited : {visitedCountries.length} </h3>
            <h4>Visited Flag : {VisitedFlag.length}</h4>

            <ol>
                {
                    visitedCountries.map(country => <li key={country.cca3}>{country.name.common}</li>)
                }
            </ol>

            <div className='visited-country-flag'>
                {
                    VisitedFlag.map(flag => <img  src={flag} alt={flag.alt} /> )
                }
            </div>
           


            {/* MAp korbo for country pawar jonno */}

           <div className='countires' >
             {
                countries.map( country => <Country 
                    
                    key={country.cca3.cca3}
                    
                    country = {country}

                    handleVisitedCountries = {handleVisitedCountries}

                    handleVisitedFlag ={handleVisitedFlag}
                    
                    
                    
                    
                    ></Country> )
            }
           </div>
        </div>
    );
};

export default Countries;<h1>In the countries</h1>