import React from "react";
import "./marquee.css";

export default function Marquee() {
  const skills = [
    "Full Stack Development",
    "React & Node.js",
    "Clean Code",
    "Scalable Solutions",
    "MySQl",
    "Construction Tech",
    "Problem Solving",
  ];

  // We repeat the content to ensure the loop is seamless
  const marqueeContent = (
    <span className="marquee-title">
      {skills.map((skill, index) => (
        <React.Fragment key={index}>
          {index % 2 === 0 ? (
            <span>{skill} _&nbsp;</span>
          ) : (
            <span className="text-stroke-black">{skill} _&nbsp;</span>
          )}
        </React.Fragment>
      ))}
    </span>
  );

  return (
    <div className="marquee-section section-pt">
      <div className="marquee-container">
        <h2 className="marquee-inner">
          {marqueeContent}
          {marqueeContent} {/* Second copy for seamless looping */}
        </h2>
      </div>
    </div>
  );
}
