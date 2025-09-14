import React from 'react';
import "./GraphBiggerComp.scss";
import GraphBigComp from '../Graph-Big-Comp/GraphBigComp';


const GraphBiggerComp = ({graphData,arrY,arrX,graphName}) => {
  return (
    <div className='graph-bigger-comp'>
      <div className="gbc-top-cont">
        <div className="y-axis">
      {arrY.map((val)=>{
       return <p>{val}</p>
      })}
        </div>
      <GraphBigComp graphData={graphData}/>
      </div>
      <div className="gbc-bottom-cont">
        <div className="x-axis-heading">
          {arrX.map((val)=>{
            return(<p>{val}</p>)
          })}
        </div> 
        <div className="graph-x-Name">
          <h2>{graphName}</h2>
          <p>Classified Confidential</p>
        </div>
      </div>
    </div>
  )
}

export default GraphBiggerComp;
