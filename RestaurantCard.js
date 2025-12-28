const RestaurantCard = (props) => {
   console.log(props)
   const {name,deliveryTime,cuisine,rating,priceRange,image}=props.restObj
    return (
        <div className="res-card" >
            <img
                className="res-img"
                src={image} alt="Restaurant"
            />
            <div className="res-info">
                <h3>{name}</h3>
                <p>{cuisine}</p>
                <div className="res-meta">
                    <span>⭐ {rating}</span>
                    <span>•</span>
                    <span>{deliveryTime}</span>
                    <span>{priceRange}</span>
                </div>
            </div>
        </div>
    );
};
export default RestaurantCard;