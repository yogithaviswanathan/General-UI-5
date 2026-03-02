import React from "react";
import "./services.css";
import { BadgeCheck, Bike, Trophy, CalendarHeart, Utensils } from "lucide-react";

const services = [
    { icon: <BadgeCheck size={38} strokeWidth={1.4} />, label: "Premium Quality" },
    { icon: <Bike size={38} strokeWidth={1.4} />, label: "Free Delivery" },
    { icon: <Trophy size={38} strokeWidth={1.4} />, label: "No 1 in USA" },
    { icon: <CalendarHeart size={38} strokeWidth={1.4} />, label: "Book Your Events" },
    { icon: <Utensils size={38} strokeWidth={1.4} />, label: "Best Dine-in Services" },
];

const Services = () => {
    return (
        <section className="services-section" id="services">
            <h2 className="services-heading">Our Services</h2>
            <p className="services-subtext">
                We offer dine-in, takeout, and catering services with authentic South Indian flavors, warm
                hospitality, and customized options for every occasion.
            </p>

            <div className="services-grid">
                {services.map((svc, i) => (
                    <div key={i} className="service-item">
                        <div className="service-icon-ring">
                            {svc.icon}
                        </div>
                        <p className="service-label">{svc.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
