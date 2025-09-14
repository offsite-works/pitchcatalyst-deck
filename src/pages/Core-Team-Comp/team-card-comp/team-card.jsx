import React from 'react';

//styles
import './team-card.scss';

export default function TeamCard({
    ID,
    TeamCardID,
    Heading,
    ProImg,

}) {
    return (
        <div className="team-card-main-container">
            <div className="click-here-layer"
                style={{
                    display: TeamCardID === ID && 'none'
                }}
            >
                <p className='click-here-btn'>
                    <span className="span1">Click</span>
                    <span className="span2">Here</span>
                </p>
            </div>

            <div className="content-container">
                <div className="heading-section"
                    style={{
                        opacity: TeamCardID !== ID && '0',
                        // transitionDelay: TeamCardID && "0.5s"

                    }}
                >
                    <img src={Heading} alt="" className="heading-text" />
                </div>

                <div className="about-section"
                    style={{
                        opacity: TeamCardID !== ID && '0',

                    }}
                >
                    <p className='designation'>EX-CTO
                        COO FOUNDER</p>
                    <p className='name'
                        style={{
                            visibility: 'hidden'
                        }}>RAJEEV PANIKATH</p>
                </div>
            </div>
            <div className="img-container">
                <img src={ProImg} alt="" className="profile-pic"
                    style={{
                        transform: TeamCardID !== ID && 'translateX(-40%) scale(0.9)'
                    }} />
            </div>

            <div className="content-container-second" >
                <div className="heading-section"
                    style={{
                        opacity: TeamCardID !== ID && '0',

                    }}
                />
                <div className="about-section"
                    style={{
                        background: TeamCardID !== ID && `linear-gradient(90deg, rgba(0,33,90,0.5) 0%, rgba(0,0,0,0.5) 100%)`,
                        transitionDelay: TeamCardID !== ID && '0.2s',
                        backdropFilter: TeamCardID !== ID && 'blur(10px)',


                    }}

                >
                    <p className='designation'
                        style={{
                            opacity: TeamCardID !== ID && '1',
                            transform: TeamCardID !== ID && 'scale(0.8)',

                        }}
                    >EX-CTO
                        COO FOUNDER</p>

                    <p className='name'
                        style={{
                            opacity: TeamCardID !== ID && '0',

                        }}
                    >RAJEEV PANIKATH</p>
                </div>
            </div>


        </div >
    )
}
