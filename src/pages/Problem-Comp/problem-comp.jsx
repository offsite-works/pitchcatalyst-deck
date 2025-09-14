import React from "react";

import "./problem-comp.scss";

import baseImg from "../../img/problem/base.jpg";
import baseImg2 from "../../img/problem/base1.png";
// import logo1 from "../../img/problem/logo1.png";
// import logo2 from "../../img/problem/logo2.png";
// import logo3 from "../../img/problem/logo3.png";
// import logo4 from "../../img/problem/logo4.png";
import arrow1 from "../../img/problem/arrow1.png";
import arrow2 from "../../img/problem/arrow2.png";
import arrow3 from "../../img/problem/arrow3.png";
import arrow4 from "../../img/problem/arrow4.png";
import pdf from "../../img/problem/pdf.png";
import ppt from "../../img/problem/ppt.png";
import vec from "../../img/problem/Vector.png";
import logop from "../../img/problem/logop.png";
import boring from "../../img/problem/boring.png";
import lapBg from "../../img/problem/lap-bg.png";

import ellipse2 from "../../img/problem/ellipse2.png";

export default function ProblemComp({ navID }) {
  // const [prob, setProb] = useState(0);
  // const handleProb = (id) => {
  //   setProb(id);
  // };

  return (
    <div
      className="problem-comp-main-container"
      // onMouseEnter={() => handleProb(1)}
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
      <img className="prob-base" src={baseImg} alt="" />

      <div
        className="prob-laptop-img"
        style={{
          backgroundImage: `url(${baseImg2})`,
          backgroundSize: "75vw 95vh",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        {/* <img
          className="prob-base"
          src={baseImg2}
          alt=""
          style={{
            zIndex: "1",
            width: "75vw",
            // marginTop: "13%",
            objectFit: "cover",
            // height: "120vh",
          }}
        /> */}
      </div>

      <img
        src={ellipse2}
        alt="base"
        className="ts-center-img "
        style={{
          transform: navID === 1 ? "" : "scale(0)",
          transition: "1s ease-out",
          zIndex: "0",
        }}
      />
      <div
        className="prob-head-parent"
        style={{ height: navID === 1 ? "" : "0%" }}
      >
        <div className="prob-head">
          <p>Problem statement</p>
        </div>
      </div>

      <div
        className="prob-desc-parent"
        style={{ height: navID === 1 ? "" : "0%" }}
      >
        <div className="prob-desc">
          <p>
            "Traditional tools like{" "}
            <span style={{ color: "#BB0B14", fontSize: "1.8vw" }}>PDFs</span>{" "}
            and{" "}
            <span style={{ color: "#BB0B14", fontSize: "1.8vw" }}>PPTs</span>{" "}
            are content-heavy, redundant, and fail to engage, leading to{" "}
            <span
              style={{
                color: "#BB0B14",
                fontSize: "1.8vw",
                textDecoration: "underline",
              }}
            >
              LOW BUSINESS
            </span>{" "}
            impact."
          </p>
        </div>
      </div>

      <div
        className="prob-laptop-div"
        style={{
          // opacity: navID === 1 ? "1" : "0",
          backgroundImage: `url(${lapBg})`,
          backgroundSize: "100% 100%",
        }}
      >
        <div className="prob-l-top-block">
          <p style={{ width: "70%", left: "2.8%", position: "absolute" }}>
            Aren’t Dull UI & Boring Decks in PDF & PPT Hurting Your{" "}
            <span style={{ color: "#dafa42" }}>Pitch?</span>
          </p>
        </div>

        {/* <img className="prob-lap-bg" src={lapBg} alt="" /> */}
        <div
          style={{
            width: "100%",
            backgroundColor: "white",
            height: "0.8%",
            top: "18%",
            zIndex: "2",
            position: "absolute",
          }}
        />
        <div className="prob-shade" />

        {/* <div className="prob-l-grid">
          <div className="prob-l-inner-block1">
            <div className="prob-l-img-p">
              <img className="prob-l-img" src={logo1} alt="" />
            </div>

            <p className="prob-1-p-1">Promote Centric customer</p>
            <p className="prob-1-p-2">
              Customer center organization cross functional working team aligned
              business goals
            </p>
          </div>
          <div className="prob-l-inner-block2">
            <div className="prob-l-img-p">
              <img className="prob-l-img" src={logo2} alt="" />
            </div>

            <p className="prob-1-p-1">Create unified look and feel</p>
            <p className="prob-1-p-2">
              Consistent assortment pricing customer promise marketing Content
            </p>
          </div>
          <div className="prob-l-inner-block3">
            <div className="prob-l-img-p">
              <img className="prob-l-img" src={logo3} alt="" />
            </div>

            <p className="prob-1-p-1">Measure and analysis data</p>
            <p className="prob-1-p-2">
              Centralized Realtime management system providing right customer
            </p>
          </div>
          <div className="prob-l-inner-block4">
            <div className="prob-l-img-p">
              <img className="prob-l-img" src={logo4} alt="" />
            </div>

            <p className="prob-1-p-1">Design customer service</p>
            <p className="prob-1-p-2">
              Design Customer touchpoint interaction and engagement level with
              brand
            </p>
          </div>
        </div> */}
      </div>

      <div
        className="prob-arrow-div-parent"
        style={{
          // width: prob === 1 ? "35%" : "0%",
          // height: prob === 1 ? "38%" : "38%",
          width: "42%",
          height: "38%",
          clipPath: navID === 1 ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
          backgroundImage: `url(${arrow1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          bottom: "55%",
          // transitionDelay: "1s",
        }}
      >
        {/* <div className="prob-arrow-div">
          <img className="prob-arrow" src={arrow1} alt="" />
        </div> */}
        <p
          className="prob-arrow-text"
          style={{
            marginTop: "0%",
            opacity: navID === 1 ? "1" : "0",
            marginLeft: "45%",
          }}
        >
          <span>Irrelevant</span> Visuals
        </p>
      </div>

      <div
        className="prob-arrow-div-parent"
        style={{
          width: "42%",
          height: "40%",
          clipPath: navID === 1 ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
          backgroundImage: `url(${arrow2})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          bottom: "45%",
          left: "63.5%",
          scale: "0.9",
          transitionDelay: "1s",
        }}
      >
        <p
          className="prob-arrow-text"
          style={{
            marginLeft: "34%",
            marginTop: "10%",
            fontSize: "1.2vw",
            opacity: navID === 1 ? "1" : "0",
            // scale: "0.9",
          }}
        >
          <span>Inconsistent</span> Typography
        </p>
      </div>

      <div
        className="prob-arrow-div-parent"
        style={{
          width: "42%",
          height: "63%",
          clipPath: navID === 1 ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
          backgroundImage: `url(${arrow3})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          bottom: "10%",
          left: "63.5%",
          scale: "0.8",
          transitionDelay: "2s",
        }}
      >
        <p
          className="prob-arrow-text"
          style={{
            marginTop: "-25%",
            marginRight: "5%",
            opacity: navID === 1 ? "1" : "0",
            scale: "0.9",
            zIndex: "2",
            color: "white",
            position: "relative",
          }}
        >
          Low conversion
        </p>

        <p
          className="prob-arrow-text"
          style={{
            marginTop: "25.5%",
            marginLeft: "32%",
            // opacity: "0",
            scale: "0.9",
            zIndex: "2",
            animation: navID === 1 && "txt-anim 2.5s infinite",
            transition: "2s ease-out 5s ",
            opacity: navID === 1 ? "1" : "0",
          }}
        >
          Leads to <span>Drop</span> in sales
        </p>
        <div className="prob-vec-div">
          <div
            className="prob-vec-parent"
            style={{
              transition: "2s ease-out 1s ",
              animation: navID === 1 && "clip-anim 2.5s infinite",
            }}
          >
            <img
              className="prob-vec"
              src={vec}
              alt=""
              style={{
                opacity: navID === 1 ? "1" : "0",
                transitionDelay: "1.5s",
              }}
            />
          </div>

          {/* <div
            className="prob-vec-mask"
            style={{ width: prob === 1 ? "0%" : "100%" }}
          /> */}
        </div>
      </div>
      <div
        className="prob-arrow-div-parent"
        style={{
          width: "56%",
          height: "40%",
          clipPath: navID === 1 ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
          backgroundImage: `url(${arrow4})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          bottom: "5%",
          left: "50%",
          scale: "0.8",
          transitionDelay: "4s",
        }}
      >
        <p
          className="prob-arrow-text"
          style={{
            paddingTop: "7%",
            scale: "1.2",
            marginLeft: "51.5%",
            opacity: navID === 1 ? "1" : "0",
          }}
        >
          <span>Dull</span> Static Deck & UI
        </p>
      </div>

      <div className="prob-boring-div">
        <div
          className="prob-boring"
          style={{
            clipPath: navID === 1 ? "inset(0 0 0 0)" : "",
            transitionDelay: "3s",
            backgroundImage: `url(${boring})`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* <img className="prob-bore" src={boring} alt="" /> */}
          <p style={{ zIndex: "3", marginLeft: "19%" }}>Boring Content</p>
        </div>
      </div>

      <div
        className="prob-pdf"
        style={{
          width: navID === 1 ? "" : "0%",
          height: navID === 1 ? "" : "0%",
          backgroundImage: `url(${pdf})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          transitionDelay: "5s",
        }}
      >
        <div
          className="prob-pdf-txt"
          style={{ opacity: navID === 1 ? "1" : "0", transitionDelay: " 5.3s" }}
        >
          <p style={{ position: "absolute", marginLeft: "40%" }}>boring</p>
          <p
            style={{
              position: "absolute",
              marginLeft: "39.5%",
              fontSize: "0.8vw",
              top: "57%",
            }}
          >
            pdf <span style={{ color: "#B8B8B8" }}>presentation</span>
          </p>
        </div>
      </div>

      <div
        className="prob-pdf"
        style={{
          width: navID === 1 ? "15.5%" : "0%",
          height: navID === 1 ? "" : "0%",
          backgroundImage: `url(${ppt})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          bottom: "20%",
          transitionDelay: " 5s",
        }}
      >
        <div
          className="prob-pdf-txt"
          style={{ opacity: navID === 1 ? "1" : "0", transitionDelay: " 5.3s" }}
        >
          <p
            style={{
              position: "absolute",
              marginLeft: "40%",
              // transitionDelay: "5.5s",
            }}
          >
            boring
          </p>
          <p
            style={{
              position: "absolute",
              marginLeft: "39.5%",
              fontSize: "0.8vw",
              top: "57%",
              // transitionDelay: "5.5s",
            }}
          >
            ppt <span style={{ color: "#B8B8B8" }}>presentation</span>
          </p>
        </div>
      </div>
      <div className="prob-note" style={{ opacity: navID === 1 ? "1" : "0" }}>
        <p>*AS PER OUR FINDINGS</p>
      </div>
    </div>
  );
}
