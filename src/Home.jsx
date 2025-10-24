import React from "react";
import Lottie from "lottie-react";
import Pizza from "./Delivery guy order pickup.json"; // your JSON animation
import Product from "./product";

const Home = () => {
  return (<>
  
    <div
      style={{
        display: "flex",
        alignItems: "flex-start", // start kar diya, taaki animation neeche adjust ho sake
        justifyContent: "space-between",
        backgroundColor: "black",
        color: "white",
        padding: "60px 80px",
        borderRadius: "10px",
        gap: "60px",
      }}
    >
      {/* Text on left */}
      <div style={{ maxWidth: "500px", marginTop: "60px" }}>
        <h1
          style={{
            fontWeight: "bold",
            fontSize: "40px",
            marginBottom: "25px",
            lineHeight: "1.2",
          }}
        >
          Order your favorite food here
        </h1>
        <p style={{ lineHeight: "1.6", fontSize: "15px", color: "#ddd" }}>
          Craving something delicious? We’ve got you covered! At{" "}
          <b>My Pizza</b>, we serve freshly baked pizzas made with the finest
          ingredients and deliver them straight to your doorstep — hot, cheesy,
          and full of flavor. Whether it’s a late-night craving or a weekend
          treat, our fast delivery ensures your favorite slice arrives just in
          time to make your day better!
        </p>
      </div>

      {/* Lottie Animation on right (thoda neeche) */}
      <div
        style={{
          width: "480px",
          height: "480px",
          marginTop: "100px", // 👈 ye line animation ko neeche karta hai
        }}
      >
        <Lottie animationData={Pizza} loop={true} autoplay={true} />
      </div>
      
    </div>
    <Product/>
    </>
  );
};

export default Home;
