const ProfileCard = ({ user }) => {
  return (
    <div className="card-box" style={{ position: "relative", overflow: "hidden" }}>
      
      <img
        src="https://randomuser.me/api/portraits/women/44.jpg"
        alt="profile"
        style={{
          width: "100%",
          height: "260px",
          objectFit: "cover",
          borderRadius: "24px"
        }}
      />

      {/* Overlay Gradient */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.1))",
          borderRadius: "24px"
        }}
      />

      {/* Text Content */}
      <div
        style={{
          position: "absolute",
          bottom: "20px",
          left: "20px",
          color: "white"
        }}
      >
        <h3 style={{ margin: 0 }}>{user?.name}</h3>
        <p style={{ margin: "4px 0" }}>UI/UX Designer</p>

        <span
          style={{
            background: "rgba(255,255,255,0.3)",
            padding: "6px 14px",
            borderRadius: "20px",
            fontWeight: 500
          }}
        >
          $1,200
        </span>
      </div>
    </div>
  );
};

export default ProfileCard;
