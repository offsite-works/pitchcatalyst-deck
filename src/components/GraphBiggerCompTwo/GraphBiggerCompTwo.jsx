import React,{useState,useEffect} from 'react';
import "./GraphBiggerCompTwo.scss";
import GraphBigCompTwo from '../Graph2-Big-Comp/GraphBigCompTwo';


const GraphBiggerCompTwo = ({graphData,arrY,arrX,graphName,count,currentPage,navID}) => {

  const [counter,setCounter]=useState(0);

  return (
    <div className='graph-bigger-comp2'>
      <div className="gbc-top-cont2">
        <div className="y-axis2">
      {arrY.map((val)=>{
       return <p>{val}</p>
      })}
        </div>
      <GraphBigCompTwo graphData={graphData} count={counter} navID={navID}/>
      </div>
      <div className="gbc-bottom-cont2">
        <div className="x-axis-heading2">
          {arrX.map((val)=>{
            return(<p style={{width:(count >= 3 && currentPage >= 1) && "16vw"}}>{val}</p>)
          })}
        </div>
        {/* <div className="graph-x-Name2">
          <h2>{graphName}</h2>
          <p>Classified Confidential</p>
        </div> */}
      </div>
    </div>
  )
}

export default GraphBiggerCompTwo;