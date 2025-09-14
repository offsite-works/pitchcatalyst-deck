import React from 'react';

// styles
import './graph-comp.scss';

export default function GraphComp({
    ScaleSize,
    LeftGFC,
    LeftGSC,
    RightGFC,
    RightGSC,
    TopC,
    Progress,
    PValue,
    PValueTxtC,
    PValueBG,
    flag,
    count
}) {
    return (
        <div className="graph-comp-main-container">
            <div className="value-sectiion"
                style={{
                    height: `${(Progress * 100) + 6}%`,
                    // width:count === 1 && "5.25vw"
                }}
            >
                {/* <p
                    style={{
                        background: `transparent`,
                        color: `#${PValueTxtC}`,
                        opacity:flag ? 1 : 0
                    }}
                >{PValue}</p> */}
            </div>
            <div className="bar-wrapper"
                style={{
                    transform: `scale(${ScaleSize}, ${Progress})`
                }}
            >
                <div className="top-frame"
                    style={{
                        backgroundColor:`#${TopC}`
                    }}
                />

                <div className="left-frame"
                    style={{
                        background: `linear-gradient(6deg, #${LeftGFC} 31%, #${LeftGSC} 100%)`
                    }}
                />

                <div className="right-frame"
                    style={{
                        background: `linear-gradient(6deg, #${RightGFC} 20%, #${RightGSC} 100%)`
                    }}
                />
            </div>

        </div>
    )
}

// eslint-disable-next-line
{/*
    
     <GraphComp
      ScaleSize='1'
      Progress='0.9'
      LeftGFC='ffa5a5'
      LeftGSC='4f0000'
      RightGFC='FF0000'
      RightGSC='FFDAD7'
    //   TopC='B95150'
      PValue='0.9'
      PValueTxtC='fff'
      PValueBG='323232'
/> 
*/}