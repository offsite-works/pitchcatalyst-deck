import React, { useState, useMemo } from 'react';

// styles
import './description-comp.scss';

//components
import InfoCard from '../infoCard';

//imgs
import semiCircle1 from '../../../../img/market-opportunity/ellipse-6014.png';
import semiCircle2 from '../../../../img/market-opportunity/ellipse-6016.png';
import semiCircle3 from '../../../../img/market-opportunity/ellipse-6015.png';


export default function DescriptionComp({ HiddenLayer }) {

    const [circleID, setCircleID] = useState(0);

    useMemo(() => {
        HiddenLayer && circleID === 0 && setTimeout(() => {
            setCircleID(1)

        }, 500);

        circleID === 1 && setTimeout(() => {
            setCircleID(2)

        }, 3500);

        circleID === 2 && setTimeout(() => {
            setCircleID(3)

        }, 3500);

        circleID === 3 && setTimeout(() => {
            setCircleID(4)

        }, 3500);

        circleID === 4 && setTimeout(() => {
            setCircleID(5)

        }, 1500);

        circleID === 5 && setTimeout(() => {
            setCircleID(6)

        }, 1500);
// eslint-disable-next-line 
    }, [HiddenLayer, circleID])

    return (
        <div className="description-comp-main-container">

            {/* --------------------------------------------------------------------- */}


            <div className="SOM-container"
                style={{
                    transform: circleID >= 1 && circleID < 4 ? 'translate(0)' :
                        circleID >= 4 && 'translate(-16.5vw)',

                    opacity: circleID > 1 && circleID < 6 && '0',
                    zIndex: circleID >= 6 && '1'

                }}
            >
                <div className="container-inner-section">
                    <div className="semicircle-img"
                        style={{
                            transform: circleID >= 1 && 'rotate(0deg)',
                        }}
                    >
                        <span className="semicircle-span"
                            style={{
                                backgroundImage: `url(${semiCircle1})`,
                            }}
                        />
                    </div>
                    <div className="name"
                        style={{
                            opacity: circleID >= 4 && '0'
                        }}
                    >SOM</div>

                    <div className="details-container-one"
                        style={{
                            clip: circleID >= 1 && `rect(0px, 30vw, 15vw, 0px)`,
                            opacity: circleID >= 4 && '0'

                        }}
                    >
                        {/* <span className="circle-span" /> */}
                        <div className="main-contents"
                            style={{
                                clip: circleID >= 1 && `rect(0px, 30vw, 15vw, 0px)`
                            }}
                        >
                            <InfoCard
                                Heading1='SERVICEABLE'
                                Heading2='AVAILABLE'
                                Heading3='MARKET'
                                Value1={45.7}
                                Value2={1500}
                                Value3={6859.3}
                                Unit1='M.'
                                Unit2='Cr'

                            />

                        </div>
                    </div>

                    <div className="details-container-two"
                        style={{
                            opacity: circleID < 6 && '0'

                        }}
                    >
                        {/* <span className="circle-span2" /> */}
                        <div className="main-contents2">
                            <InfoCard
                                Heading1='SERVICEABLE'
                                Heading2='AVAILABLE'
                                Heading3='MARKET'
                                Value1={45.7}
                                Value2={1500}
                                Value3={6859.3}
                                Unit1='M.'
                                Unit2='Cr'

                            />
                        </div>
                    </div>
                </div>
            </div>
            {/* ------------------------------------------------------------------------- */}


            <div className="SAM-container"
                style={{
                    transform: circleID >= 2 && circleID < 4 ? 'translate(0)' :
                        circleID >= 4 && 'translate(-16.5vw)',
                    opacity: circleID > 2 && circleID < 5 && '0',
                    zIndex: circleID >= 5 && '1'


                }}
            >
                <div className="container-inner-section">

                    <div className="semicircle-img"
                        style={{
                            transform: circleID >= 2 && 'rotate(0deg)'
                        }}
                    >
                        <span className="semicircle-span"
                            style={{
                                backgroundImage: `url(${semiCircle2})`,
                            }}
                        />
                    </div>
                    <div className="name"
                        style={{
                            opacity: circleID >= 4 && '0'
                        }}
                    >SAM</div>

                    <div className="details-container-one"
                        style={{
                            clip: circleID >= 2 && `rect(0px, 30vw, 15vw, 0px)`,
                            opacity: circleID >= 4 && '0'

                        }}
                    >
                        {/* <span className="circle-span" /> */}
                        <div className="main-contents"
                            style={{
                                clip: circleID >= 2 && `rect(0px, 30vw, 15vw, 0px)`
                            }}
                        >
                            <InfoCard
                                Heading1='SERVICEABLE'
                                Heading2='OBTAINABLE'
                                Heading3='MARKET'
                                Value1={45.7}
                                Value2={1500}
                                Value3={6859.3}
                                Units='M.'
                                Unit2='Cr'

                            />

                        </div>
                    </div>

                    <div className="details-container-two"
                        style={{
                            opacity: circleID < 5 && '0'

                        }}
                    >
                        {/* <span className="circle-span2" /> */}
                        <div className="main-contents2">
                            <InfoCard
                                Heading1='SERVICEABLE'
                                Heading2='OBTAINABLE'
                                Heading3='MARKET'
                                Value1={45.7}
                                Value2={1500}
                                Value3={6859.3}
                                Units='M.'
                                Unit2='Cr'

                            />
                        </div>
                    </div>
                </div>
            </div>
            {/* ------------------------------------------------------------------------- */}


            <div className="TAM-container"
                style={{
                    transform: circleID >= 3 && circleID < 4 ? 'translate(0)' :
                        circleID >= 4 && 'translate(-16.5vw)',

                }}
            >
                <div className="container-inner-section">

                    <div className="semicircle-img"
                        style={{
                            transform: circleID >= 3 && 'rotate(0deg)'
                        }}
                    >
                        <span className="semicircle-span"
                            style={{
                                backgroundImage: `url(${semiCircle3})`,
                            }}
                        />
                    </div>
                    <div className="name"
                        style={{
                            opacity: circleID >= 4 && '0'
                        }}
                    >TAM</div>

                    <div className="details-container-one"
                        style={{
                            clip: circleID >= 3 && `rect(0px, 45vw, 15vw, 0px)`,
                            transition: circleID >= 4 && '0.8s ease-in-out 0.5s',
                            opacity: circleID < 3 && '0'
                        }}
                    >
                        {/* <span className="circle-span" /> */}
                        <div className="main-contents"
                            style={{
                                clip: circleID >= 3 && `rect(0px, 30vw, 15vw, 0px)`,
                                transition: circleID >= 4 && '0.8s ease-in-out',
                                opacity: circleID < 3 && '0'
                            }}
                        >
                            <InfoCard
                                Heading1='TOTAL'
                                Heading2='AVAILABLE'
                                Heading3='MARKET'
                                Value1={45.7}
                                Value2={1500}
                                Value3={6859.3}
                                Unit1='M.'
                                Unit2='Cr'

                            />

                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}
