import React, { useState, useEffect } from "react";

//styles
import "./solution-comp.scss";
import SideLogo from "../../img/solution/side-logo.png";
import UpperLogo from "../../img/solution/upperLogo.png";
import SolutionUpperBg from "../../img/solution/solutionUpperBg.png";
import SolutionLowerBg from "../../img/solution/solutionLowerBg.png";
import SolutionSlide1 from "../../img/solution/sSlide1.png";
import SolutionSlide2 from "../../img/solution/sSlide2.png";
import SolutionSlide3 from "../../img/solution/sSlide3.png";
import SolutionSlide4 from "../../img/solution/sSlide4.png";
import SolutionSlide5 from "../../img/solution/sSlide5.png";
import SolutionSlide6 from "../../img/solution/sSlide6.png";
const BmLine =
  "https://rentblob.blob.core.windows.net/template/travel/bm-line.png";

export default function SolutionComp({ navID }) {
  const [bmAnim, setbmAnim] = useState(0);

  const bmData = [
    {
      id: 1,
      title: "Customization",
      text: "Presentations can be tailored to specific interests and preferences, allowing content to be customized for different stakeholders, making each pitch more relevant and effective.",
      media: SolutionSlide1,
    },
    {
      id: 2,
      title: "Immersive Experience",
      text: "Viewers can interact with content, explore additional information, and navigate through sections at their own pace, leading to a more immersive and engaging experience.",
      media: SolutionSlide2,
    },
    {
      id: 3,
      title: "Effective Data Visualization ",
      text: "Through interactive charts, graphs, and infographics, complex information is conveyed more effectively, enabling better understanding and interpretation of key data points.",
      media: SolutionSlide3,
    },
    {
      id: 4,
      title: "Real-Time Feedback ",
      text: "Incorporating interactive polls, surveys, or feedback forms within presentations allows for real-time feedback collection, providing valuable insights from the audience.",
      media: SolutionSlide4,
    },
    {
      id: 5,
      title: "Dynamic Updates",
      text: "Presentations can be updated dynamically to reflect the latest information, market trends, or project developments, ensuring they are always current and relevant.",
      media: SolutionSlide5,
    },
    {
      id: 6,
      title: "Competitive Differentiation",
      text: "By leveraging these interactive elements, our presentations stand out from competitors, leaving a lasting impression on investors or stakeholders.",
      media: SolutionSlide6,
    },
  ];

  useEffect(() => {
    if (navID === 2) {
      setTimeout(() => {
        setbmAnim(1);
      }, 600);
    }
  }, [navID]);
  const handleBmNext = () => {
    if (bmAnim === 6) {
      setbmAnim(6);
    } else {
      setbmAnim((p) => p + 1);
    }
  };
  const handleBmPrev = () => {
    if (bmAnim === 1) {
      setbmAnim(1);
    } else {
      setbmAnim((p) => p - 1);
    }
  };

  return (
    <div className="bm-wrapper">
      <img src={SolutionUpperBg} alt="" className="sUpperBg" />
      <img src={SolutionLowerBg} alt="" className="sLowerBg" />
      <div className="bm-heading">
        <h2>
          Solution <img src={UpperLogo} alt="" className="headingLogo" />
        </h2>
        <p>
          <span> Pitch Catalyst</span> transforms presentations with{" "}
          <span>
            {" "}
            interactive, innovative designs, empowering you to present ideas
          </span>{" "}
          more effectively and impressively.
        </p>
      </div>
      <div className="bm-card-main">
        {bmData.map((item) => {
          return (
            <div
              className="bm-card"
              key={item.id}
              style={{
                transform: bmAnim >= item.id && "translateY(0)",
                rotate: bmAnim >= item.id + 1 && `${item.id * 1.2 - 1}deg`,
              }}
            >
              <div className="bm-card-left">
                <div className="bmc-left">
                  <img src={SideLogo} alt="" />
                </div>
                <div className="bmc-right">
                  <h2>{item.title}</h2>
                  <hr />
                  <p>{item.text}</p>
                  <div className="bm-arrow">
                    {/* <GoArrowRight /> */}0{item.id}
                  </div>
                </div>
              </div>
              <div className="bm-card-right">
                <img src={BmLine} alt="" className="bm-line" />
                <img src={item.media} alt="" className="bmc-right-img" />
                <div
                  className="bm-btn-prev"
                  onClick={handleBmPrev}
                  style={{
                    opacity: item.id === 1 && 0,
                  }}
                >
                  Previous
                </div>
                <div
                  className="bm-btn-next"
                  onClick={handleBmNext}
                  style={{
                    opacity: item.id === 6 && 0,
                  }}
                >
                  Next
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="bm-card-dot">
        {bmData.map((item, i) => (
          <div
            key={i}
            className="bm-dot"
            onClick={() => setbmAnim(i + 1)}
            style={{
              backgroundColor: bmAnim === i + 1 && "#dafa42",
            }}
          />
        ))}
      </div>
    </div>
  );
}
