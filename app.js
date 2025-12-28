import ReactDOM from "react-dom/client"
import Header from "./components/Header"
import Body from "./components/Body"
import Error from "./components/Error"
import About from"./components/About"
import { createBrowserRouter,Outlet,RouterProvider } from "react-router-dom";
import Contact from "./components/Contact"
import RestaurentMenu from "./components/RestaurentMenu"


const AppLayout = () => {

    return <div id="app">
        <Header />
        <Outlet></Outlet>

    </div>
}
    const appRouter=createBrowserRouter([
        {
            path:'/',
            element:<AppLayout/>,
            children:[
                {
                    path:'/',
                    element:<Body/>
                },
                {
                  path:"/about",
                  element:<About/>
                },
                {
                    path:"/contact",
                    element:<Contact/>
                },
                {
                    path:"/resturent/:resId",
                    element:<RestaurentMenu/>
                }
            ],
            errorElement:<Error/>
        }
    ])
// const Header = () => {
//     return <div className="header">
//         <div className="logo-container">
//             <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbl6XJl1KiR1Q0yZXAeY-drftVYEdCw1NKGw&s" />
//         </div>
//         <div className="nav-items">
//             <ul>
//                 <li>Home</li>
//                 <li>About</li>
//                 <li>Contactus</li>
//                 <li>cart</li>
//             </ul>
//         </div>
//     </div>
// }
// const restcardData=[
//  {
// "id": "4138",
// "name": "Grand Hotel",
// "cloudinaryImageId": "FOOD_CATALOG/IMAGES/CMS/2025/1/10/11bab9a5-1cd7-4e69-b837-f7ec3150c493_80f7ff85-05a4-4f94-8525-bf9f2713fbce.jpg",
// "locality": "Banjara Hills",
// "areaName": "Abids",
// "costForTwo": "₹300 for two",
// "cuisines": [
// "Biryani",
// "Chinese",
// "Kebabs",
// "Tandoor"
// ],
// "avgRating": 4.3,
// "parentId": "4001",
// "avgRatingString": "4.3",
// "totalRatingsString": "337K+",
// "promoted": true,
// "adTrackingId": "cid=0ff66440-c09f-4af0-a1c7-02ed962a960d~p=0~adgrpid=0ff66440-c09f-4af0-a1c7-02ed962a960d#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=4138~plpr=COLLECTION~eid=dad410fd-e83d-4a04-9f0f-046db9bc6f69~srvts=1760450912987~collid=83639",
// "sla": {
// "deliveryTime": 34,
// "lastMileTravel": 2.8,
// "serviceability": "SERVICEABLE",
// "slaString": "30-35 mins",
// "lastMileTravelString": "2.8 km",
// "iconType": "ICON_TYPE_EMPTY"
// },
// "availability": {
// "nextCloseTime": "2025-10-15 01:00:00",
// "opened": true
// },
// "badges": {},
// "isOpen": true,
// "type": "F",
// "badgesV2": {
// "entityBadges": {
// "textBased": {},
// "imageBased": {},
// "textExtendedBadges": {}
// }
// },
// "aggregatedDiscountInfoV3": {
// "header": "30% OFF",
// "subHeader": "UPTO ₹75",
// "logoCtx": {
// "text": "BENEFITS"
// }
// },
// "orderabilityCommunication": {
// "title": {},
// "subTitle": {},
// "message": {},
// "customIcon": {},
// "commsStyling": {}
// },
// "differentiatedUi": {
// "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
// "differentiatedUiMediaDetails": {
// "mediaType": "ADS_MEDIA_ENUM_IMAGE",
// "lottie": {},
// "video": {}
// }
// },
// "reviewsSummary": {},
// "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
// "restaurantOfferPresentationInfo": {},
// "externalRatings": {
// "aggregatedRating": {
// "rating": "4.1",
// "ratingCount": "31K+"
// },
// "source": "GOOGLE",
// "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
// },
// "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
// "campaignId": "0ff66440-c09f-4af0-a1c7-02ed962a960d"
// },
// {
// "id": "13434",
// "name": "Cafe 555 & Aqeeq Restaurant",
// "cloudinaryImageId": "FOOD_CATALOG/IMAGES/CMS/2024/9/19/13269d05-5a85-4281-a769-f1c3177bf404_1441e7bd-e897-4200-88fe-10c90840abe6.jpg",
// "locality": "Masab Tank",
// "areaName": "Masab Tank",
// "costForTwo": "₹300 for two",
// "cuisines": [
// "Biryani",
// "Haleem"
// ],
// "avgRating": 4.4,
// "parentId": "19138",
// "avgRatingString": "4.4",
// "totalRatingsString": "131K+",
// "sla": {
// "deliveryTime": 36,
// "lastMileTravel": 3,
// "serviceability": "SERVICEABLE",
// "slaString": "35-40 mins",
// "lastMileTravelString": "3.0 km",
// "iconType": "ICON_TYPE_EMPTY"
// },
// "availability": {
// "nextCloseTime": "2025-10-15 01:00:00",
// "opened": true
// },
// "badges": {},
// "isOpen": true,
// "aggregatedDiscountInfoV2": {},
// "type": "F",
// "badgesV2": {
// "entityBadges": {
// "imageBased": {},
// "textExtendedBadges": {},
// "textBased": {}
// }
// },
// "orderabilityCommunication": {
// "title": {},
// "subTitle": {},
// "message": {},
// "customIcon": {},
// "commsStyling": {}
// },
// "differentiatedUi": {
// "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
// "differentiatedUiMediaDetails": {
// "mediaType": "ADS_MEDIA_ENUM_IMAGE",
// "lottie": {},
// "video": {}
// }
// },
// "reviewsSummary": {},
// "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
// "restaurantOfferPresentationInfo": {},
// "externalRatings": {
// "aggregatedRating": {
// "rating": "4.0",
// "ratingCount": "12K+"
// },
// "source": "GOOGLE",
// "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
// },
// "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
// },
// {
// "id": "464416",
// "name": "Mehfil",
// "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/10/8/fe733c8c-ed67-4625-af46-fd8a2604f1f1_464416.jpg",
// "locality": "Kv Road No 12",
// "areaName": "Banjara Hills",
// "costForTwo": "₹300 for two",
// "cuisines": [
// "Biryani",
// "Chinese",
// "Kebabs",
// "Tandoor"
// ],
// "avgRating": 4.4,
// "parentId": "637",
// "avgRatingString": "4.4",
// "totalRatingsString": "45K+",
// "promoted": true,
// "adTrackingId": "cid=d1525507-ead9-4328-a50b-2e76c073a35e~p=2~adgrpid=d1525507-ead9-4328-a50b-2e76c073a35e#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=464416~plpr=COLLECTION~eid=85e172e0-7260-4fe5-95c5-e0361eedc33f~srvts=1760450912987~collid=83639",
// "sla": {
// "deliveryTime": 43,
// "lastMileTravel": 4.7,
// "serviceability": "SERVICEABLE",
// "slaString": "40-45 mins",
// "lastMileTravelString": "4.7 km",
// "iconType": "ICON_TYPE_EMPTY"
// },
// "availability": {
// "nextCloseTime": "2025-10-14 23:59:00",
// "opened": true
// },
// "badges": {
// "imageBadges": [
// {
// "imageId": "Rxawards/_CATEGORY-Biryani.png",
// "description": "Delivery!"
// }
// ]
// },
// "isOpen": true,
// "type": "F",
// "badgesV2": {
// "entityBadges": {
// "textBased": {},
// "imageBased": {
// "badgeObject": [
// {
// "attributes": {
// "imageId": "Rxawards/_CATEGORY-Biryani.png",
// "description": "Delivery!"
// }
// }
// ]
// },
// "textExtendedBadges": {}
// }
// },
// "aggregatedDiscountInfoV3": {
// "header": "ITEMS",
// "subHeader": "AT ₹199",
// "logoCtx": {
// "text": "BENEFITS"
// }
// },
// "orderabilityCommunication": {
// "title": {},
// "subTitle": {},
// "message": {},
// "customIcon": {},
// "commsStyling": {}
// },
// "differentiatedUi": {
// "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
// "differentiatedUiMediaDetails": {
// "mediaType": "ADS_MEDIA_ENUM_IMAGE",
// "lottie": {},
// "video": {}
// }
// },
// "reviewsSummary": {},
// "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
// "restaurantOfferPresentationInfo": {},
// "externalRatings": {
// "aggregatedRating": {
// "rating": "--"
// }
// },
// "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
// "campaignId": "d1525507-ead9-4328-a50b-2e76c073a35e"
// }


// ]


// const RestaurantCard = (props) => {
//    console.log(props)
//    const {name,cuisines,avgRating,sla,cloudinaryImageId}=props.restObj
//     return (
//         <div className="res-card">
//             <img
//                 className="res-img"
//                 src={`https://res.cloudinary.com/swiggy/image/upload/${cloudinaryImageId}`} alt="Restaurant"
//             />
//             <div className="res-info">
//                 <h3>{name}</h3>
//                 <p>{cuisines.join(',')}</p>
//                 <div className="res-meta">
//                     <span>⭐ {avgRating}</span>
//                     <span>•</span>
//                     <span>{sla.deliveryTime}</span>
//                 </div>
//             </div>
//         </div>
//     );
// };

// const Body = () => {
//     return (
//         <div className="Body">
//             <div className="search">Search</div>
//             <div className="res-container">
//                 {
//                     restcardData.map(restObj=>
//                              <RestaurantCard key={restObj.id} restObj={restObj} />
//                     )
//                 }
                
              
//             </div>
//         </div>
//     )
// }

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<RouterProvider router={appRouter} />)
