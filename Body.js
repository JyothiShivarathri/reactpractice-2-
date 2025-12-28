
import { useEffect, useState } from "react"
import restcardData from "../util/constants"
import RestaurantCard from "./RestaurantCard"

const Body = () => {
    const[restaurants,setRestaurants]=useState([]);
    useEffect(()=>{
    fetchRestaurants();
},[])
const fetchRestaurants=async()=>{
     try {
    const res = await fetch("http://localhost:5000/get-restaurants");
    const data = await res.json();
    console.log(res);
    setRestaurants(data)
  } catch (err) {
    console.log("Fetch failed:", err);
  }
}
    return (
        <div className="Body">
            <div className="search">Search</div>
            <div className="res-container">
                {
                    restaurants.map(restObj=>
                             <RestaurantCard key={restObj.id} restObj={restObj} />
                    )
                } 
            </div>
        </div>
    )
}
export default Body