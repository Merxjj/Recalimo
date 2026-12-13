const RecalimoLogo = ({
  variant = "full",
  theme = "light",
  size = "md",
  className = "",
}) => {
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-8 h-8",
    lg: "w-9 h-9",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
  };

  const isDark = theme === "dark";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size] || iconSizes.md} shrink-0`}
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={isDark ? "#7C3AED" : "#6D28D9"}
        />
        {/* Upper return arc + arrow */}
        <path
          d="M11 16C11.8 11.9 15.2 9.5 19.2 10.1C21.8 10.5 23.9 12.1 25 14.3"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M22.2 14.5H25.5V11.2"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Lower reconnect arc + arrow */}
        <path
          d="M25 20C24.2 24.1 20.8 26.5 16.8 25.9C14.2 25.5 12.1 23.9 11 21.7"
          stroke="#EDE9FE"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M13.8 21.5H10.5V24.8"
          stroke="#EDE9FE"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Center found item dot */}
        <circle cx="18" cy="18" r="2.75" fill="#FFFFFF" />
      </svg>

      {variant === "full" && (
        <span
          className={`font-bold tracking-tight leading-none ${
            textSizes[size] || textSizes.md
          } ${isDark ? "text-white" : "text-gray-900"}`}
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Recalimo
        </span>
      )}
    </span>
  );
};

export default RecalimoLogo;
