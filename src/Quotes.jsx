import { useState } from "react";
import {useEffect}  from "react"

function Quotes(){

    const[quotes, setQuotes]=useState([]);
   useEffect(()=> {
    fetch("https://dummyjson.com/quotes")
    .then(res => res.json())
    .then(data => {
        const first10= data.quotes.slice(0,10);
        setQuotes(first10);
    })

   },[]);

    return(
        <div>
            {quotes.map(value => <h3 key={value.id}>{value.id}: {value.quote}</h3>)}
        </div>
    )
}

export default Quotes