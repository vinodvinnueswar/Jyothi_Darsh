import React from "react";
import couples_image from "../assets/images/Indian-Couples.png";

const Intro = () => {
  return (
    <section className="Intro_Section">

      {/* Mandala */}
      <svg className="rangoli" viewBox="0 0 500 500">

        <circle cx="250" cy="250" r="210" className="rangoli-line"/>
        <circle cx="250" cy="250" r="170" className="rangoli-line"/>
        <circle cx="250" cy="250" r="130" className="rangoli-line"/>

        <path d="M250 70 C320 150 320 350 250 430 C180 350 180 150 250 70"
        className="rangoli-line"/>

        <path d="M70 250 C150 180 350 180 430 250 C350 320 150 320 70 250"
        className="rangoli-line"/>

        <circle cx="250" cy="250" r="60" className="rangoli-fill"/>

      </svg>

    

     

      {/* Diya Glow */}
      <div className="diya-glow glow1"></div>
      <div className="diya-glow glow2"></div>

      <div className="intro-container">

        <div className="intro-text">
         <br />
         <br />
          <p className="invite-text">
            YOU'RE CORDIALLY INVITED
          </p>

          <h2 className="names">
            Jyothi <br/> & <br/> Darsh
          </h2>

          <div className="Details">

            <h3>Save the Date</h3>

            <div className="Event_details">

              <div>
                <p>Saturday</p>
                <p>22nd Decemenber 2026</p>
              </div>

              <div>
                <p>7 PM</p>
                <p>Onwards</p>
              </div>

              <div>
                <p>Sri Lakshmi Kalyana Mandapam</p>
                <p>Vijayawada</p>
              </div>

            </div>

          </div>

        </div>

        {/* Couple + Mandap */}

        <div className="couple-stage">

          {/* <div className="mandap-frame"></div> */}

          <div className="couples-image">
            <img src={couples_image} alt="Couple"/>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Intro;