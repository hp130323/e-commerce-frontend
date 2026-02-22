import React from "react";
import "./DescriptionBox.css";

const DescriptionBox = () => {
  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">Description</div>
        <div className="descriptionbox-nav-box fade">Reviews (122)</div>
      </div>
      <div className="descriptionbox-description">
        <p>
          An e-commerce website is an online platform that faacilitate the
          buying and selling of products or services over the internet it serve
          as a virtual marketplace where bussiness and individuals can showcase
          their product , interact with customer and conduct transaction without
          the need for any physical presence.E-commerce website have gained
          immense popularity due to their convenience , accessibility and the
          global reach they offer{" "}
        </p>
        <p>
          E-commerce website typically display product or serving along with
          detailed description , images , price and any available variations
          (eg. size,colors). Each product usually has its own dedicated page
          with relevent information
        </p>
      </div>
    </div>
  );
};

export default DescriptionBox;
