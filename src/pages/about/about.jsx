import React from "react";
import "./about.css";

import aboutImg from "../../assets/about-img.png";
import card2 from "../../assets/card-2.png";

const About = () => {
    return (
        <section className="about-section" id="about">
            {/* ===== TOP ROW ===== */}
            <div className="about-top">
                {/* Left column — heading */}
                <div className="about-left">
                    <h2 className="about-title">Our Story</h2>
                </div>

                {/* Center — big food image */}
                <div className="about-center">
                    <img src={aboutImg} alt="South Indian Vada" className="about-main-img" />
                </div>

                {/* Right column — story text */}
                <div className="about-right">
                    <p className="about-text">
                        At Indian Restaurant, we are proud to share the vibrant flavors of
                        South India with our community. Inspired by family recipes passed
                        down through generations, our chefs craft dishes that honor
                        tradition while embracing modern tastes. Every spice is carefully
                        selected, every recipe thoughtfully prepared, and every dish served
                        with care. From the comforting aroma of freshly made sambar to the
                        crisp perfection of golden dosas, we bring the essence of South
                        Indian kitchens straight to your table.
                    </p>
                    <a href="#menu" className="explore-link">EXPLORE MENU →</a>

                    {/* Mini card — Veg Steak */}
                    <div className="veg-steak-card">
                        <img src={card2} alt="Veg Steak" className="veg-steak-img" />
                        <div className="veg-steak-text">
                            <h4>VEG STEAK</h4>
                            <p>Juicy grilled veg steak served with savory sauce.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== BOTTOM TAGLINE ===== */}
            <div className="about-bottom">
                <h3 className="about-tagline">
                    Serve authentic<br />South Indian<br />cuisine
                </h3>
            </div>
        </section>
    );
};

export default About;
