import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Line({ children, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...props}>
      {children}
    </svg>
  );
}

export const SearchIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="11" cy="11" r="6.8" />
    <path d="m20 20-4.1-4.1" />
  </Line>
);

export const UserIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="12" cy="8" r="3.8" />
    <path d="M4.6 20.4c.5-3.9 3.6-6.4 7.4-6.4s6.9 2.5 7.4 6.4" />
  </Line>
);

export const BagIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M5.6 8.4h12.8l.9 12.1H4.7z" />
    <path d="M9 8.4V7a3 3 0 0 1 6 0v1.4" />
  </Line>
);

export const MenuIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M4 7.5h16M4 12h16M4 16.5h16" />
  </Line>
);

export const CloseIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Line>
);

/** Long editorial arrow used on buttons and category cards. */
export const LongArrowIcon = (p: IconProps) => (
  <svg viewBox="0 0 28 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M1 6h25.5M21.5 1l5 5-5 5" />
  </svg>
);

export const ArrowUpIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 20V4.5M5.5 11 12 4.5l6.5 6.5" />
  </Line>
);

export const PlusIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 5.5v13M5.5 12h13" />
  </Line>
);

export const MinusIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M5.5 12h13" />
  </Line>
);

export const TrashIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.9 12.5h9.2L17.5 7M10.2 10.5v6M13.8 10.5v6" />
  </Line>
);

export const CheckIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Line>
);

export const FlowerIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="2.3" />
    {[0, 72, 144, 216, 288].map((angle) => (
      <ellipse key={angle} cx="12" cy="6.3" rx="2.6" ry="4" transform={`rotate(${angle} 12 12)`} />
    ))}
  </Line>
);

export const DiamondIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M7.5 4.5h9l4 5.2L12 20.5 3.5 9.7z" />
    <path d="M3.5 9.7h17M9.6 4.5 8.2 9.7 12 20.5l3.8-10.8-1.4-5.2" />
  </Line>
);

export const GiftIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M3.8 9.8h16.4v3.8H3.8zM5.3 13.6v6.9h13.4v-6.9M12 9.8v10.7" />
    <path d="M12 9.8C10.2 6.3 6.4 5.4 6.4 7.6s3.9 2.2 5.6 2.2Zm0 0c1.8-3.5 5.6-4.4 5.6-2.2S13.8 9.8 12 9.8Z" />
  </Line>
);

export const StarIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...p}>
    <path d="m12 2.8 2.8 5.9 6.4.9-4.7 4.5 1.2 6.4L12 17.4l-5.7 3.1 1.2-6.4L2.8 9.6l6.4-.9z" />
  </svg>
);

export const QuoteIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...p}>
    <path d="M10.6 5.5C6.4 6.8 3.6 10 3.6 14.2c0 2.6 1.6 4.3 3.8 4.3 2 0 3.5-1.5 3.5-3.5 0-1.9-1.3-3.3-3.2-3.3h-.5c.4-2.2 1.9-4 4.2-5l-.8-1.2Zm9.5 0c-4.2 1.3-7 4.5-7 8.7 0 2.6 1.6 4.3 3.8 4.3 2 0 3.5-1.5 3.5-3.5 0-1.9-1.3-3.3-3.2-3.3h-.5c.4-2.2 1.9-4 4.2-5l-.8-1.2Z" />
  </svg>
);

export const InstagramIcon = (p: IconProps) => (
  <Line {...p}>
    <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="4.6" />
    <circle cx="12" cy="12" r="3.7" />
    <circle cx="16.9" cy="7.1" r=".7" fill="currentColor" stroke="none" />
  </Line>
);

export const XSocialIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M4.5 4.5 19.5 19.5M19.5 4.5 4.5 19.5" />
  </Line>
);

export const FacebookIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M13.8 21v-7.6h2.7l.5-3.3h-3.2V8.3c0-1 .4-1.7 1.8-1.7h1.5V3.6c-.8-.1-1.7-.2-2.6-.2-2.7 0-4.3 1.6-4.3 4.4v2.3H7.5v3.3h2.7V21" />
  </Line>
);

export const MapPinIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 20.8s6.8-6 6.8-11.2a6.8 6.8 0 1 0-13.6 0C5.2 14.8 12 20.8 12 20.8Z" />
    <circle cx="12" cy="9.4" r="2.4" />
  </Line>
);

export const PhoneIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M5.2 4h3.7l1.8 4.6-2.3 1.5a11.4 11.4 0 0 0 5.5 5.5l1.5-2.3 4.6 1.8v3.7a1.9 1.9 0 0 1-2 1.9A15.8 15.8 0 0 1 3.3 6a1.9 1.9 0 0 1 1.9-2Z" />
  </Line>
);

export const MailIcon = (p: IconProps) => (
  <Line {...p}>
    <rect x="3.2" y="5.5" width="17.6" height="13" rx="2" />
    <path d="m3.8 7.2 8.2 5.8 8.2-5.8" />
  </Line>
);

export const SparkIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 3.5c.6 4.4 2.4 6.6 6.5 8.5-4.1 1.9-5.9 4.1-6.5 8.5-.6-4.4-2.4-6.6-6.5-8.5 4.1-1.9 5.9-4.1 6.5-8.5Z" />
    <path d="M18.8 3v3M17.3 4.5h3" />
  </Line>
);
