import React from "react";

const Cousins = () => {

  const cousins = [
    {
      name: "Rahul & Lavanya",
      relation: "Bride's Cousins",
      image: "/images/Family/Family1.png"
    },
    {
      name: "Arjun & Rekha",
      relation: "Groom's Cousins",
      image: "/images/Family/Family2.png"
    },
    {
      name: "Srikanta & Lakshmi",
      relation: "Bride's Uncle & Aunt",
      image: "/images/Family/Family3.png"
    },
    {
      name: "Raghav & Meera",
      relation: "Grandparents",
      image: "/images/Family/Family4.png"
    }
  ];

  return (
    <section className="cousins-section">

      <div className="cousins-title">
        <h2>Our Loving Family</h2>

        <p>
          Family is the heart of every celebration. We are grateful
          for the love, blessings and joyful presence of our dear
          family members who make this wedding even more special.
        </p>

      </div>

      <div className="cousins-grid">

        {cousins.map((person, index) => (
          <div className="cousin-card" key={index}>

            <img src={person.image} alt={person.name} />

            <h3>{person.name}</h3>

            <p>{person.relation}</p>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Cousins;