import React from "react";
import { SiTheweatherchannel } from "react-icons/si";
import { SiAccuweather } from "react-icons/si";

function Header() {
  return (
    <div className="d-flex justify-content-between align-items-center bg-dark text-white ">
      <p className="fs-4 text-white fw-bold mx-2 my-auto">
        <SiAccuweather />
        The Weather Channel
      </p>
      <button
        style={{ fontSize: "1rem" }}
        className="btn text-light mx-2 my-auto "
      >
        About
      </button>
    </div>
  );
}

export default Header;
