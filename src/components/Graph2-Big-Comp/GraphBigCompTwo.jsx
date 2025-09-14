import React, { useState, useEffect } from 'react';
import "./GraphBigCompTwo.scss";
import GraphComp from "../Graph-Comp/graph-comp";
import BgImg from "../../img/graph-comp/Graphtype1.png";

const GraphBigCompTwo = ({ graphData, count, navID }) => {
  const [flag, setFlag] = useState(false);
  // eslint-disable-next-line
  const [BgImgState, setBgImgState] = useState(false);

  useEffect(() => {
    if (BgImg.includes('Graphtype1')) {
      setBgImgState(true);
    }
  }, [])

  useEffect(() => {
    if (navID === 5) {
      setTimeout(() => {
        setFlag(true);
      }, 2000)
    }
  })

  return (
    <div className='graph-big-comp-main2'>
      <img className='bg-big-comp-Img2' src={BgImg} alt="" />
      <div className="graph-comp-cont2"
      //  style={{paddingBottom: !BgImgState && "0"}}
      >
        {graphData.map((val) => {
          return (
            flag ?
              (<div className="multiple-graph" style={{ width: count === 1 && "7.2vw" }}>
                <GraphComp
                  ScaleSize={val.ScaleSize}
                  Progress={val.ProgressTwo}
                  LeftGFC={val.LeftGFCTwo}
                  LeftGSC={val.LeftGSCTwo}
                  RightGFC={val.RightGFCTwo}
                  RightGSC={val.RightGSCTwo}
                  TopC={val.TopCTwo}
                  // PValue={val.PValueTwo}
                  PValueTxtC={val.PValueTxtC}
                  // PValueBG={val.PValueBG}
                  flag={flag}

                />
                <GraphComp
                  ScaleSize={val.ScaleSize}
                  Progress={val.Progress}
                  LeftGFC={val.LeftGFC}
                  LeftGSC={val.LeftGSC}
                  RightGFC={val.RightGFC}
                  RightGSC={val.RightGSC}
                  TopC={val.TopC}
                  // PValue={val.PValue}
                  PValueTxtC={val.PValueTxtC}
                  // PValueBG={val.PValueBG}
                  flag={flag}
                  count={count}
                />
              </div>) :
              (<div className="multiple-graph">
                <GraphComp
                  ScaleSize="1"
                  Progress="0.02"
                  LeftGFC={val.LeftGFC}
                  LeftGSC={val.LeftGSC}
                  RightGFC={val.RightGFC}
                  RightGSC={val.RightGSC}
                  TopC={val.TopC}
                  // PValue={val.PValue}
                  PValueTxtC={val.PValueTxtC}
                  // PValueBG={val.PValueBG}
                  flag={flag}
                />
                <GraphComp
                  ScaleSize="1"
                  Progress="0.02"
                  LeftGFC={val.LeftGFC}
                  LeftGSC={val.LeftGSC}
                  RightGFC={val.RightGFC}
                  RightGSC={val.RightGSC}
                  TopC={val.TopC}
                  // PValue={val.PValue}
                  PValueTxtC={val.PValueTxtC}
                  // PValueBG={val.PValueBG}
                  flag={flag}
                />
              </div>)
          )
        })}


      </div>
    </div>
  )
}

export default GraphBigCompTwo
