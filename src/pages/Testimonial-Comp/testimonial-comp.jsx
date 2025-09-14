import React from "react";
// import gsap from "gsap";

// styles
import "./testimonial-comp.scss";
// import { ScrollTrigger } from "gsap/all";
// import { IoMdArrowDropright, IoMdArrowDropleft } from "react-icons/io";
import UpperBg from "../../img/clients/contact-upper.png";
import Proffile from "../../img/clients/proffile.png";
// import Proffile2 from "../../img/clients/proffile2.png";
import Outgrown from "../../img/clients/outgrown'.png";
// import Outgrown2 from "../../img/clients/outgrown2.png";
import Elecbits from "../../img/clients/elecbits.png";
// import Elecbits2 from "../../img/clients/elecbits2.png";
import Mindpop from "../../img/clients/mindpop.png";
// import Mindpop2 from "../../img/clients/mindpop2.png";
import AlphaGamma from "../../img/clients/alphagamma.png";
// import AlphaGamma2 from "../../img/clients/alphagamma2.png";
import Humpy from "../../img/clients/humpy.png";
// import Humpy2 from "../../img/clients/humpy2.png";
import Technotask from "../../img/clients/technotask.png";
// import Technotask2 from "../../img/clients/technotask2.png";
import Twl from "../../img/clients/twl.png";
// import Twl2 from "../../img/clients/twl2.png";
import Microbuster from "../../img/clients/microbuster.png";
// import Microbuster2 from "../../img/clients/microbuster2.png";
import Rentainance from "../../img/clients/rentainance.png";
// import Rentainance2 from "../../img/clients/rentainance2.png";
import Turant from "../../img/clients/turant.png";
// import Turant2 from "../../img/clients/turant2.png";
import CLogo from "../../img/clients/clogo.png";
// import LogosBg from "../../img/clients/logos-bg.png";

