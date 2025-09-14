import { useState, useRef, useEffect } from "react";
import "./App.scss";
import React from "react";
import { NAVIGATING_BAR_DATA } from "./pages/Nevigating-Bars/NevigatingBarData";

import WelcomeComp from "./pages/Welcome-Comp/welcome-comp";
import ProblemComp from "./pages/Problem-Comp/problem-comp";
import SolutionComp from "./pages/Solution-Comp/solution-comp";
// import MarketOpportunityComp from "./pages/Market-Opportunity-Comp/market-opportunity-comp";

import BusinessModelComp from "./pages/Business-Model/business-model-comp";
import TestimonialComp from "./pages/Testimonial-Comp/testimonial-comp";
import FinancialSumComp from "./pages/Financial-Sum/financial-sum-comp";
import RoadMapComp from "./pages/Road-Map/road-map-comp";
import GTMComp from "./pages/Go-To-Market/gtm-comp";
import TeamSlideComp from "./pages/Team-Slide/team-slide-comp";
import InvestmentAskComp from "./pages/Investment-ask/investment-ask-comp";

// ------------------------------------------------------------------------------------------
import NavigatingBar from "./pages/Nevigating-Bars/navigating-bar";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
// import ClickToContinueComp from "./components/Click-To-Continue-Comp/click-to-continue-comp";
import PhoneRotationComp from "./components/Phone-Rotation-Comp/phone-rotation-comp";
import CompetitiveLandscape from "./pages/Competitive-Landscape/competitive-landscape-comp";
import FullScreenBtn from "./components/FullScreen-Btn-Comp/fullscreen-btn";

