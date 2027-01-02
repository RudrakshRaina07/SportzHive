import { useState } from "react";

function TeamIcon({ flag, icon, logo, name }) {

  const [imageError, setImageError] = useState(false);

  if (logo && !imageError) {
    return (
      <img
        src={logo}
        alt={name}
        onError={() => setImageError(true)}
        className="w-9 h-9 object-contain shrink-0"
      />
    );
  }

  if (flag) {
    return (
      <span
        className={`fi fi-${flag} text-2xl rounded-sm shrink-0`}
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