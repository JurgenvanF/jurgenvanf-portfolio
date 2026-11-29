import profile from "../../assets/profilepicture4.jpeg";
import "./HeroPhoto.scss";

// The portrait next to the introduction, on top of two flat shapes
export default function HeroPhoto() {
  return (
    <div className="hero-photo">
      <div className="hero-photo__frame">
        <img
          className="hero-photo__image"
          src={profile}
          alt="Portret van Jurgen van Fraeijenhove"
          width="600"
          height="600"
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </div>
  );
}
