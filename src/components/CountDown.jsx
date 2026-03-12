import React, { useEffect, useState } from "react";

const CountDown = () => {

  const weddingDate = new Date("December 22, 2026 19:30:00").getTime();

  const [timeLeft, setTimeLeft] = useState(weddingDate - new Date().getTime());

  useEffect(() => {

    const timer = setInterval(() => {
      setTimeLeft(weddingDate - new Date().getTime());
    }, 1000);

    return () => clearInterval(timer);

  }, [weddingDate]);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return (
    <section className="countdown-section">

      <div className="countdown-title">
        <h2>Countdown to Our Wedding</h2>
        <p>
          The beautiful journey begins soon. Join us as we celebrate
          the most special day of our lives.
        </p>
      </div>

      <div className="countdown-container">

        <div className="time-box">
          <h3>{days}</h3>
          <p>Days</p>
        </div>

        <div className="time-box">
          <h3>{hours}</h3>
          <p>Hours</p>
        </div>

        <div className="time-box">
          <h3>{minutes}</h3>
          <p>Minutes</p>
        </div>

        <div className="time-box">
          <h3>{seconds}</h3>
          <p>Seconds</p>
        </div>

      </div>

    </section>
  );
};

export default CountDown;