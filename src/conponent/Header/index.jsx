import React from 'react';
import "./index.scss"
import img from "../img/IMG_9227-removebg-preview.png"
import {Link} from "react-router-dom";

const Header = () => {
    return (
        <div id="header">
            <div className="header">
                <div className="header-logo">
                    <img src={img} width={150} alt=""/>
                </div>
                <div className="header-main">
                    <div className="header-main-chmain">
                        <button className="header-main-chmain-button">
                            <Link to={"/"}>
                                main
                            </Link>
                        </button>
                    </div>
                    <div></div>
                    <div></div>
                </div>
            </div>
        </div>
    );
};

export default Header;