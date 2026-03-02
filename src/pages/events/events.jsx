import React from "react";
import "./events.css";

import event1 from "../../assets/event-1.png";
import event2 from "../../assets/event-2.png";
import event3 from "../../assets/event-3.png";
import event4 from "../../assets/event-4.png";

const eventImages = [
    { src: event1, alt: "Event 1" },
    { src: event2, alt: "Event 2" },
    { src: event3, alt: "Event 3" },
    { src: event4, alt: "Event 4" },
];

const Events = () => {
    return (
        <section className="events-section" id="events">
            <h2 className="events-heading">Events</h2>

            <div className="events-grid">
                {eventImages.map((img, i) => (
                    <div key={i} className="event-card">
                        <img src={img.src} alt={img.alt} className="event-card-img" />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Events;
