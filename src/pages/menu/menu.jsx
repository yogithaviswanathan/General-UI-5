import React, { useState } from "react";
import "./menu.css";

import menuImg from "../../assets/menu-img.png";

const menuItems = {
    "ALL FOODS": [
        { name: "Vada", price: "$5.99", desc: "Crispy golden vada served hot with sambar and coconut chutney." },
        { name: "Veg Kurma", price: "$10.99", desc: "Mixed vegetables simmered in a rich, mildly spiced coconut gravy." },
        { name: "Mixed Rice", price: "$15.99", desc: "Assorted seasoned rice with traditional spices." },
        { name: "Gulab Jamun", price: "$8.99", desc: "Soft milk dumplings soaked in sweet, aromatic syrup." },
        { name: "Tea", price: "$2.49", desc: "Freshly brewed tea with rich aroma and comforting flavor." },
    ],
    APPETIZERS: [
        { name: "Vada", price: "$5.99", desc: "Crispy golden vada served hot with sambar and coconut chutney." },
        { name: "Samosa", price: "$4.99", desc: "Flaky pastry stuffed with spiced potatoes and peas." },
    ],
    ENTREES: [
        { name: "Veg Kurma", price: "$10.99", desc: "Mixed vegetables simmered in a rich, mildly spiced coconut gravy." },
        { name: "Mixed Rice", price: "$15.99", desc: "Assorted seasoned rice with traditional spices." },
    ],
    DESSERTS: [
        { name: "Gulab Jamun", price: "$8.99", desc: "Soft milk dumplings soaked in sweet, aromatic syrup." },
        { name: "Payasam", price: "$6.49", desc: "Traditional South Indian rice pudding with saffron and cardamom." },
    ],
};

const tabs = ["ALL FOODS", "APPETIZERS", "ENTREES", "DESSERTS"];

const Menu = () => {
    const [activeTab, setActiveTab] = useState("ALL FOODS");

    return (
        <section className="menu-section" id="menu">
            <div className="menu-inner">
                {/* ===== LEFT — Image ===== */}
                <div className="menu-image-col">
                    <img src={menuImg} alt="South Indian Dish" className="menu-main-img" />
                </div>

                {/* ===== RIGHT — Menu content ===== */}
                <div className="menu-content-col">
                    <h2 className="menu-heading">Menu</h2>

                    {/* Tabs */}
                    <div className="menu-tabs">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                className={`menu-tab ${activeTab === tab ? "active" : ""}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Menu items */}
                    <ul className="menu-list">
                        {menuItems[activeTab].map((item, i) => (
                            <li key={i} className="menu-item">
                                <div className="menu-item-top">
                                    <span className="menu-item-name">{item.name}</span>
                                    <span className="menu-item-dots" aria-hidden="true"></span>
                                    <span className="menu-item-price">{item.price}</span>
                                </div>
                                <p className="menu-item-desc">{item.desc}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Menu;
