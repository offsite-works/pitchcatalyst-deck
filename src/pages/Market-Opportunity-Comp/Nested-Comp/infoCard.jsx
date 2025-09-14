import React from 'react';

//styles
import './infoCard.scss';

export default function InfoCard(props) {
    return (
        <div className="info-card-main-container">
            <p className="heading">
                {props.Heading1} <br /> {props.Heading2} <span className="span1">{props.Heading3}</span>
            </p>
            <p className="calculator">{props.Value1} {props.Unit1} <span className="operator-span">X</span> {props.Value2}</p>
            <p className="total-value">{props.Value3} <span className="unit-span">{props.Unit2}</span></p>
        </div>
    )
}
