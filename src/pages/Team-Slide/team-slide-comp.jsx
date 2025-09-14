import React from "react";
// import gsap from "gsap";

// import baseImg from "../../img/team-slide/base-img.jpg";
import teamMem from "../../img/team-slide/team-mem.png";
import ig from "../../img/team-slide/ig.png";
import qr from "../../img/team-slide/qr.png";
import In from "../../img/team-slide/in.png";
import mail from "../../img/team-slide/mail.png";
import ellipse from "../../img/team-slide/Ellipse.png";
import logop from "../../img/problem/logop.png";

// styles
import "./team-slide-comp.scss";

export default function TeamSlideComp({ navID }) {
  // const [team, setTeam] = React.useState(0);
  // const handleTeam = (id) => {
  //   setTeam(id);
  // };

  return (
    <div
      className="team-slide-comp-main-container"
      // onMouseEnter={() => handleTeam(1)}
    >
      <img
        src={logop}
        alt=""
        style={{
          left: "2.5%",
          top: "6%",
          width: "8vw",
          height: "auto",
          position: "absolute",
        }}
      />
      <img
        src={ellipse}
        alt="base"
        className="ts-base-img "
        style={{
          transform: navID === 9 && "translateY(30%)",
          transition: "1s ease-out",
        }}
      />
      <img
        src={ellipse}
        alt="base"
        className="ts-base-img-2 "
        style={{
          transform: navID === 9 && "translateY(-30%)",
          transition: "1s ease-out",
        }}
      />

      <div
        className="ts-head-parent"
        style={{
          // width: team === 1 ? "" : "0",
          clipPath: navID === 9 ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
        }}
      >
        <div
          className="ts-head-txt"
          style={{
            // minWidth: "100%", minHeight: "100%"
            clipPath: navID === 9 ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
          }}
        >
          <p style={{ height: "100%", width: "100%" }}>The Team</p>
        </div>
      </div>

      <div className="ts-head-des" style={{ opacity: navID === 9 ? "1" : "" }}>
        <p>
          Our dedicated team is a dynamic group of young minds, blending
          creativity with innovation. We bring fresh perspectives and a passion
          for driving impactful solutions in everything we do!
        </p>
      </div>

      <div
        className="ts-team-mem"
        style={{
          transform: navID === 9 ? "translateX(0)" : "translateX(-150%)",
          backgroundImage: `url(${teamMem})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        {/* <img src={teamMem} alt="team-mem" className="ts-team-mem-img" /> */}
        <p className="ts-team" style={{ marginTop: "-15%" }}>
          Non Tech Team <span style={{ paddingLeft: "6vw" }}>10</span>
        </p>
        <p className="ts-team" style={{ marginBottom: "-23%" }}>
          Tech Team <span style={{ paddingLeft: "9.4vw" }}>12</span>
        </p>
      </div>

      <div
        className="ig-img-div"
        style={{
          width: navID === 9 ? "" : "0",
          height: navID === 9 ? "" : "0",
        }}
      >
        <img src={ig} alt="ig" className="ig-img" />
      </div>

      <div
        className="ts-qr-div"
        style={{
          width: navID === 9 ? "" : "0",
          height: navID === 9 ? "" : "0",
          backgroundImage: `url(${qr})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "left",
        }}
      >
        {/* <img src={qr} alt="qr" className="ts-qr" /> */}
      </div>

      <div
        className="ts-contact-div"
        style={{ opacity: navID === 9 ? "1" : "0" }}
      >
        <p
          style={{
            fontSize: "2.2vw",
            fontWeight: "700",
            color: "transparent",
            background:
              "linear-gradient(90.71deg,#ffffff -29.27%,rgba(255, 255, 255, 0.15) 148.5%)",
            WebkitBackgroundClip: "text",
          }}
        >
          Ishrat Gupta
        </p>
        <p style={{ color: "#C8E404" }}>Founder, Pitch Catalyst</p>
        <div className="ts-contact-icon">
          <img className="ts-in" src={In} alt="in" />
          <img className="ts-in" src={mail} alt="mail" />
        </div>
      </div>

      <div
        className="ts-yellow-div"
        style={{ height: navID === 9 ? "" : "0" }}
      ></div>
    </div>
  );
}
