import React,{useState,useEffect} from 'react';
import "./GraphBigComp.scss";
import GraphComp from "../Graph-Comp/graph-comp";
import BgImg from "../../img/graph-comp/Graphtype2.png";



const GraphBigComp = ({graphData}) => {

  const [flag,setFlag]=useState(false);
  // const [BgImgState,setBgImgState]=useState(false);

  // useEffect(()=>{
  //   if (BgImg.includes('Graphtype1')) {
  //     setBgImgState(true);
  //   }
  // },[])
  
  return (
    <div className='graph-big-comp-main' onMouseEnter={()=>{setFlag(true)}}>
      <img className='bg-big-comp-Img' src={BgImg} alt=""  />
      <div className="graph-comp-cont"
      //  style={{paddingBottom: !BgImgState && "0"}}
       >
        {graphData.map((val)=>{
          return(
            flag ?
            (<GraphComp
            ScaleSize={val.ScaleSize}
            Progress={val.Progress}
            LeftGFC={val.LeftGFC}
            LeftGSC={val.LeftGSC}
            RightGFC={val.RightGFC}
            RightGSC={val.RightGSC}
            TopC={val.TopC}
            PValue={val.PValue}
            PValueTxtC={val.PValueTxtC}
            PValueBG={val.PValueBG}
            flag={flag}
          />) :  
          (<GraphComp
          ScaleSize="1"
          Progress="0.02"
          LeftGFC={val.LeftGFC}
          LeftGSC={val.LeftGSC}
          RightGFC={val.RightGFC}
          RightGSC={val.RightGSC}
          TopC={val.TopC}
          PValue={val.PValue}
          PValueTxtC={val.PValueTxtC}
          PValueBG={val.PValueBG}
          flag={flag}
        />)
          )
        })}
   
       
        </div>
    </div>
  )
}

export default GraphBigComp;