import profileImg from '../../profile.jpg.jpeg';

export default function PersistentPortrait() {
  return (
    <div className="persistent-portrait" aria-hidden="true">
      <div className="persistent-portrait__aura" />
      <div className="persistent-portrait__ring" />
      <div className="persistent-portrait__float">
        <div className="persistent-portrait__stage">
          <img
            src={profileImg}
            alt="Divyesh Angane"
            className="persistent-portrait__img"
          />
          <div className="persistent-portrait__rim" />
          <div className="persistent-portrait__neon-glow" />
        </div>
      </div>
      <div className="persistent-portrait__scrim" />
    </div>
  );
}
