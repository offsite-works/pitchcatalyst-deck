import React, { useState, useMemo } from "react";
//styls
import "./market-opportunity-comp.scss";

// components
import DescriptionComp from "./Nested-Comp/description-comp/description-comp";

// imgs
import bgImg from '../../img/market-opportunity/MARKET-OPOORTUNITY.png';
import Logo from '../../img/extras/logo-img.png';



const MarketOpportunityComp = ({ NavID }) => {
  const [hiddenLayer, setHiddenLayer] = useState(false);
  useMemo(() => {
    NavID === 3 && setTimeout(() => {
      setHiddenLayer(true)

    }, 100);
    // eslint-disable-next-line
  }, [NavID === 3]);
  return (
    <div className="market-opportunity-comp-main-container"
      style={{
        backgroundImage: `url(${bgImg})`,
      }}
    >
      {/* ------------------------------------------------- */}

      {/* <div className="hidden-layer"
        onMouseOver={() => {
          setHiddenLayer(true)
        }}
        style={{
          display: hiddenLayer || NavID === 3 ? 'none' : ''
        }}
      /> */}
      <img src={Logo} alt="" className="logo-img" />

      {/* ------------------------------------------------- */}

      <div className="middle-container">
        <div className="left-section">
          <div className="top-div">
            <div className="heading-div">
              <span className="text-span1">Market Opportunity</span>
            </div>

          </div>

          <div className="bottom-div">
            <div className="target-audiance-section">
              <h4>Target Audiance:</h4>
              <p>Pitch Catalyst serves businesses of all sizes, from startups to large enterprises, across all industries. Our solution is ideal for any company aiming to create impactful presentations, whether to secure investment or boost marketing efforts.</p>
              <div className="information">
                <p>Information</p>
                <div className="bar-main">
                  <span className="span1"
                    style={{
                      transform: hiddenLayer && 'scaleX(1)',
                    }}
                  > 20%</span>
                  <span className="span2"
                    style={{
                      transform: hiddenLayer && 'scaleX(1)',
                    }}
                  > 30%</span>
                  <span className="span3"
                    style={{
                      transform: hiddenLayer && 'scaleX(1)',
                    }}
                  > 50%</span>

                </div>
                <div className="bar-content"
                  style={{
                    opacity: hiddenLayer && '1',
                  }}
                >
                  <p className="p1">Large Enterprises</p>
                  <p className="p2">SMEs</p>
                  <p className="p3">Startups</p>

                </div>
              </div>
            </div>

            <div className="market-trends-section">
              <h4>Market Trends:</h4>
              <p>The growing demand for visually appealing, interactive presentations is driving the need for innovative solutions. Companies recognize the importance of engaging presentations in achieving business success.</p>
              <div className="information">
                <p>Information</p>
                <div className="bar-main">
                  <span className="span1"
                    style={{
                      opacity: hiddenLayer && '1',
                    }}
                  >
                    <span className="text"
                      style={{
                        transform: hiddenLayer && 'scaleX(1)',
                      }}
                    >80% Digital-first strategy adoption.</span>
                  </span>
                  <span className="span2"
                    style={{
                      opacity: hiddenLayer && '1',
                    }}
                  >
                    <span className="text"
                      style={{
                        transform: hiddenLayer && 'scaleX(1)',
                      }}
                    >65% Increased focus on engaging content.</span>
                  </span>
                  <span className="span3"
                    style={{
                      opacity: hiddenLayer && '1',
                    }}
                  >
                    <span className="text"
                      style={{
                        transform: hiddenLayer && 'scaleX(1)',
                      }}
                    >70% Industry-wide demand for presentation tools.</span>
                  </span>

                </div>

              </div>
            </div>
          </div>
        </div>
        <div className="right-section">
          <DescriptionComp
            HiddenLayer={hiddenLayer}
          />
        </div>

      </div>



    </div>
  );
};

export default MarketOpportunityComp;



