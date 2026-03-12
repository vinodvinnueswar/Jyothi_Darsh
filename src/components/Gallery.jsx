import React from "react";
import LightGallery from "lightgallery/react";
import { motion } from "framer-motion";

import lgZoom from "lightgallery/plugins/zoom";
import lgThumbnail from "lightgallery/plugins/thumbnail";

import img1 from "../assets/gallery/Img1.png";
import img2 from "../assets/gallery/Img2.png";
import img3 from "../assets/gallery/Img3.png";
import img4 from "../assets/gallery/Img4.png";
import img5 from "../assets/gallery/Img5.png";
import img6 from "../assets/gallery/Img6.png";

import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";

const Gallery = () => {

const images = [img1,img2,img3,img4,img5,img6];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 }
};

  return (
    <section className="gallery-section">

        <div className="gallery-title">
            <h2>Our Beautiful Moments</h2>
            <p>Memories of love, laughter and togetherness</p>
        </div>

        <LightGallery
            speed={500}
            plugins={[lgZoom, lgThumbnail]}
            elementClassNames="gallery-grid"
        >

           <motion.div
                className="gallery-grid"
                variants={container}
                initial="hidden"
                whileInView="show"
                >

                {images.map((img,index)=>(
                <motion.div className="gallery-card" variants={item} key={index}>
                    <img src={img} alt="couple"/>
                </motion.div>
                ))}

                </motion.div>

        </LightGallery>

    </section>
  );
};

export default Gallery;