import React from "react";
import "./footer.css";

const Footer = () => {
    return (
        <footer className="footer" id="contact">

            {/* ===== MAIN FOOTER GRID ===== */}
            <div className="footer-main">

                {/* Col 1 — Logo + legal */}
                <div className="footer-col footer-col--brand">
                    <div className="footer-logo">Logo</div>
                    <p className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        {" | "}
                        <a href="#">Terms &amp; Conditions</a>
                        {" | "}
                        <a href="#">Refund Policy</a>
                    </p>
                </div>

                {/* Col 2 — Quick Links */}
                <div className="footer-col">
                    <h4 className="footer-col-heading">Quick Link</h4>
                    <ul className="footer-links">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Menu</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Events</a></li>
                        <li><a href="#">Contact Us</a></li>
                    </ul>
                </div>

                {/* Col 3 — Services */}
                <div className="footer-col">
                    <h4 className="footer-col-heading">Services</h4>
                    <ul className="footer-links">
                        <li><a href="#">Dine-in</a></li>
                        <li><a href="#">Take way</a></li>
                        <li><a href="#">Delivery</a></li>
                        <li><a href="#">Catering</a></li>
                        <li><a href="#">Private Events</a></li>
                    </ul>
                </div>

                {/* Col 4 — Newsletter */}
                <div className="footer-col">
                    <h4 className="footer-col-heading">Newsletter</h4>
                    <ul className="footer-links">
                        <li><a href="#">Offer</a></li>
                        <li><a href="#">Updates</a></li>
                        <li><a href="#">announcements</a></li>
                    </ul>
                </div>

                {/* Col 5 — Stay in Touch */}
                <div className="footer-col footer-col--touch">
                    <h4 className="footer-col-heading footer-col-heading--plain">
                        Lets Stay In Touch
                    </h4>
                    <a href="#" className="footer-order-btn">Order Online</a>
                    <p className="footer-hours">
                        <strong>Mon–Sun: 11:00<br />AM – 10:00 PM</strong>
                    </p>
                </div>

            </div>

            {/* ===== COPYRIGHT BAR ===== */}
            <div className="footer-bottom">
                <p>© Power By Maghil 2026</p>
            </div>

        </footer>
    );
};

export default Footer;
