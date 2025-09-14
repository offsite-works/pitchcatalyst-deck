import React,{useState,useEffect} from "react";
import "./financial-sum-comp.scss";

import PCLogo from "../../img/fin-page/pc-logo.png";
import Graph from "../../img/fin-page/top-graph.png";
import OE from "../../img/fin-page/OE1.png";
import EXP1 from "../../img/fin-page/exp1.png";
import FST from "../../img/fin-page/fs-text.png";
import BotText from "../../img/fin-page/bottom-text.png";
// import GraphBigCompTwo from "../../components/Graph2-Big-Comp/GraphBigCompTwo";
import GraphBiggerCompTwo from "../../components/GraphBiggerCompTwo/GraphBiggerCompTwo";
// import GraphBiggerComp from "../../components/Graph-BiggerComp/GraphBiggerComp";
// import Line from "../../img/graph-comp/growth-line.png";


const data= {
  graph1: [
    {
      graphData: [
        {
          ScaleSize: "1",
          Progress: "0.08",
          ProgressTwo: "0.12",
          LeftGFC: "FFDAD7",
          LeftGFCTwo: "E8FFA5",
          LeftGSC: "FF0000",
          LeftGSCTwo: "657401",
          RightGFC: "FFA5A5",
          RightGFCTwo: "FFDAD7",
          RightGSC: "4F0000",
          RightGSCTwo: "657301",
          TopC: "B95150",
          TopCTwo: "657401",
          PValue: "0.07",
          PValueTwo: "",
          PValueTxtC: "fff",
          // PValueBG: "000000",
        },
        {
          ScaleSize: "1",
          Progress: "0.14",
          ProgressTwo: "0.23",
          LeftGFC: "FFDAD7",
          LeftGFCTwo: "E8FFA5",
          LeftGSC: "FF0000",
          LeftGSCTwo: "657401",
          RightGFC: "FFA5A5",
          RightGFCTwo: "FFDAD7",
          RightGSC: "4F0000",
          RightGSCTwo: "657301",
          TopC: "B95150",
          TopCTwo: "657401",
          PValue: "1.49",
          PValueTwo: "",
          PValueTxtC: "fff",
          // PValueBG: "000000",
        },
        {
          ScaleSize: "1",
          Progress: "0.25",
          ProgressTwo: "0.34",
          LeftGFC: "FFDAD7",
          LeftGFCTwo: "E8FFA5",
          LeftGSC: "FF0000",
          LeftGSCTwo: "657401",
          RightGFC: "FFA5A5",
          RightGFCTwo: "FFDAD7",
          RightGSC: "4F0000",
          RightGSCTwo: "657301",
          TopC: "B95150",
          TopCTwo: "657401",
          PValue: "3.85",
          PValueTwo: "",
          PValueTxtC: "fff",
          // PValueBG: "000000",
        },
        {
          ScaleSize: "1",
          Progress: "0.35",
          ProgressTwo: "0.52",
          LeftGFC: "FFDAD7",
          LeftGFCTwo: "E8FFA5",
          LeftGSC: "FF0000",
          LeftGSCTwo: "657401",
          RightGFC: "FFA5A5",
          RightGFCTwo: "FFDAD7",
          RightGSC: "4F0000",
          RightGSCTwo: "657301",
          TopC: "B95150",
          TopCTwo: "657401",
          PValue: "7.62",
          PValueTwo: "",
          PValueTxtC: "fff",
          // PValueBG: "000000",
        },
        {
          ScaleSize: "1",
          Progress: "0.46",
          ProgressTwo: "0.65",
          LeftGFC: "FFDAD7",
          LeftGFCTwo: "E8FFA5",
          LeftGSC: "FF0000",
          LeftGSCTwo: "657401",
          RightGFC: "FFA5A5",
          RightGFCTwo: "FFDAD7",
          RightGSC: "4F0000",
          RightGSCTwo: "657301",
          TopC: "B95150",
          TopCTwo: "657401",
          PValue: "13.9",
          PValueTwo: "",
          PValueTxtC: "fff",
          // PValueBG: "000000",
        },
      ],
      arrY: [0, 5.0, 10.00, 15.00, 20.00, 25.00, 30.00,35.00,40.00,45.00,50.00],
      arrX: ["Year 1", "Year 2", "Year 3", "Year 4", "Year 5"],
      // title: "Line Wise Production (MAY-2023) VS (MAY-2024)",
      // tag: "Production",
    },
    {
      graphData: [
        {
          ScaleSize: "1",
          Progress: "0.55",
          LeftGFC: "FFDAD7",
          LeftGSC: "FF0000",
          RightGFC: "FFA5A5",
          RightGSC: "4F0000",
          TopC: "B95150",
          PValue: "836165",
          PValueTxtC: "fff",
          PValueBG: "323232",
        },
        {
          ScaleSize: "1",
          Progress: "0.68",
          LeftGFC: "FFDAD7",
          LeftGSC: "FF0000",
          RightGFC: "FFA5A5",
          RightGSC: "4F0000",
          TopC: "B95150",
          PValue: "990648",
          PValueTxtC: "fff",
          PValueBG: "323232",
        },
        {
          ScaleSize: "1",
          Progress: "0.57",
          LeftGFC: "FFDAD7",
          LeftGSC: "FF0000",
          RightGFC: "FFA5A5",
          RightGSC: "4F0000",
          TopC: "B95150",
          PValue: "858602",
          PValueTxtC: "fff",
          PValueBG: "323232",
        },
        {
          ScaleSize: "1",
          Progress: "0.32",
          LeftGFC: "FFDAD7",
          LeftGSC: "FF0000",
          RightGFC: "FFA5A5",
          RightGSC: "4F0000",
          TopC: "B95150",
          PValue: "539261",
          PValueTxtC: "fff",
          PValueBG: "323232",
        },
        {
          ScaleSize: "1",
          Progress: "0.025",
          LeftGFC: "FFDAD7",
          LeftGSC: "FF0000",
          RightGFC: "FFA5A5",
          RightGSC: "4F0000",
          TopC: "B95150",
          PValue: "20805",
          PValueTxtC: "fff",
          PValueBG: "323232",
        },
      ],
       arrY: [0, 5.0, 10.00, 15.00, 20.00, 25.00, 30.00,35.00,40.00,45.00,50.00],
      arrX: ["Year 1", "Year 2", "Year 3", "Year 4", "Year 5"],
      // title: "Line Wise Production (MAY-2024)",
      // tag: "Production",
    },
  ]
};


