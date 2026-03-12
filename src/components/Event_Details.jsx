import React from "react";
import { motion } from "framer-motion";

const Event_Details = () => {

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.25
      }
    }
  };

  const card = {
    hidden: {
      opacity: 0,
      y: 100
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="event-section">

      <div className="event-title">
        <h2>Wedding Celebrations</h2>
        <p>
          With the blessings of our families, we invite you to be a part of
          our joyful South Indian wedding celebrations filled with traditions,
          rituals, love and happiness.
        </p>
      </div>

      <motion.div
        className="event-container"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >

        <motion.div className="event-card" variants={card}>
          <h3>Pellikuthuru Ceremony</h3>
          <p className="event-date">20 December 2026</p>
          <p className="event-time">10:00 AM</p>
          <p className="event-location">Bride's Residence</p>
          <p className="event-desc">
            A traditional ceremony where turmeric and blessings are offered
            to the bride and groom for prosperity, happiness and a bright future.
          </p>
        </motion.div>

        <motion.div className="event-card" variants={card}>
          <h3>Mehendi Ceremony</h3>
          <p className="event-date">20 December 2026</p>
          <p className="event-time">5:00 PM</p>
          <p className="event-location">Family Courtyard</p>
          <p className="event-desc">
            A colorful evening where the bride’s hands are adorned with
            beautiful mehendi designs, accompanied by music, laughter
            and joyful family moments.
          </p>
        </motion.div>

        <motion.div className="event-card" variants={card}>
          <h3>Wedding Muhurtham</h3>
          <p className="event-date">21 December 2026</p>
          <p className="event-time">6:30 AM</p>
          <p className="event-location">Sri Lakshmi Function Hall</p>
          <p className="event-desc">
            The sacred wedding ceremony where the couple tie the
            mangalsutra and begin their lifelong journey together
            with blessings from elders and loved ones.
          </p>
        </motion.div>

        <motion.div className="event-card" variants={card}>
          <h3>Grand Reception</h3>
          <p className="event-date">21 December 2026</p>
          <p className="event-time">7:00 PM</p>
          <p className="event-location">Royal Gardens Convention</p>
          <p className="event-desc">
            A delightful evening celebration with family and friends,
            delicious dinner, joyful conversations and warm blessings
            for the newly married couple.
          </p>
        </motion.div>

      </motion.div>

    </section>
  );
};

export default Event_Details;