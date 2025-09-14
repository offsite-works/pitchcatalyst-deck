import React, { useState } from "react";
// import { Tilt } from "react-tilt";
import "./competitive-landscape-comp.scss";
import Cl1 from "../../img/cl/cl1.png";
import Cl2 from "../../img/cl/cl2.png";
import Cl3 from "../../img/cl/cl3.png";
import Cl4 from "../../img/cl/cl4.png";
import Cl5 from "../../img/cl/cl5.png";
import Cl6 from "../../img/cl/cl6.png";

const CompetitiveLandscape = ({ navID }) => {
  const [clAnim, setClAnim] = useState(true);

  const CLData = [
    {
      id: 1,
      media: Cl1,
    },
    {
      id: 2,
      media: Cl2,
    },
    {
      id: 3,
      media: Cl3,
    },
  ];
  const CLData2 = [
    {
      id: 4,
      media: Cl4,
    },
    {
      id: 5,
      media: Cl5,
    },
    {
      id: 6,
      media: Cl6,
    },
  ];

  return (
    <div className="competitiveLandscapeWrapper">
      <div className="clLeft">
        <div className="cllHeading">
          Competitive <br /> landscape
        </div>
        <div className="cllTextWrapper">
          <div className="cllTextOne">
            <p className="cllParaOne">
              <span className="spanYellowBig">Competitor Analysis : </span>{" "}
              While traditional presentation tools like{" "}
            </p>
            <p className="cllParaTwo">
              <span className="spanRed">POWERPOINT </span> and{" "}
              <span className="spanBlue">PREZI</span> dominate the market, they
              lack the
            </p>
            <p className="cllParaThree">
              interactivity and engagement features that{" "}
              <span className="spanYellowBig"> Pitch Catalyst</span>
            </p>
            <p className="cllParaFour">
              offers. Our direct competitors include companies like Canva and
            </p>
            <p className="cllParaFive">
              Visme, but Pitch Catalyst’s focus on fully
              <span className="spanYellowSmall">
                {" "}
                customizable, interactive
              </span>
            </p>
            <p className="cllParaSix">
              <span className="spanYellowSmall">presentations</span> sets us
              apart.
            </p>
            <p className="cllParaSeven">
              <span className="spanYellowBig">Differentiation: </span>
              Pitch Catalyst’s unique blend of
            </p>
            <p className="cllParaEight">
              {" "}
              interactive elements, device responsiveness, and real
            </p>

            <p className="cllParaNine">
              {" "}
              -time feedback capabilities give us a competitive edge,
            </p>
            <p className="cllParaTen">
              allowing us to offer a superior presentation experience.
            </p>
          </div>
          <div className="cllTextTwo">
            <p
              className="cllParaOne"
              style={{
                clip: navID >= 7 && "rect(0px, 40vw, 4vw, 0px)",
              }}
            >
              <span className="spanYellowBig">Competitor Analysis : </span>{" "}
              While traditional presentation tools like{" "}
            </p>
            <p
              className="cllParaTwo"
              style={{
                clip: navID >= 7 && "rect(0px, 40vw, 4vw, 0px)",
                transitionDelay: navID >= 7 && "1s",
              }}
            >
              <span className="spanRed">POWERPOINT </span> and{" "}
              <span className="spanBlue">PREZI</span> dominate the market, they
              lack the
            </p>
            <p
              className="cllParaThree"
              style={{
                clip: navID >= 7 && "rect(0px, 40vw, 4vw, 0px)",
                transitionDelay: navID >= 7 && "2s",
              }}
            >
              interactivity and engagement features that{" "}
              <span className="spanYellowBig"> Pitch Catalyst</span>
            </p>
            <p
              className="cllParaFour"
              style={{
                clip: navID >= 7 && "rect(0px, 40vw, 4vw, 0px)",
                transitionDelay: navID >= 7 && "3s",
              }}
            >
              offers. Our direct competitors include companies like Canva and
            </p>
            <p
              className="cllParaFive"
              style={{
                clip: navID >= 7 && "rect(0px, 40vw, 4vw, 0px)",
                transitionDelay: navID >= 7 && "4s",
              }}
            >
              Visme, but Pitch Catalyst’s focus on fully
              <span className="spanYellowSmall">
                {" "}
                customizable, interactive
              </span>
            </p>
            <p
              className="cllParaSix"
              style={{
                clip: navID >= 7 && "rect(0px, 40vw, 4vw, 0px)",
                transitionDelay: navID >= 7 && "5s",
              }}
            >
              <span className="spanYellowSmall">presentations</span> sets us
              apart.
            </p>
            <p
              className="cllParaSeven"
              style={{
                clip: navID >= 7 && "rect(0px, 40vw, 4vw, 0px)",
                transitionDelay: navID >= 7 && "5.5s",
              }}
            >
              <span className="spanYellowBig">Differentiation: </span>
              Pitch Catalyst’s unique blend of
            </p>
            <p
              className="cllParaEight"
              style={{
                clip: navID >= 7 && "rect(0px, 40vw, 4vw, 0px)",
                transitionDelay: navID >= 7 && "6.5s",
              }}
            >
              {" "}
              interactive elements, device responsiveness, and real
            </p>

            <p
              className="cllParaNine"
              style={{
                clip: navID >= 7 && "rect(0px, 40vw, 4vw, 0px)",
                transitionDelay: navID >= 7 && "7.5s",
              }}
            >
              {" "}
              -time feedback capabilities give us a competitive edge,
            </p>
            <p
              className="cllParaTen"
              style={{
                clip: navID >= 7 && "rect(0px, 40vw, 4vw, 0px)",
                transitionDelay: navID >= 7 && "8.5s",
              }}
            >
              allowing us to offer a superior presentation experience.
            </p>
          </div>
        </div>
      </div>
      <div className="clRight">
        <div className="clrBox">
          <div className="clrInnerBox">
            <div className="clrUpperItems">
              {CLData.map((item) => {
                return (
                  <div
                    className="upperItemOuter"
                    onMouseEnter={() => setClAnim(item.id)}
                    onMouseLeave={() => setClAnim(0)}
                  >
                    <div className="upperItem" key={item.id}>
                      <img src={item.media} alt="" />
                    </div>
                    <div
                      className="rotatingItem"
                      style={{
                        animation:
                          item.id === clAnim &&
                          "rotate 3s ease infinite alternate",
                      }}
                    />
                  </div>
                );
              })}
            </div>
            <div className="clrLowerItems">
              {CLData2.map((item) => {
                return (
                  <div
                    className="upperItemOuter"
                    onMouseEnter={() => setClAnim(item.id)}
                    onMouseLeave={() => setClAnim(0)}
                  >
                    <div className="upperItem" key={item.id}>
                      <img src={item.media} alt="" />
                    </div>
                    <div
                      className="rotatingItem"
                      style={{
                        animation:
                          item.id === clAnim &&
                          "rotate 3s ease infinite alternate",
                        background:
                          "linear-gradient(321deg, rgba(218,250,66,0.6418942577030813) 22%, rgba(11,11,11,0.804359243697479) 43%)",
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitiveLandscape;
