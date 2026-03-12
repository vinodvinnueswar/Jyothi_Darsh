import React from "react";

const FoodMenu = () => {

  const menu = {
    starters: [
      { name: "Medu Vada", image: "/images/MeduVada.png" },
      { name: "Punugulu with Coconut Chutney", image: "/images/Punugulu.png" }
    ],

    maincourse: [
      { name: "Vegetable Biryani", image: "/images/Biryani.png" },
      { name: "Sambar with Steamed Rice", image: "/images/SambarRice.png" },
      { name: "Vegetable Kurma", image: "/images/Kurma.png" }
    ],

    sides: [
      { name: "Pulihora (Tamarind Rice)", image: "/images/Pulihora.png" },
      { name: "Curd Rice", image: "/images/CurdRice.png" },
      { name: "Papad & Pickle", image: "/images/Papad.png" }
    ],

    sweets: [
      { name: "Boondi Laddu", image: "/images/Laddu.png" },
      { name: "Rava Kesari", image: "/images/Kesari.png" }
    ],

    drinks: [
      { name: "Panakam (Traditional Drink)", image: "/images/Panakam.png" },
      { name: "Filter Coffee", image: "/images/Coffee.png" }
    ]
  };

  return (
    <section className="food-section">

      <div className="food-header">

        <h2>Wedding Feast</h2>

        <p>
          In true South Indian tradition, a delicious wedding feast will be
          served on banana leaves, filled with authentic flavors and lovingly
          prepared dishes to celebrate this joyous occasion.
        </p>

      </div>

      {/* Catering Partner */}

      <div className="caterer-card">

        <img
          src="/images/Indian-Restaurant.png"
          alt="Catering Partner"
          className="caterer-img"
        />

        <div className="caterer-details">

          <h3>Sri Venkateswara Catering Services</h3>

          <p>
            The wedding feast is prepared by the renowned culinary team at
            Sri Venkateswara Catering, celebrated for delivering authentic
            South Indian wedding meals with traditional taste and hospitality.
          </p>

          <p className="chef">
            Head Chef: <strong>Chef Ramesh Garu</strong>
          </p>

        </div>

      </div>

      {/* Food Categories */}

      {Object.keys(menu).map((category, index) => (

        <div className="food-category" key={index}>

          <h3 className="category-title">

            {category === "starters" && "Starters"}
            {category === "maincourse" && "Main Course"}
            {category === "sides" && "Traditional Sides"}
            {category === "sweets" && "Traditional Sweets"}
            {category === "drinks" && "Beverages"}

          </h3>

          <div className="food-grid">

            {menu[category].map((food, i) => (
              <div className="food-card" key={i}>
                <img src={food.image} alt={food.name} />
                <p>{food.name}</p>
              </div>
            ))}

          </div>

        </div>

      ))}

    </section>
  );
};

export default FoodMenu;