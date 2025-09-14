import React,{useState,useEffect} from "react";

// styles
import "./road-map-comp.scss";

import Bg1 from "../../img/roadmap/roadMapBg1.png";
import Roadmap from "../../img/roadmap/roadMap.png";
import Expansion from "../../img/roadmap/expansion.png";
import Idea from "../../img/roadmap/idea.png";
import Startup from "../../img/roadmap/startup.png";
import PCText from "../../img/roadmap/pc-text.png";
import PCLogo from "../../img/extras/logo-img.png";


export default function RoadMapComp({ navID }) {

  const [count,setCount]=useState(0);
  
  useEffect(()=>{
    

    if(navID === 6){
      if(count === 0){
      setTimeout(()=>{
        setCount(1);
      },500)
    }
      
    }

    if(count === 1){
      setTimeout(()=>{
        setCount(2);
      },2000)
    }
    if(count === 2){
      setTimeout(()=>{
        setCount(3);
      },1200)
  }
  if(count === 3){
    setTimeout(()=>{
      setCount(4);
    },1200)
}
if(count === 4){
  setTimeout(()=>{
    setCount(5);
  },1200)
}
if(count === 5){
  setTimeout(()=>{
    setCount(6);
  },1200)
}
  
    // eslint-disable-next-line
  })

  return (
    <div className="road-map-comp-main-container" >
    <img className="rd-map-pc-logo" src={PCLogo} alt="" />
     <img className="roadmap-bg1" src={Bg1} alt="" style={{transform:count>=1 && "scale(1)"}} />
     <div className="roadmap-cont" style={{clipPath:count >=2 && "rect(0px 150vw 2000px 0px)"}}>
     <img className="roadmap" src={Roadmap} alt="" />
     </div>
     <div className="roadmap-heading" style={{clipPath:count >=1 && "rect(0px 17vw 2000px 0px)"}}>
      <h1>Roadmap & <br /> Future Map</h1>
     </div>
     <img className="pc-text-rd" src={PCText} alt="" style={{transform:count>=6 && "translate(-50%,-40%) scale(1)"}} />
     <div className="roadmap-div1 roadmap-com" style={{transform:count>=3 && "scale(1)"}}>
     <div className="roadmap-com-inner">
     <div className="rd-map-inner-div1">
       <h2>CURRENT STATUS:</h2>
       <img className="rd-map-img" src={Idea} alt="" />
       </div>
       <p>Pitch Catalyst is fully operational and <br /> continuously updated based on user <br /> feedback and trends.</p>
       </div>
     </div>
     <div className="roadmap-div2 roadmap-com" style={{transform:count>=4 && "scale(1)"}}>
     <div className="roadmap-com-inner">
     <div className="rd-map-inner-div1">
       <h2>FUTURE FEATURES:</h2>
       <img className="rd-map-img rd-start" src={Startup} alt="" />
       </div>
       <p> <span></span> AI Personalization: Tailor content <br /> recommendations using AI </p>
       <p style={{marginTop:"0.5vw"}}> <span></span> Advanced Analytics: Track and optimize <br /> audience engagement </p>
       <p style={{marginTop:"0.5vw"}}> <span></span> Global Expansion: Launch in Europe <br /> and Asia.. </p>
       </div>
     </div>
     <div className="roadmap-div3 roadmap-com" style={{transform:count>=5 && "scale(1)"}}>
     <div className="roadmap-com-inner">
     <div className="rd-map-inner-div1">
       <h2>LONG-TERM VISION:</h2>
       <img className="rd-map-img" src={Expansion} alt="" />
       </div>
       <p>To be the leading platform for interactive presentations, empowering businesses globally.</p>
       </div>
     </div>
    </div>
  );
}
