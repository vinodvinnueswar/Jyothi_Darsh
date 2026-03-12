import React from "react";
import Bride_Img from "../assets/images/Bride_Groom/Bride.png";
import Groom_Img from "../assets/images/Bride_Groom/Groom.png";

const Bride_Groom = () => {
  return (
    <section className="Bride_Groom">

      <div className="section-title gold-text">
        <h2>The Bride & The Groom</h2>
      </div>

      <div className="couple-container">

        {/* Bride */}

        <div className="person-card">

          <div className="image-box">
            <img src={Bride_Img} alt="Bride Jyothi" />
          </div>

          <div className="person-details">
            <h3>Jyothi</h3>

            <p>
              Jyothi is the embodiment of grace, kindness, and beauty.
              Her warm smile and gentle heart bring happiness
              to everyone she meets. With dreams filled with love
              and a spirit full of compassion, she steps into
              this wonderful new chapter of life.
            </p>

          </div>

        </div>

        {/* Groom */}

        <div className="person-card">

          <div className="image-box">
            <img src={Groom_Img} alt="Groom Darsh" />
          </div>

          <div className="person-details gold-text">
            <h3>Darsh</h3>

            <p>
              Darsh is known for his strength, wisdom, and calm
              confidence. His caring nature and deep respect
              for family make him truly admirable. With love
              and devotion in his heart, he begins this
              lifelong journey beside his soulmate.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Bride_Groom;