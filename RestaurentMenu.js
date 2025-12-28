import { useEffect } from "react"
import { useParams } from "react-router";
const RestaurentMenu=()=>{
         const id=useParams();
    useEffect(()=>{
        fetchMenu();
    },[])
    const fetchMenu=async()=>{
        const data=await fetch(`/restaurents/${id}`)
        const res=await data.json();
        console.log(res,"res")
    }
    return(
        <div className="menu">
            <h1>Name of the Restaurant</h1>
            <h2>Menu</h2>
            <ul>
                <li>Mehfil</li>
                <li>McDonalds</li>
                <li>Sweet</li>
            </ul>
        </div>
    )
}
export default RestaurentMenu