const FinancialSumComp=({navID})=>{
    const [count,setCount]=useState(0);
    useEffect(()=>{
      
  
      if(navID === 5){
        if(count === 0){
        setTimeout(()=>{
          setCount(1);
        },1000)
      }
      }
    
  
      // eslint-disable-next-line
    })

    return(
        <div className="fin-com-main">
        <div className="fcm1">
            <div className="fcm-div1">
                <img className="fcm-pc-logo" src={PCLogo} alt="" />
                <h2>Financial Summary</h2>
            </div>
            <div className="fcm-div2">
                <p>All figures in INR wherever applicable</p>
                <div className="fcm-div2-inner">

                    <div className="fcmdi-1 com-fcmdi">
                        <h3>Valuation Technique</h3>
                        <p>DCF Method</p>
                        <p>In crores</p>
                    </div>
                    <div className="fcmdi-2 com-fcmdi">
                    <h3>Valuation Amount</h3>
                        <p>20,15,04,188.87</p>
                        <p>20.15</p>
                    </div>
                </div>
            </div>
            <div className="fcm12-outer-div">
            <div className="fcm12-div1">
            <div className="fcm12d1-outer">
            <div className="fcm12d1">
                <p>Particulars (in crores)</p>
                <p>Total Revenue</p>
                <p>Total Expenses</p>
                <p>PAT</p>
            </div>
            </div>
            <div className="fcm12d2-outer">
            <div className="fcm12d2">
                <div className="fcm-pp1">
                    <p>Year 1</p>
                    <p>Year 2</p>
                    <p>Year 3</p>
                    <p>Year 4</p>
                    <p>Year 5</p>
                </div>
                <div className="fcm-pp1">
                       <p>3.30</p>
                    <p>8.96</p>
                    <p>16.74</p>
                    <p>27.88</p>
                    <p>44.79</p>
                </div>
                <div className="fcm-pp1">
                       <p>3.20</p>
                    <p>6.97</p>
                    <p>11.61</p>
                    <p>17.72</p>
                    <p>26.15</p>
                </div>
                <div className="fcm-pp1">
                       <p>0.07</p>
                    <p>1.49</p>
                    <p>3.85</p>
                    <p>7.62</p>
                    <p>13.98</p>
                </div>
            </div>
            </div>
         </div>
         <div className="fcm12-div2">
            <div className="fcm12d21"></div>
            <div className="fcm12d22"></div>
         </div>
            </div>
            <div className="fcm12-outer-div less-margin">
            <div className="fcm12-div1">
            <div className="fcm12d1-outer fcm-next">
            <div className="fcm12d1">
                <p>Particulars</p>
                <p>EBITA %</p>
                <p>PAT %</p>
            </div>
            </div>
            <div className="fcm12d2-outer fcm-next">
            <div className="fcm12d2">
                <div className="fcm-pp1">
                    <p>Year 1</p>
                    <p>Year 2</p>
                    <p>Year 3</p>
                    <p>Year 4</p>
                    <p>Year 5</p>
                </div>
                <div className="fcm-pp1">
                       <p>2.99%</p>
                    <p>22.21%</p>
                    <p>30.65%</p>
                    <p>36.45%</p>
                    <p>41.61%</p>
                </div>
                <div className="fcm-pp1">
                       <p>2.24%</p>
                    <p>16.66%</p>
                    <p>22.99%</p>
                    <p>27.34%</p>
                    <p>31.21%</p>
                </div>
            </div>
            </div>
         </div>
         <div className="fcm12-div2">
            <div className="fcm12d21"></div>
            <div className="fcm12d22"></div>
         </div>
            </div>
            <div className="fcm-lower-most">
                <div className="fcmlm-div1">
                    <div className="fcmlm-pp1">
                    <p>Pre money valuation</p>
                    <p>20,15,04,189</p>
                    </div>
                    <div className="fcmlm-pp1">
                    <p>Amount raised</p>
                    <p>2,00,00,000</p>
                    </div>
                    <div className="fcmlm-pp1">
                    <p>Post money valuation</p>
                    <p>20,15,04,189</p>
                    </div>
                    <div className="fcmlm-pp1">
                    <p>Equity Dilution</p>
                    <p>9.03%</p>
                    </div>
                </div>
                <div className="fcmlm-div2">
                <div className="fcmlm-pp1">
                    <p>Marketing</p>
                    <p>20%</p>
                    </div>
                    <div className="fcmlm-pp1">
                    <p>Technology</p>
                    <p>20%</p>
                    </div>
                    <div className="fcmlm-pp1">
                    <p>R & D</p>
                    <p>10%</p>
                    </div>
                    <div className="fcmlm-pp1">
                    <p>Team Building</p>
                    <p>10%</p>
                    </div>
                    <div className="fcmlm-pp1">
                    <p>Business Expansion</p>
                    <p>40%</p>
                    </div>
                    <div className="fcmlm-pp1">
                    <p>Total</p>
                    <p style={{color:"#DAFA42"}}>100%</p>
                    </div>
                </div>
            </div>
        </div>

        <div className="fcm2">
         
         <div className="fcm2-top-card">
            <div className="fcm2-top-card-outer">
                <div className="fcm2-top-card-inner">
                    <img className="fin-graph1" src={Graph} alt="" />
                    <img className="oe1" src={OE} alt="" />
                    <div className="exp1-div" style={{clipPath: count >=1 && "rect(0px 40vw 2000px 0px)"}}>
                        <img className="exp1-graph" src={EXP1} alt="" />
                    </div>
                </div>
            </div>
         </div>
         <div className="fcm2-top-card">
            <div className="fcm2-top-card-outer fcm2-top-card-outer-new">
                <div className="fcm2-top-card-inner">
                {/* <div className="gl-cont">
                <img className="growth-line" src={Line} alt="" />
                </div> */}
                <img className="fst-text" src={FST} alt="" />
                <img className="bot-text" src={BotText} alt="" />
                <div className="graphyRB-comps">
              <div className="graphy-outer-div">
                <GraphBiggerCompTwo
                  graphData={data.graph1[0].graphData}
                  arrY={data.graph1[0].arrY}
                  arrX={data.graph1[0].arrX}
                  graphName={data.graph1[0].tag}
                  navID={navID}
                />
              </div>
           
            </div>
                </div>
            </div>
         </div>

        </div>
         
        </div>
    )
}

export default FinancialSumComp;