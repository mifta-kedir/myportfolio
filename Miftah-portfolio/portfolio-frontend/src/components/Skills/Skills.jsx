import html from "../../assets/images/skills/html.png";
import css from "../../assets/images/skills/css.png";
import bootstrap from "../../assets/images/skills/bootstrap.png";
import js from "../../assets/images/skills/js.png";
import jquery from "../../assets/images/skills/jquery.png";
import react from "../../assets/images/skills/react.webp";
import node from "../../assets/images/skills/node.jpg";
import mysql from "../../assets/images/skills/mysql.png"; 
import "./skills.css";

export default function Skills() {
  const skillData = [
    { img: html, percent: "95%", name: "HTML" },
    { img: css, percent: "90%", name: "CSS" },
    { img: js, percent: "85%", name: "Javascript" },
    { img: bootstrap, percent: "75%", name: "Bootstrap" },
    { img: jquery, percent: "75%", name: "jQuery" },
    { img: react, percent: "90%", name: "React Js" },
    { img: node, percent: "85%", name: "Node Js" },
    { img: mysql, percent: "80%", name: "MySQL Js" },
  ];

  return (
    <section className="skills section-pt z-3">
      <div className="container">
        <div className="skills-wrapper">
          {skillData.map((skill, i) => (
            <div className="skill-item" key={i}>
              <figure>
                <img src={skill.img} alt={skill.name} />
              </figure>
              <div className="skill-txt">
                <h4>{skill.percent}</h4>
                <span>{skill.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
