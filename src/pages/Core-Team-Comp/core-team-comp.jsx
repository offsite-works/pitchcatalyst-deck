import React, { useState, useMemo } from "react";
import "./core-team-comp.scss";
// import TouchAppIcon from '@mui/icons-material/TouchApp';

//components
import TeamCard from "./team-card-comp/team-card";

// data
import { TEAM_DATA } from "./core-team-data";

//imgs
const bgImg = 'https://assets1-bkcuadcwfqfkb5d3.z03.azurefd.net/template/ftpl-deck/core-team/vector.png';
const logoImg = 'https://assets1-bkcuadcwfqfkb5d3.z03.azurefd.net/template/ftpl-deck/home/ftpl-logo.png';

export default function CoreTeamComp() {

    const [teamCardID, setTeamCardID] = useState(null);
    const [hiddenLayer, setHiddenLayer] = useState(false);

    useMemo(() => {
        hiddenLayer && setTimeout(() => {
            setTeamCardID(2)
        }, 800);
    }, [hiddenLayer])


    return (
        <div className="core-team-comp-main-container">
            <div className="hidden-layer"
                style={{
                    display: hiddenLayer && teamCardID > -2 && 'none'
                }}
                onMouseOver={() => { setHiddenLayer(true) }}
            />

            <img src={logoImg} alt="" className="logo-img" />
            <img src={bgImg} alt="" className="bg-img"
                style={{
                    transform: hiddenLayer && 'scale(1)'
                }}
            />
            <div className="heading-section">
                <p className="heading-text1">MEET THE <span className="span1">MINDS</span> BEHIND <spam className="span2">FTPL</spam></p>
                <p className="heading-text2"
                    style={{
                        clip: hiddenLayer && 'rect(-1vw, 40vw, 4vw, 0px)'
                    }}
                >MEET THE <span className="span1">MINDS</span> BEHIND <spam className="span2">FTPL</spam></p>

            </div>

            <div className="middle-card-section">

                {
                    TEAM_DATA.map((item, i) => {
                        return (
                            <div className="profile-card"
                                key={i}
                                onClick={() => {
                                    setTeamCardID(i)
                                }}
                                // onMouseOut={() => { setTeamCardID(-1) }}
                                style={{
                                    width: teamCardID === i ? '28vw' : '8vw'
                                }}
                            >

                                <TeamCard
                                    ID={i}
                                    TeamCardID={teamCardID}
                                    HiddenLayer={hiddenLayer}
                                    Name={item.name}
                                    Designation={item.designation}
                                    Heading={item.heading}
                                    ProImg={item.proImg}
                                />
                            </div>
                        )
                    })
                }

            </div>



        </div >
    )
}


// {/* <a href="https://www.linkedin.com/in/devanshu-pasari-931951241/" target="_blank" rel='noreferrer'><img src={Instagram} alt="" /></a> */ }
