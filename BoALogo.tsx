interface BoALogoProps {
  variant?: "dark" | "white";
  className?: string;
  size?: "sm" | "md" | "lg";
}

// Bank of America official brand colors
export const BOA_RED = "#E31837";
export const BOA_BLUE = "#012169";
export const BOA_BLUE_DARK = "#001547";

export function BoALogo({ variant = "dark", className = "", size = "md" }: BoALogoProps) {
  const textColor = variant === "white" ? "#FFFFFF" : BOA_BLUE;

  const sizeMap = {
    sm: { mark: "h-7", text: "text-[19px]" },
    md: { mark: "h-10", text: "text-[26px]" },
    lg: { mark: "h-14", text: "text-[34px]" },
  };

  const { mark, text } = sizeMap[size];

  return (
    <div className={`flex items-center ${className}`}>
      {/* Official BoA flag mark (red/blue waving stripes) */}
      <img
        src="/boa-logo.png"
        alt="Bank of America flag mark"
        className={`${mark} w-auto object-contain`}
        style={variant === "white" ? { filter: "brightness(0) invert(1)" } : undefined}
      />
      {/* Wordmark */}
      <div
        className="ml-3 leading-none select-none"
        style={{
          color: textColor,
          fontFamily:
            "'Franklin Gothic Medium', 'Arial Narrow', 'Helvetica Neue', Helvetica, Arial, sans-serif",
          letterSpacing: "-0.01em",
        }}
      >
        <div className={`${text} font-medium tracking-tight`}>
          <span className="font-semibold">Bank</span>
          <span className="mx-2 font-normal" style={{ opacity: 0.95 }}>
            of
          </span>
          <span className="font-semibold">America</span>
        </div>
      </div>
    </div>
  );
}