export default function TestimonialComp({ navID }) {
  const clientData = [
    {
      id: 1,
      logo: Proffile,
      title: "Profile",
      text: "With Pitch Catalyst, your ideas take flight, crystal clear and bright. Professional decks crafted to perfection, ensuring investors delight.",
      clogo: CLogo,
      cname: "Deepak Dalal",
      crole: "Product Manager",
    },
    {
      id: 2,
      logo: Outgrown,
      title: "Outgrown",
      text: "With Pitch Catalyst, your ideas take flight, crystal clear and bright. Professional decks crafted to perfection, ensuring investors delight.",
      clogo: CLogo,
      cname: "Deepak Dalal",
      crole: "Product Manager",
    },
    {
      id: 3,
      logo: Elecbits,
      title: "Elecbits",
      text: "With Pitch Catalyst, your ideas take flight, crystal clear and bright. Professional decks crafted to perfection, ensuring investors delight.",
      clogo: CLogo,
      cname: "Deepak Dalal",
      crole: "Product Manager",
    },
    {
      id: 4,
      logo: Mindpop,
      title: "Mindpop",
      text: "With Pitch Catalyst, your ideas take flight, crystal clear and bright. Professional decks crafted to perfection, ensuring investors delight.",
      clogo: CLogo,
      cname: "Deepak Dalal",
      crole: "Product Manager",
    },
    {
      id: 5,
      logo: AlphaGamma,
      title: "Alpha Gamma",
      text: "With Pitch Catalyst, your ideas take flight, crystal clear and bright. Professional decks crafted to perfection, ensuring investors delight.",
      clogo: CLogo,
      cname: "Deepak Dalal",
      crole: "Product Manager",
    },
    {
      id: 6,
      logo: Humpy,
      title: "Humpy",
      text: "With Pitch Catalyst, your ideas take flight, crystal clear and bright. Professional decks crafted to perfection, ensuring investors delight.",
      clogo: CLogo,
      cname: "Deepak Dalal",
      crole: "Product Manager",
    },
    {
      id: 7,
      logo: Technotask,
      title: "Technotask",
      text: "With Pitch Catalyst, your ideas take flight, crystal clear and bright. Professional decks crafted to perfection, ensuring investors delight.",
      clogo: CLogo,
      cname: "Deepak Dalal",
      crole: "Product Manager",
    },
    {
      id: 8,
      logo: Twl,
      title: "TWL",
      text: "With Pitch Catalyst, your ideas take flight, crystal clear and bright. Professional decks crafted to perfection, ensuring investors delight.",
      clogo: CLogo,
      cname: "Deepak Dalal",
      crole: "Product Manager",
    },
    {
      id: 9,
      logo: Microbuster,
      title: "Microbuster",
      text: "With Pitch Catalyst, your ideas take flight, crystal clear and bright. Professional decks crafted to perfection, ensuring investors delight.",
      clogo: CLogo,
      cname: "Deepak Dalal",
      crole: "Product Manager",
    },
    {
      id: 10,
      logo: Rentainance,
      title: "Rentainance",
      text: "With Pitch Catalyst, your ideas take flight, crystal clear and bright. Professional decks crafted to perfection, ensuring investors delight.",
      clogo: CLogo,
      cname: "Deepak Dalal",
      crole: "Product Manager",
    },
    {
      id: 11,
      logo: Turant,
      title: "Turant",
      text: "With Pitch Catalyst, your ideas take flight, crystal clear and bright. Professional decks crafted to perfection, ensuring investors delight.",
      clogo: CLogo,
      cname: "Deepak Dalal",
      crole: "Product Manager",
    },
  ];

  // const handlePrevClient = () => {
  //   if (contactAnim === 0) {
  //     setContactAnim(3);
  //   } else {
  //     setContactAnim(contactAnim - 1);
  //   }
  // };
  // const handleNextClient = () => {
  //   if (contactAnim === 3) {
  //     setContactAnim(1);
  //   } else {
  //     setContactAnim(contactAnim + 1);
  //   }
  // };

  // if (navID === 5) {
  //   if (contactAnim === 3) {
  //     setTimeout(() => {
  //       setContactAnim(0);
  //     }, 6000);
  //   } else {
  //     setTimeout(() => {
  //       setContactAnim(contactAnim + 1);
  //     }, 3000);
  //   }
  // }

  return (
    <div className="client-wrapper">
      <div className="client-upper">
        <img src={UpperBg} alt="" className="cu-bg" />
        <div className="cu-text">
          <div className="wol">Wall of love</div>
          <h2>Our Clients</h2>
          <p>Here’s what our clients are saying about us</p>
        </div>
      </div>
      <div className="client-bottom">
        <div className="client-data">
          <div className="black-layer" />
          <div className="black-layer2" />
          <div
            className="top-clients"
            // style={{
            //   animation:
            //     navID === 5 && " logosMoving 40s linear forwards infinite",
            // }}
          >
            {clientData.map((item) => {
              return (
                <div className="client-box" key={item.id}>
                  <div className="cb-dot1" />
                  <div className="cb-dot2" />
                  <div className="cb-dot3" />
                  <div className="cb-dot4" />
                  <div className="client-logo">
                    <img
                      src={item.logo}
                      alt=""
                      style={{
                        width:
                          item.id === 6
                            ? "50%"
                            : item.id === 8
                            ? "60%"
                            : item.id === 11
                            ? "90%"
                            : "",
                      }}
                    />
                  </div>
                  <div className="client-text">
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                  <div className="client-details">
                    <img src={item.clogo} alt="" className="client-pic" />
                    <div className="client-name">
                      <span className="cname">
                        {/* {item.cname} */}
                        Rajat Dalal
                      </span>
                      <span className="crole">{item.crole}</span>
                    </div>
                  </div>
                </div>
              );
            })}
            {clientData.map((item) => {
              return (
                <div className="client-box" key={item.id}>
                  <div className="cb-dot1" />
                  <div className="cb-dot2" />
                  <div className="cb-dot3" />
                  <div className="cb-dot4" />
                  <div className="client-logo">
                    <img
                      src={item.logo}
                      alt=""
                      style={{
                        width:
                          item.id === 6
                            ? "50%"
                            : item.id === 8
                            ? "60%"
                            : item.id === 1
                            ? "90%"
                            : "",
                      }}
                    />
                  </div>
                  <div className="client-text">
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                  <div className="client-details">
                    <img src={item.clogo} alt="" className="client-pic" />
                    <div className="client-name">
                      <span className="cname">Rajat Dalal</span>
                      <span className="crole">{item.crole}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* <div className="handle-clients">
            <div className="hc-prev" onClick={handleNextClient}>
              <IoMdArrowDropleft />
            </div>
            <div className="hc-next" onClick={handlePrevClient}>
              <IoMdArrowDropright />
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}
