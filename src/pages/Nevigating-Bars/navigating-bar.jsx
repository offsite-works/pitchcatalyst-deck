import React from "react";
import "./navigating-bar.scss";
import { NAVIGATING_BAR_DATA } from "./NevigatingBarData";

export default function NavigatingBar(props) {

  return (
    <div className="navigating-bar-main-container"

      onMouseLeave={props.HandleNavbarVisibilityFalse}
      style={{
        top: !props.NavbarVisibility && "-8vw"
      }}
    >
      <div className="top-layer">
        {
          NAVIGATING_BAR_DATA.map((item, index) => {

            return (
              <div
                className="btn-div" key={index} >
                <div className="name-div"

                  onClick={() => {
                    props.HandleClick(index, 'instant')
                  }}

                >
                  <p
                    className="name-text"
                    style={{
                      // color: props.NavID === index ? '#000' : '#000',
                      color:'yellow',
                      textTransform: props.NavID === index && 'uppercase'


                    }}
                  >{item.shortName}</p>

                  <div className="icon-img-div" >
                    {/* <img src={props.NavID === index ? item.imgURL2 : item.imgURL1} alt="" className="icon-img" /> */}
                    <img src={item.imgURL1} alt="" className="icon-img" />

                  </div>

                </div>

              </div>
            )
          })
        }
      </div>



      <div className="bottom-layer">
        <div className="hidden-layer-div"
          onMouseEnter={props.HandleNavbarVisibilityTrue}
        />
        <p>{props.NavID + 1} / {NAVIGATING_BAR_DATA.length}</p>

        <hr className="hr-2" />

        <p>Quick Access Bar</p>

        <hr className="hr-3" />

        <div className="para-div">
          {
            NAVIGATING_BAR_DATA.map((item, index) => {
              return <p key={index}>{props.NavID === index && item.name}</p>
            })
          }
        </div>
      </div>

    </div >
  )
}