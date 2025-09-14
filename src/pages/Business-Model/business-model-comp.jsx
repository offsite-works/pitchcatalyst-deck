import React from "react";
//styles
import "./business-model-comp.scss";
import BmTopBg from "../../img/bm/bm-top2.png";
import BmBottomBg from "../../img/bm/bm-bottom.png";

export default function BusinessModelComp({ navID }) {
  const cardData = [
    {
      id: 1,
      heading: "Revenue Streams",
      subHeading1: "Manual Services",
      text1:
        "High-end presentation services ranging from ₹1.5 lakhs to ₹15 lakhs, catering to both custom service requests and template-based solutions.",
      subHeading2: "Platform Subscription ",
      text2:
        " Annual subscription priced at ₹999, providing users access to our platform’s tools and templates.",
      subHeading3: "Manual Training Services",
      text3:
        " Specialized training services priced at ₹20,000, designed to enhance team skills in creating effective presentations using our platform.",
    },
    {
      id: 2,
      heading: "Customer Acquisition Plan",
      subHeading1: "Online Marketing",
      text1:
        "We leverage various online marketing channels to reach our target audience, including content marketing, social media campaigns, and SEO.",
      subHeading2: "Strategic Partnerships",
      text2:
        " We have established partnerships with business consultants, digital marketing agencies, incubators, and accelerators to expand our reach and enhance our credibility.",
      subHeading3: "Customer Acquisition Cost (CAC) ",
      text3:
        "Our CAC is maintained at 8-10% of sales, ensuring sustainable and efficient growth.",
    },
  ];

  return (
    <div className="bmWrapper">
      <img src={BmTopBg} alt="" className="bmTopBg" />
      <img src={BmBottomBg} alt="" className="bmBottomBg" />
      <div
        className="bmHeading"
        style={{
          transform: navID === 3 && "translateY(0)",
          opacity: navID === 3 && 1,
        }}
      >
        Business Model
      </div>
      <div
        className="bmContent"
        style={{
          transform: navID === 3 && "translateX(0)",
          opacity: navID === 3 && 1,
        }}
      >
        <div className="bmcHeading">
          Pricing
          <br />
          Strategy
        </div>
        <div className="bmcPara">
          Our flexible <span>pricing model</span> caters to a wide range of
          clients, from
          <span> startups to large enterprises.</span> We offer{" "}
          <span>customized services</span> at different price points to ensure
          accessibility for businesses of all sizes.
        </div>
      </div>
      <div className="bmCards">
        {cardData.map((card) => (
          <div
            key={card.id}
            className="bmCard "
            style={{
              transform: navID === 3 && "scale(1)",
              opacity: navID === 3 && "1",
              background:
                card.id === 2 &&
                "linear-gradient(180deg, #212318 0%, #000 100%)",
              color: card.id === 2 && "white",
            }}
          >
            <div className="bmCardHeading">{card.heading}</div>
            <div
              className="bmLine"
              style={{
                background: card.id === 2 &&
                  " linear-gradient(90deg, rgba(255, 255, 255, 0.00) 0%, #FFF 50.14%, rgba(153, 153, 153, 0.00) 100%)",
              }}
            ></div>
            <div className="bmCardBox">
              <p
                style={{
                  fontWeight: card.id === 2 && "200",
                }}
              >
                <span
                  style={{
                    fontWeight: card.id === 2 && "500",
                  }}
                >
                  {" "}
                  {card.subHeading1}:
                </span>{" "}
                {card.text1}
              </p>
              <p
                style={{
                  fontWeight: card.id === 2 && "200",
                }}
              >
                <span
                  style={{
                    fontWeight: card.id === 2 && "500",
                  }}
                >
                  {" "}
                  {card.subHeading2}:
                </span>{" "}
                {card.text1}
              </p>
              <p
                style={{
                  fontWeight: card.id === 2 && "200",
                }}
              >
                <span
                  style={{
                    fontWeight: card.id === 2 && "500",
                    fontSize: "1.1vw",
                  }}
                >
                  {" "}
                  {card.subHeading3}:
                </span>{" "}
                {card.text1}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}