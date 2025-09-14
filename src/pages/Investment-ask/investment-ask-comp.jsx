import React, { useState, useMemo } from "react";


//styles
import "./investment-ask-comp.scss";

//components
import ChartComp from "./chart-comp/chart-comp";


//imgs
import Logo from '../../img/extras/logo-img.png';
import circleVector from '../../img/extras/circle-vector.png';

import rectangleLeft1 from '../../img/ask/rectangle-left1.png';
import rectangleLeft2 from '../../img/ask/rectangle-left2.png';
import rectangleLeft3 from '../../img/ask/rectangle-left3.png';
import rectangleRight1 from '../../img/ask/rectangle-right1.png';
import rectangleRight2 from '../../img/ask/rectangle-right2.png';
import rectangleRight3 from '../../img/ask/rectangle-right3.png';
const Vector = 'https://assets1-bkcuadcwfqfkb5d3.z03.azurefd.net/template/rs-temp2/welcome/vector1.png';

// const circleVector = 'https://assets1-bkcuadcwfqfkb5d3.z03.azurefd.net/template/rs-temp2/our-ask/circle-vector.png';



export default function InvestmentAskComp({ NavID }) {

     const [hiddenLayer, setHiddenLayer] = useState(false);
     const [vectorAnime, setVectorAnime] = useState(false);
     const [chartIdCopy, setChartIdCopy] = useState(0);
     const [pieChartVisibility, setPieChartVisibility] = useState(false);
     const [fRequest, setFRequest] = useState(0);

     useMemo(() => {
          NavID === 10 && setTimeout(() => {
               setHiddenLayer(true)

          }, 100);
          // eslint-disable-next-line
     }, [NavID === 10]);

     useMemo(() => {
          hiddenLayer && setTimeout(() => {
               setVectorAnime(true)

          }, 1300);
          // eslint-disable-next-line
     }, [hiddenLayer]);

     useMemo(() => {
          if (chartIdCopy === 1 && fRequest === 0) {
               setTimeout(() => {
                    setFRequest(1)
               }, 1500);
          }
          else if (chartIdCopy === 2 && fRequest === 1) {
               setTimeout(() => {
                    setFRequest(2)
               }, 1500);
          }
          else if (chartIdCopy === 3 && fRequest === 2) {
               setTimeout(() => {
                    setFRequest(3)
               }, 1500);
          }
          else if (chartIdCopy === 4 && fRequest === 3) {
               setTimeout(() => {
                    setFRequest(4)
               }, 1500);
          }
     }, [chartIdCopy, fRequest])



     return (
          <div className="investment-ask-comp-main-container"  >

               <div className="vector-img-div">
                    <img src={Vector} alt="" className="vector-img" />
               </div>
               <img src={Logo} alt="" className="logo-img" />


               <div className="bar-vector-left"
                    style={{
                         transform: hiddenLayer && chartIdCopy < 5 ? 'translate(0%)' :
                              hiddenLayer && chartIdCopy === 5 && 'translate(-25%)',
                         gap: vectorAnime && chartIdCopy < 5 ? '2%' :
                              vectorAnime && chartIdCopy === 5 && '8%',
                    }}
               >
                    <img src={rectangleLeft1} alt="" className="bar-one-img" />
                    <img src={rectangleLeft2} alt="" className="bar-two-img" />
                    <img src={rectangleLeft3} alt="" className="bar-three-img" />

               </div>

               <div className="vector-left"
                    style={{
                         clip: hiddenLayer && !vectorAnime ? 'rect(0px, 58vw, 40vw, 0px)' :
                              hiddenLayer && vectorAnime && 'rect(0px, 58vw, 40vw, 58vw)'
                    }}
               >
                    <img src={Vector} alt="" className="vector-left-img" />
               </div>


               <div className="middle-section">
                    <div className="chart-circle"
                         style={{
                              backgroundImage: `url(${circleVector})`,
                              transform: hiddenLayer && 'scale(1)',
                              display: pieChartVisibility && 'none'
                         }}
                    />

                    <ChartComp
                         HiddenLayer={hiddenLayer}
                         PieChartVisibility={pieChartVisibility}
                         SetPieChartVisibility={setPieChartVisibility}
                         SetVectorAnime={setVectorAnime}
                         SetChartIdCopy={setChartIdCopy}
                    />
               </div>

               <div className="vector-right"
                    style={{
                         clip: hiddenLayer && !vectorAnime ? 'rect(0px, 58vw, 40vw, 0px)' :
                              hiddenLayer && vectorAnime && 'rect(0px, 0vw, 40vw, 0vw)'

                    }}
               >
                    <img src={Vector} alt="" className="vector-right-img" />
               </div>


               <div className="bar-vector-right"
                    style={{
                         transform: hiddenLayer && chartIdCopy < 5 ? 'translate(0%)' :
                              hiddenLayer && chartIdCopy === 5 && 'translate(25%)',

                         gap: vectorAnime && chartIdCopy < 5 ? '2%' :
                              vectorAnime && chartIdCopy === 5 && '8%',
                    }}
               >
                    <img src={rectangleRight1} alt="" className="bar-one-img" />
                    <img src={rectangleRight2} alt="" className="bar-two-img" />
                    <img src={rectangleRight3} alt="" className="bar-three-img" />
               </div>

               <div className="funding-request-heading">
                    <div className="slider"
                         style={{
                              transform: `translateY(-${fRequest * 100}%)`
                              // transform: `translateY(-400%)`

                         }}
                    >
                         <p className="ia-text text">Investment Ask</p>

                         <p className="eo-text text">Equity <span> &nbsp;Offered</span><br />
                              <span>10% Equity</span></p>

                         <p className="ri-text text"><span>Return</span> on Investment <br />
                              <span>5X</span> Return On Investment in <span>5 Years</span></p>

                         <p className="uop-text text">Use of <span>Proceeds</span><br />
                              <em>Product Development, Expand Our <br /> Marketing Efforts, And Scale Our Team.</em></p>

                         <p className="fr-text text"> <span>Funding </span>Required<br />
                              <span>Rs. 1 crore</span></p>
                    </div>
               </div>


          </div>
     )
}