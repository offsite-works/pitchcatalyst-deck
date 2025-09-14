import React, { useState } from "react";

//styles
import "./welcome-comp.scss";

// components
import SliderComp from "./slider-comp/Slider-Comp";

//data
import { WELCOME_DATA } from "./welcome";

// imgs
import gridVector from '../../img/welcome/Perspective-grid.png';
import logoImg from '../../img/extras/logo-img.png';

export default function WelcomeComp(props) {

  const currentDate = new Date();
  const month = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  let currentMonth = month[currentDate.getMonth()];

  const [slideID1, setSlideID1] = useState(4)
  const [slideID2, setSlideID2] = useState(3)
  const [slideID3, setSlideID3] = useState(2)
  const [slideID4, setSlideID4] = useState(1)
  const [slideID5, setSlideID5] = useState(0)



  return (
    <div className="welcome-comp-main-container" >
      <div className="bottom-grid">
        <img src={gridVector} alt="" className="grid-vector" />
      </div>
      <div className="ellipse-vector" />

      <div className="top-heading-section">
        <img src={logoImg} alt="" className="company-logo" />
        <p className="heading">
          <span className="span1" >"Fueling the Next Wave of</span> <span className="span2">Innovation”</span>
        </p>
        <p className="sub-heading">Ishrat Gupta, CEO & Co-founder</p>
      </div>

      <div className="deck-slider-section">
        <div className="inner-style">

          <div className="right-slide-one">
            <div className="inner-section">
              <div className="slider">
                <SliderComp
                  SlideID={slideID1}
                  SetSlideID={setSlideID1}
                />
              </div>
            </div>
          </div>

          <div className="right-slide-two">
            <div className="inner-section">
              <div className="slider">
                <SliderComp
                  SlideID={slideID2}
                  SetSlideID={setSlideID2}
                />
              </div>
            </div>
          </div>

          <div className="main-slide">
            <div className="inner-section">
              <div className="slider">
                <SliderComp
                  SlideID={slideID3}
                  SetSlideID={setSlideID3}
                />
              </div>
              <div className="name-div">
                <div className="gradient-div"
                  style={{
                    transform: `rotate(${slideID3 * 90}deg)`,
                    transition: slideID3 === 0 && '0s',
                    animation: slideID3 === 0 && "1.6s gradientKF ease-in-out infinite"
                  }}
                />


                <div className="name-text">
                  <div className="bg-div" />

                  {
                    WELCOME_DATA.map((item, i) =>
                      <p className="cover-name"
                        style={{
                          opacity: ((WELCOME_DATA.length - 1) - slideID3) === i && 1
                        }}
                      >{item.name}</p>
                    )
                  }
                </div>
              </div>
            </div>
          </div>

          <div className="left-slide-one">
            <div className="inner-section">
              <div className="slider">
                <SliderComp
                  SlideID={slideID4}
                  SetSlideID={setSlideID4}
                />
              </div>
            </div>
          </div>

          <div className="left-slide-two">
            <div className="inner-section">
              <div className="slider">
                <SliderComp
                  SlideID={slideID5}
                  SetSlideID={setSlideID5}
                />
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="footer-section">
        <p className="contact-info">
          <span className="email">ishrat@pitchcatalyst.com</span>
          <span className="phone">Contact - +91 98117 50002</span>
        </p>
        <div className="btn-section">
          <a href="https://pitchcatalyst.com/" target="_blank" rel='noreferrer'>
            www.pitchcatalyst.com
          </a>
        </div>
        <p className="current-date">Date: {currentMonth}{" "}{currentDate.getFullYear()}</p>
      </div>

    </div>
  );
}