function TeamIcon({ flag, icon, logo, name }) {

  if (logo) {
    return (
      <img
        src={logo}
        alt={name}
        className="w-8 h-8 object-contain"
      />
    );
  }

  if (flag) {
    return (
      <span
        className={`fi fi-${flag} text-2xl rounded-sm`}
        aria-hidden="true"
      />
    );
  }

  return (
    <span className="text-2xl" aria-hidden="true">
      {icon || "🏆"}
    </span>
  );
}

export default TeamIcon;