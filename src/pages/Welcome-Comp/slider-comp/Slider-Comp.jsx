import React, { useEffect } from 'react';

// styles
import './Slider-Comp.scss';

// data
import { WELCOME_DATA } from '../welcome';

export default function SliderComp({
    SlideID,
    SetSlideID,
}) {

    useEffect(() => {
        const totalSlides = WELCOME_DATA.length;
        const intervalId = setInterval(() => {
            SetSlideID((prevSlideID) => (prevSlideID + 1) % totalSlides);
        }, 4000);

        return () => clearInterval(intervalId);
        // eslint-disable-next-line
    }, []);

    return (
        <div className="slider-comp-main-container">
            <div className="slides"
                style={{
                    transform: `translate(${SlideID * 100}%)`,
                    animation: SlideID === 0 && '0.2s slidesKF ease',
                    transition: SlideID === 0 && '0s'
                }}
            >
                {
                    WELCOME_DATA.map((item, i) => {
                        return (
                            <div className="slide" key={i}>
                                <img src={item.imgUrl} alt="" className="cover-img" />
                                {/* <p>{i}</p> */}
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}
