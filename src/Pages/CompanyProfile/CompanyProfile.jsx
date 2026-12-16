import React from "react";
import profileImage from "../../assets/image/sfp-company-profile.webp";
import "./CompanyProfile.scss";

const CompanyProfile = () => {
    return (
        <main className="sfp-profile">
            <img
                className="sfp-profile__image"
                src={profileImage}
                alt="SFP Sons (India) Private Limited company profile"
                width="3359"
                height="4752"
                draggable="false"
            />
        </main>
    );
};

export default CompanyProfile;