export default function App() {
  let [navID, setNavID] = useState(0);

  const [navbarVisibility, setNavbarVisibility] = useState(false);
  const [isScreenSmall, setIsScreenSmall] = useState(window.innerWidth < 920);

  function handleNavbarVisibilityTrue() {
    setNavbarVisibility(true);
  }
  function handleNavbarVisibilityFalse() {
    setNavbarVisibility(false);
  }

  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  const ref4 = useRef(null);

  const ref5 = useRef(null);
  const ref6 = useRef(null);
  const ref7 = useRef(null);
  const ref8 = useRef(null);
  const ref9 = useRef(null);
  const ref10 = useRef(null);
  const ref11 = useRef(null);
  const ref12 = useRef(null);

  const handleClick = (id, behave) => {
    id === 0 && ref1.current.scrollIntoView({ behavior: behave });
    id === 1 && ref2.current.scrollIntoView({ behavior: behave });
    id === 2 && ref3.current.scrollIntoView({ behavior: behave });
    id === 3 && ref4.current.scrollIntoView({ behavior: behave });

    id === 4 && ref5.current.scrollIntoView({ behavior: behave });
    id === 5 && ref6.current.scrollIntoView({ behavior: behave });
    id === 6 && ref7.current.scrollIntoView({ behavior: behave });
    id === 7 && ref8.current.scrollIntoView({ behavior: behave });
    id === 8 && ref9.current.scrollIntoView({ behavior: behave });
    id === 9 && ref10.current.scrollIntoView({ behavior: behave });
    id === 10 && ref11.current.scrollIntoView({ behavior: behave });
    id === 11 && ref12.current.scrollIntoView({ behavior: behave });

    // console.log(behave)
    setNavID(id);
  };

  function handleRightClick() {
    setNavID((prevNavID) => {
      const newNavID =
        prevNavID === NAVIGATING_BAR_DATA.length - 1
          ? prevNavID
          : prevNavID + 1;
      console.log("Right Click - Prev:", prevNavID, "New:", newNavID);
      handleClick(newNavID, isScreenSmall ? "instant" : "smooth");
      return newNavID;
    });
  }

  function handleLeftClick() {
    setNavID((prevNavID) => {
      const newNavID = prevNavID === 0 ? prevNavID : prevNavID - 1;
      console.log("Left Click - Prev:", prevNavID, "New:", newNavID);
      handleClick(newNavID, isScreenSmall ? "instant" : "smooth");
      return newNavID;
    });
  }

  let mediaQuery = window.matchMedia(`(max-width: 630px)`);
  const [query, setQuery] = useState(mediaQuery.matches);

  useEffect(() => {
    const handleResize = () => {
      setQuery(mediaQuery.matches);
    };

    // Add resize event listener
    window.addEventListener("resize", handleResize);

    // Clean up the event listener when the component is unmounted
    return () => {
      window.removeEventListener("resize", handleResize);
    };
    // eslint-disable-next-line
  }, [mediaQuery]);

  function handleOnLoadPhoneRotateEven() {
    setQuery(false);
  }

  // Effect to control body overflow based on navID
  // useEffect(() => {
  //   const handleBodyOverflow = () => {
  //     if (navID === 5) {
  //       document.body.style.overflow = "auto";
  //     } else {
  //       document.body.style.overflow = "hidden";
  //     }
  //   };

  //   handleBodyOverflow();

  //   window.addEventListener("resize", handleBodyOverflow);

  //   return () => {
  //     window.removeEventListener("resize", handleBodyOverflow);
  //   };
  // }, [navID]);

  return (
    <div className="app-main">
      {/* <div className="click-to-continue-comp-div"
          onClick={handleOnLoadEvent}

          style={{
            visibility: OnLoadEvent && "hidden",
          }}
        >
          <ClickToContinueComp
            OnLoadEvent={OnLoadEvent}
          />

        </div> */}

      <div
        className="phone-rotation-indication-div"
        onClick={handleOnLoadPhoneRotateEven}
        style={{
          display: !query && "none",
        }}
      >
        <PhoneRotationComp />
      </div>

      <div
        className="App-main-bottom-nav"
        onMouseEnter={handleNavbarVisibilityTrue}
      >
        <NavigatingBar
          HandleNavbarVisibilityTrue={handleNavbarVisibilityTrue}
          HandleNavbarVisibilityFalse={handleNavbarVisibilityFalse}
          NavbarVisibility={navbarVisibility}
          HandleClick={handleClick}
          NavID={navID}
        />
      </div>

      <div className="app-left-btn-nav" onClick={handleLeftClick}>
        <ArrowBackIosIcon
          className="arrow-icon"
          style={{
            color: "#ffffff",
          }}
        />
        <p>BACK</p>
      </div>

      <div className="app-right-btn-nav" onClick={handleRightClick}>
        <p>NEXT</p>
        <ArrowForwardIosIcon
          className="arrow-icon"
          style={{
            color: "#ffffff",
          }}
        />
      </div>

      <div
        className="full-screen-btn"
        style={{
          display: !isScreenSmall && "none",
        }}
      >
        <FullScreenBtn
          IsScreenSmall={isScreenSmall}
          SetIsScreenSmall={setIsScreenSmall}
        />
      </div>

      <div style={{ minWidth: "100%" }} ref={ref1}>
        <WelcomeComp />
      </div>
      <div style={{ minWidth: "100%" }} ref={ref2}>
        <ProblemComp navID={navID} />
      </div>
      <div style={{ minWidth: "100%" }} ref={ref3}>
        <SolutionComp navID={navID} />
      </div>

      {/* <div style={{ minWidth: "100%" }} ref={ref4}>
        <MarketOpportunityComp NavID={navID} />
      </div> */}

      <div style={{ minWidth: "100%" }} ref={ref4}>
        <BusinessModelComp navID={navID} />
      </div>
      <div style={{ minWidth: "100%" }} ref={ref5}>
        <TestimonialComp navID={navID} />
      </div>

      <div style={{ minWidth: "100%" }} ref={ref6}>
        <FinancialSumComp navID={navID} />
      </div>
      <div style={{ minWidth: "100%" }} ref={ref7}>
        <RoadMapComp navID={navID} />
      </div>
      <div style={{ minWidth: "100%" }} ref={ref8}>
        <CompetitiveLandscape navID={navID} />
      </div>
      <div style={{ minWidth: "100%" }} ref={ref9}>
        <GTMComp navID={navID} />
      </div>

      <div style={{ minWidth: "100%" }} ref={ref10}>
        <TeamSlideComp navID={navID} />
      </div>
      <div style={{ minWidth: "100%" }} ref={ref11}>
        <InvestmentAskComp NavID={navID} />
      </div>
    </div>
  );
}
