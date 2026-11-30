import "./ProfileModal.scss";
import { useCallback, useEffect, useRef, useState } from "react";
import profile2 from "../../assets/profilepicture2.jpg";
import madridStreet from "../../assets/madrid-street.jpg";
import { Cake, MapPin, Mail, X } from "lucide-react";
import useScrollLock from "../../hooks/useScrollLock";
import useEscapeKey from "../../hooks/useEscapeKey";
import { EMAIL, MAIL_LINK, LOCATION } from "../../data/contact";

const CLOSE_ANIMATION_MS = 250;

function ProfileModal({ isModalOpen, closeModal }) {
  const [isClosing, setIsClosing] = useState(false);
  const closeTimer = useRef(null);
  const closeButtonRef = useRef(null);

  useScrollLock(isModalOpen);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    closeTimer.current = setTimeout(() => {
      setIsClosing(false);
      closeModal();
    }, CLOSE_ANIMATION_MS);
  }, [closeModal]);

  useEscapeKey(isModalOpen && !isClosing, handleClose);

  // Move focus into the dialog when it opens
  useEffect(() => {
    if (isModalOpen) closeButtonRef.current?.focus();
  }, [isModalOpen]);

  // Clear a pending close animation when unmounting
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  if (!isModalOpen) return null;

  return (
    <div
      className={`profile-modal__overlay ${isClosing ? "profile-modal__overlay--hide" : "profile-modal__overlay--show"}`}
      onClick={handleClose}
    >
      <div
        className={`profile-modal ${isClosing ? "profile-modal--hide" : "profile-modal--show"}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-modal-title"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="profile-modal__close"
          onClick={handleClose}
          aria-label="Sluiten"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <aside className="profile-modal__aside">
          {/* Photo, name and role: stays in view while a small screen scrolls */}
          <div className="profile-modal__identity">
            <img
              className="profile-modal__picture"
              src={profile2}
              alt="Portret van Jurgen van Fraeijenhove"
              decoding="async"
            />
            <h2 id="profile-modal-title" className="profile-modal__title">
              Jurgen van Fraeijenhove
            </h2>
            <p className="profile-modal__role">Product Owner</p>
          </div>

          <ul className="profile-modal__info">
            <li>
              <Cake size={18} aria-hidden="true" />
              2 januari 2002
            </li>
            <li>
              <MapPin size={18} aria-hidden="true" />
              {LOCATION}
            </li>
            <li>
              <Mail size={18} aria-hidden="true" />
              <a href={MAIL_LINK}>{EMAIL}</a>
            </li>
          </ul>
        </aside>

        <div className="profile-modal__content">
          <h3 className="profile-modal__heading">Wie ik ben</h3>
          <p>
            Ik ben Product Owner met een achtergrond in Media Design en ICT, en een passie voor hoe design het gedrag en de ervaring van mensen beïnvloedt. Tijdens mijn studie heb ik veel geleerd over cognitieve psychologie en hoe visuele keuzes bepalen hoe mensen informatie verwerken en gebruiken.
          </p>
          <p>
            Ik ben erg detailgericht en kan me volledig vastbijten in een
            project. Ik denk continu na over hoe iets logischer, duidelijker en
            visueel sterker kan. Structuur aanbrengen in chaos geeft mij veel
            voldoening: van een onoverzichtelijk Excel-bestand naar een helder
            systeem met een fijne flow en een fijne uitstraling. Overzicht, rust
            en gebruiksgemak vind ik heel belangrijk.
          </p>

          <h3 className="profile-modal__heading">Als Product Owner</h3>
          <p>
            Mijn technische achtergrond komt uit front-end development. Als Product Owner gebruik ik die om de brug te slaan tussen gebruikers, business en development. Ik vind het belangrijk om zowel technisch als conceptueel te denken, zodat ideeën niet alleen mooi aanvoelen, maar ook goed functioneren.
          </p>
          <p>
            Sinds augustus 2026 ben ik Product Owner bij Infodatek, mijn eerste baan. Ik werk in vijf stappen: begrijpen wat gebruikers echt nodig hebben, het tastbaar maken voordat er gebouwd wordt, kiezen en zeggen waarom, opleveren met duidelijke tickets, en navragen of het werkt. Ik wil me blijven ontwikkelen in het vertalen van gebruikersbehoeften naar producten die echt waarde leveren.
          </p>

          <h3 className="profile-modal__heading">Buiten werk</h3>
          <figure className="profile-modal__figure">
            <img
              src={madridStreet}
              alt="Jurgen van Fraeijenhove loopt door een straat in Madrid"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Madrid</figcaption>
          </figure>
          <p>
            Buiten design heb ik een grote fascinatie voor de ruimte. Als kind
            wilde ik astronaut worden (stiekem nog steeds) en ik zou later dan
            ook graag een professionele telescoop willen bezitten waarmee ik de
            planeten kan bekijken. Daarnaast heb ik een half jaar in Madrid
            gewoond tijdens mijn Minor, wat mijn zelfstandigheid en persoonlijke
            groei enorm heeft versterkt. Van nature ben ik rustig en werk ik
            graag geconcentreerd door, soms zó gefocust dat ik de tijd vergeet.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProfileModal;
