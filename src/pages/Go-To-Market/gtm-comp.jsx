import React, { useState, useEffect } from "react";

// styles
import "./gtm-comp.scss";

import Bg1 from "../../img/gtm-market/gtm-BgImg1.png";
import Bg2 from "../../img/gtm-market/gtm-BgImg2.png";
import Icon1 from "../../img/gtm-market/gtm-icon1.png";
import Icon2 from "../../img/gtm-market/gtm-icon2.png";
import Icon3 from "../../img/gtm-market/gtm-icon3.png";
import PCLogo from "../../img/fin-page/pc-logo.png";
import YB from "../../img/gtm-market/yellow-blur.png";


export default function GTMComp({ navID }) {

  const [count, setCount] = useState(0);

  useEffect(() => {


    if (navID === 8) {
      if (count === 0) {
        setTimeout(() => {
          setCount(1);
        }, 1000)
      }

      if (count === 1) {
        setTimeout(() => {
          setCount(2);
        }, 1250)
      }

      if (count === 2) {
        setTimeout(() => {
          setCount(3);
        }, 1250)
      }
      if (count === 3) {
        setTimeout(() => {
          setCount(4);
        }, 1250)
      }
      if (count === 4) {
        setTimeout(() => {
          setCount(5);
        }, 1250)
      }
    }


    // eslint-disable-next-line
  }, [count, navID === 8])



  return (
    <div className="gtm-comp-main-container" >
      <img className="gtm-yellow-blur" src={YB} alt="" style={{ transform: count >= 1 && "translateY(0)" }} />
      <div className="gtm-heading-cont" style={{ clipPath: count >= 1 && "rect(0px 150vw 2000px 0px)" }}>
        <img className="gtm-pc-logo" src={PCLogo} alt="" />
        <h2>Go To Market</h2>
      </div>
      <div className="gtm-full-cont"
        style={{ clipPath: count === 2 ? "rect(0px 30.85vw 2000px 0px)" : count === 3 ? "rect(0px 64.85vw 2000px 0px)" : count >= 4 && "rect(0px 110vw 2000px 0px)" }}
      >
        <div className="gtm-bg1-cont">
          <img className="gtm-bg1" src={Bg1} alt="" />
        </div>
        <div className="gtm-bg1-cont bg2" style={{ opacity: count >= 5 && 1 }}>
          <img className="gtm-bg1 " src={Bg2} alt="" />
        </div>
        <div className="gtm-first-div gtm-com" style={{ clipPath: count >= 2 && "rect(0px 28vw 2000px 0px)" }}>
          <img className="gtm-icon" src={Icon1} alt="" />
          <h2>Marketing Plan</h2>
          <p>We are focused on digital marketing efforts, <br /> including content marketing, social media <br /> engagement, and strategic partnerships, to <br /> build brand awareness and attract customers</p>
        </div>
        <div className="gtm-second-div gtm-com" style={{ clipPath: count >= 3 && "rect(0px 28vw 2000px 0px)" }}>
          <img className="gtm-icon" src={Icon2} alt="" />
          <h2>Sales Strategy</h2>
          <p>Our sales strategy includes a combination of <br /> inbound and outbound tactics, with a focus on <br /> building long-term relationships with our clients</p>
        </div>
        <div className="gtm-third-div gtm-com" style={{ clipPath: count >= 4 && "rect(0px 28vw 2000px 0px)" }}>
          <img className="gtm-icon" src={Icon3} alt="" />
          <h2>Growth Strategy</h2>
          <p>We plan to scale our business by entering <br /> new verticals, expanding our service offerings, <br /> and increasing our presence in international markets</p>

        </div>
      </div>
    </div>
  );
}
