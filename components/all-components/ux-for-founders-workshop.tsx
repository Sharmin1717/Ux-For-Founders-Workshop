import React, { useEffect, useRef, useState } from "react";
import WorkshopIcon from "@/assets/icons/workshop-icons";
import { cn } from "@/lib/utils";

import workshopVideo from "@/assets/videos/founders-workshop.mp4";
import workshopPoster from "@/assets/images/founders-workshop.jpg";
import whoShouldAttend from "@/assets/images/who-should-attend.jpg";
import experienceWireframe from "@/assets/images/experience-wireframe.jpg";
import experienceGroup from "@/assets/images/experience-group.jpg";
import experienceWhiteboard from "@/assets/images/experience-whiteboard.jpg";
import experienceGuidance from "@/assets/images/experience-guidance.jpg";
import speakerOne from "@/assets/images/speaker-one.jpg";
import speakerTwo from "@/assets/images/speaker-two.jpg";
import speakerThree from "@/assets/images/speaker-three.jpg";
import takeawaysBg from "@/assets/images/takeaways-bg.jpg";
import finalCtaNetworking from "@/assets/images/final-cta-networking.jpg";

const WORKSHOP_POSTER = workshopPoster;

const WORKSHOP_DETAILS = {
  ticketPrice: "[Ticket Price]",
};

// 12 unique, verified, domain-matched Pexels editorial photographs
const WORKSHOP_IMAGES = {
  whoShouldAttend: whoShouldAttend,
  experienceWireframe: experienceWireframe,
  experienceGroup: experienceGroup,
  experienceWhiteboard: experienceWhiteboard,
  experienceGuidance: experienceGuidance,
  speakerOne: speakerOne,
  speakerTwo: speakerTwo,
  speakerThree: speakerThree,
  takeawaysBg: takeawaysBg,
  finalCtaNetworking: finalCtaNetworking,
};

interface UxForFoundersWorkshopProps {
  className?: string;
}

interface AccordionItemData {
  title: string;
  content: string;
}

interface ModuleItemData {
  num: string;
  title: string;
  line: string;
}

interface ExperienceItemData {
  title: string;
  line: string;
}

interface SpeakerData {
  name: string;
  role: string;
  bio: string;
  image: string;
}

const LEARN_MODULES: ModuleItemData[] = [
  {
    num: "01",
    title: "Understand Your Users",
    line: "Identify your audience, their goals, and biggest frustrations.",
  },
  {
    num: "02",
    title: "Conduct Practical User Research",
    line: "Gather meaningful user insights before investing in code.",
  },
  {
    num: "03",
    title: "Map the User Journey",
    line: "See how people discover, navigate, and use your product.",
  },
  {
    num: "04",
    title: "Design Better Experiences",
    line: "Apply UX principles to improve clarity and product flow.",
  },
  {
    num: "05",
    title: "Prototype Your Ideas",
    line: "Turn early concepts into simple, testable experiences.",
  },
  {
    num: "06",
    title: "Test and Improve",
    line: "Validate product decisions through direct usability testing.",
  },
];

const STACK_TOP_OFFSETS = [110, 126, 142, 158, 174, 190];

const STACK_CARD_STYLES = [
  "bg-[#FFFFFF] text-[#35004F]",
  "bg-[#FFC4DE] text-[#35004F]",
  "bg-[#4A0B2E] text-[#FFFFFF]",
  "bg-[#FFFFFF] text-[#35004F]",
  "bg-[#FFC4DE] text-[#35004F]",
  "bg-[#4A0B2E] text-[#FFFFFF]",
];

const AUDIENCE_ITEMS: string[] = [
  "Startup Founders and Co-founders",
  "Early-stage Entrepreneurs",
  "Product Managers and Product Leads",
  "Business Owners",
  "Startup Teams",
];

const EXPERIENCE_ITEMS: ExperienceItemData[] = [
  {
    title: "Interactive Exercises",
    line: "Apply UX to real product scenarios.",
  },
  {
    title: "Group Activities",
    line: "Collaborate and share ideas with founders.",
  },
  {
    title: "Real-World Examples",
    line: "Explore UX problems and practical solutions.",
  },
  {
    title: "Expert Guidance",
    line: "Get direct feedback from experienced practitioners.",
  },
];

const AGENDA_SESSIONS: string[] = [
  "Introduction to UX for Founders",
  "Understanding Users & Their Problems",
  "User Research & Journey Mapping",
  "UX Principles & Product Experience",
  "Wireframing & Rapid Prototyping",
  "Usability Testing & Feedback",
  "Practical Exercise & Discussion",
];

const SPEAKERS: SpeakerData[] = [
  {
    name: "Speaker Name 01",
    role: "Lead UX Strategist",
    bio: "User research, product discovery, and founder mentorship.",
    image: WORKSHOP_IMAGES.speakerOne,
  },
  {
    name: "Speaker Name 02",
    role: "Principal Product Designer",
    bio: "Rapid prototyping, usability testing, and startup product flows.",
    image: WORKSHOP_IMAGES.speakerTwo,
  },
  {
    name: "Speaker Name 03",
    role: "Head of User Research",
    bio: "Customer interviews, journey mapping, and product validation.",
    image: WORKSHOP_IMAGES.speakerThree,
  },
];

const TAKEAWAY_ITEMS: string[] = [
  "Clearer understanding of target users.",
  "Practical user research techniques.",
  "Mapped product user journeys.",
  "Ideas to improve product experience.",
  "Framework for validating product decisions.",
];

const TICKET_FEATURES: string[] = [
  "Full workshop access",
  "All learning sessions",
  "Practical exercises",
  "Workshop resources",
  "Certificate of participation",
];

const FAQ_ITEMS: AccordionItemData[] = [
  {
    title: "Do I need a design background to attend?",
    content: "No, no previous UX design experience is required to attend.",
  },
  {
    title: "Is this workshop suitable for early-stage startups?",
    content:
      "Yes, it is built for founders validating ideas or early products.",
  },
  {
    title: "Will the workshop include practical activities?",
    content:
      "Yes, you will work through hands-on UX exercises and scenarios.",
  },
  {
    title: "Do I need to bring a laptop?",
    content: "A laptop is recommended for participating in practical exercises.",
  },
  {
    title: "Will I receive workshop materials?",
    content: "Yes, registered participants receive all workshop resources.",
  },
  {
    title: "Will I receive a certificate?",
    content: "Certificate availability will be confirmed by the organizers.",
  },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "What You'll Learn", href: "#learn" },
  { label: "Speakers", href: "#speakers" },
  { label: "FAQ", href: "#faq" },
];

// Visible-first reveal hook: IntersectionObserver + scroll rect check + 2s failsafe
function useReveal<T extends HTMLElement = HTMLDivElement>(useFailsafe = true) {
  const ref = useRef<T | null>(null);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let done = false;
    const markIn = () => {
      if (done) return;
      done = true;
      el.classList.add("in");
      setIsIn(true);
    };

    const checkRect = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.top <= vh * 0.94 && rect.bottom >= 0) {
        markIn();
      }
    };

    checkRect();

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              markIn();
              observer?.disconnect();
              break;
            }
          }
        },
        { root: null, threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
      );
      observer.observe(el);
    }

    const onScroll = () => {
      if (!done) checkRect();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const failsafe = useFailsafe ? window.setTimeout(markIn, 2000) : undefined;

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(failsafe);
    };
  }, [useFailsafe]);

  return { ref, isIn };
}

// Inline brand mark SVG + Newsreader wordmark
function BrandLogo({
  href = "#home",
  onClick,
}: {
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="logo-link inline-flex shrink-0 items-center gap-[10px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
    >
      <svg
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[36px] w-[36px] shrink-0"
        aria-hidden="true"
      >
        <path d="M5 5h15v30.5a7.5 7.5 0 0 1-15 0z" fill="#fff" />
        <circle
          cx="35"
          cy="12.5"
          r="7.5"
          fill="#FF5A1F"
          className="logo-circle"
        />
        <path
          d="M27.5 27.5A15.5 15.5 0 0 1 43 43H27.5z"
          fill="#FFC4DE"
          className="logo-quarter"
        />
      </svg>
      <span className="font-serif text-[26px] font-normal leading-none tracking-[-0.02em] text-[#FFFFFF]">
        UX for Founders
      </span>
    </a>
  );
}

// Whole-heading transform reveal (never overflow:hidden, never opacity:0, 1.15 line-height, 0.1em bottom padding)
function RevealHeading({
  children,
  className,
  as = "h2",
  onLoad = false,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
  onLoad?: boolean;
}) {
  const { ref, isIn } = useReveal<HTMLHeadingElement>();
  const Tag = as;

  return (
    <Tag
      ref={onLoad ? undefined : ref}
      className={cn(
        "block overflow-visible pb-[0.1em]",
        onLoad ? "hero-item-anim" : cn("reveal-heading", isIn && "in"),
        className
      )}
    >
      {children}
    </Tag>
  );
}

function RevealBlock({
  children,
  className,
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const { ref, isIn } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={cn("reveal", isIn && "in", className)}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

function RevealPhoto({
  src,
  alt,
  clipPath,
  direction = "bottom",
  className,
  imgClassName,
  delayMs = 0,
}: {
  src: string;
  alt: string;
  clipPath?: string;
  direction?: "bottom" | "left" | "right" | "top";
  className?: string;
  imgClassName?: string;
  delayMs?: number;
}) {
  const { ref, isIn } = useReveal<HTMLDivElement>();
  const [failed, setFailed] = useState(false);

  const dirClass =
    direction === "left"
      ? "reveal-img--left"
      : direction === "right"
        ? "reveal-img--right"
        : direction === "top"
          ? "reveal-img--top"
          : "reveal-img--bottom";

  return (
    <div
      ref={ref}
      className={cn(
        "reveal-img overflow-hidden",
        dirClass,
        isIn && "in",
        className
      )}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div
        className="relative h-full w-full overflow-hidden bg-[#35004F]"
        style={clipPath ? { clipPath } : undefined}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={cn("h-full w-full object-cover", imgClassName)}
            style={{ transitionDelay: `${delayMs}ms` }}
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center p-6 text-center text-sm font-medium text-[#FFFFFF]"
            style={{
              background:
                "linear-gradient(135deg, #35004F 0%, #C50079 55%, #FF4D16 100%)",
            }}
          >
            <span>{alt}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function PillCtaButton({
  label,
  variant = "on-dark",
  onClick,
  className,
  pulse = false,
}: {
  label: string;
  variant?: "on-dark" | "on-light";
  onClick: () => void;
  className?: string;
  pulse?: boolean;
}) {
  return (
    <span className={cn("relative inline-flex", className)}>
      {pulse && (
        <span
          aria-hidden="true"
          className="cta-pulse-ring pointer-events-none absolute inset-0 rounded-full"
        />
      )}
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "group relative inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-4 font-sans text-[15px] font-medium shadow-md transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2",
          variant === "on-dark"
            ? "bg-[#FFFFFF] text-[#35004F] hover:bg-[#FFC4DE] hover:shadow-[0_14px_30px_rgba(255,255,255,0.28)] focus-visible:ring-[#FFFFFF]"
            : "bg-[#35004F] text-[#FFFFFF] hover:bg-[#7115A8] hover:shadow-[0_14px_30px_rgba(53,0,79,0.28)] focus-visible:ring-[#35004F]"
        )}
      >
        <span>{label}</span>
        <WorkshopIcon name="arrowRight" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </button>
    </span>
  );
}

function AccordionRow({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: AccordionItemData;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const { ref, isIn } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={cn("reveal", isIn && "in")}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group flex w-full items-center justify-between gap-4 py-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35004F]"
      >
        <span className="font-serif text-[22px] font-normal leading-[1.2] text-[#35004F] sm:text-[26px]">
          {item.title}
        </span>

        <span
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3A0A2E]/[0.08] text-[#35004F] transition-all duration-200 group-hover:bg-[#FFC4DE]",
            isOpen && "bg-[#C50079] text-[#FFFFFF]"
          )}
        >
          <WorkshopIcon name="plus"
            className={cn(
              "h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isOpen ? "rotate-45" : "rotate-0"
            )}
            strokeWidth={2}
          />
        </span>
      </button>

      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <p className="pb-6 pr-12 font-sans text-base leading-relaxed text-[#35004F]/85 sm:text-[17.5px]">
            {item.content}
          </p>
        </div>
      </div>
    </div>
  );
}

function UnboundAccordion({
  items,
  defaultOpen = 0,
}: {
  items: AccordionItemData[];
  defaultOpen?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);

  return (
    <div className="flex flex-col gap-6">
      {items.map((item, idx) => (
        <div
          key={item.title}
          className="rounded-[20px] bg-[#3A0A2E]/[0.04] px-6 transition-colors duration-200 hover:bg-[#3A0A2E]/[0.07]"
        >
          <AccordionRow
            item={item}
            index={idx}
            isOpen={openIndex === idx}
            onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
          />
        </div>
      ))}
    </div>
  );
}

function TakeawayRow({ item, index }: { item: string; index: number }) {
  const { ref, isIn } = useReveal<HTMLLIElement>();

  return (
    <li
      ref={ref}
      className={cn(
        "reveal flex items-center gap-4 rounded-[20px] bg-[#35004F]/65 px-6 py-4 backdrop-blur-md",
        isIn && "in"
      )}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF4D16] text-[#FFFFFF] shadow-sm">
        <svg
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className="h-3.5 w-3.5"
        >
          <path
            d="M4.5 10.5L8.2 14.2L15.5 6.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="reveal-check-path"
          />
        </svg>
      </span>
      <span className="font-sans text-base leading-snug text-[#FFFFFF] sm:text-lg">
        {item}
      </span>
    </li>
  );
}

function RegistrationModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Startup Founder and Co-founder");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter your name and a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1E002E]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="hero-item-anim relative w-full max-w-md rounded-[24px] bg-[#FFFFFF] p-7 text-[#35004F] shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close registration dialog"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#3A0A2E]/[0.08] text-[#35004F] transition-colors hover:bg-[#FFC4DE]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35004F]"
        >
          <WorkshopIcon name="close" className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#35004F] text-[#FFFFFF]">
              <WorkshopIcon name="check" className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-3xl font-normal text-[#35004F]">
              Spot Reserved
            </h3>
            <p className="mt-2 font-sans text-base text-[#35004F]/80">
              Thank you, {name}. Confirmation for{" "}
              <span className="font-medium text-[#35004F]">{email}</span> is on
              the way.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setEmail("");
                onClose();
              }}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#35004F] px-7 py-3 text-sm font-medium text-[#FFFFFF] transition-transform hover:-translate-y-0.5 hover:bg-[#7115A8]"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#C50079]">
              General Admission · {WORKSHOP_DETAILS.ticketPrice}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-normal leading-[1.15] text-[#35004F]">
              Reserve Your Spot
            </h3>
            <p className="mt-2 font-sans text-sm text-[#35004F]/75">
              Complete your registration below.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="reg-name"
                  className="block font-sans text-sm font-medium text-[#35004F]"
                >
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-xl bg-[#3A0A2E]/[0.06] px-4 py-2.5 font-sans text-sm text-[#35004F] placeholder:text-[#35004F]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C50079]"
                />
              </div>
              <div>
                <label
                  htmlFor="reg-email"
                  className="block font-sans text-sm font-medium text-[#35004F]"
                >
                  Work Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-xl bg-[#3A0A2E]/[0.06] px-4 py-2.5 font-sans text-sm text-[#35004F] placeholder:text-[#35004F]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C50079]"
                />
              </div>
              <div>
                <label
                  htmlFor="reg-role"
                  className="block font-sans text-sm font-medium text-[#35004F]"
                >
                  Role
                </label>
                <select
                  id="reg-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="mt-1.5 w-full rounded-xl bg-[#3A0A2E]/[0.06] px-4 py-2.5 font-sans text-sm text-[#35004F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C50079]"
                >
                  <option>Startup Founder and Co-founder</option>
                  <option>Early-stage Entrepreneur</option>
                  <option>Product Manager and Product Lead</option>
                  <option>Business Owner</option>
                  <option>Startup Team Member</option>
                </select>
              </div>

              {error && (
                <p className="font-sans text-xs font-medium text-[#C50079]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#35004F] px-7 py-3.5 font-sans text-sm font-medium text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7115A8]"
              >
                Register Now
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

// Main component (exported)
export default function UxForFoundersWorkshop({
  className,
}: UxForFoundersWorkshopProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);

  const [experienceStep, setExperienceStep] = useState(-1);
  const [agendaStep, setAgendaStep] = useState(0);
  const [aboutPaused, setAboutPaused] = useState(false);
  const [speakersPaused, setSpeakersPaused] = useState(false);
  const [footerEmail, setFooterEmail] = useState("");
  const [footerMsg, setFooterMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const [heroVideoPaused, setHeroVideoPaused] = useState(false);
  const [heroVideoError, setHeroVideoError] = useState(false);
  const [heroInView, setHeroInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const showHeroVideo = !heroVideoError && !prefersReducedMotion;

  const rootRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroMediaInnerRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const { ref: audienceRevealRef, isIn: audienceIn } = useReveal<HTMLDivElement>(false);
  const experienceSectionRef = useRef<HTMLElement>(null);
  const agendaSectionRef = useRef<HTMLElement>(null);
  const aboutSectionRef = useRef<HTMLElement>(null);
  const aboutVideoRef = useRef<HTMLVideoElement>(null);
  const speakersTrackRef = useRef<HTMLDivElement>(null);
  const stackCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll listener with requestAnimationFrame: updates --scroll-progress, section --p parallax, and scroll-stack covered scale/dim
  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const root = rootRef.current;
      if (!root) return;

      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop || 0;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const progress = Math.max(0.02, Math.min(1, scrollTop / maxScroll));
      root.style.setProperty("--scroll-progress", progress.toFixed(4));

      // Section parallax --p (0..1)
      const sections = root.querySelectorAll<HTMLElement>(
        "[data-parallax-section]"
      );
      const vh = window.innerHeight || 900;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        const total = rect.height + vh;
        const raw = (vh - rect.top) / total;
        const p = Math.max(0, Math.min(1, raw));
        sec.style.setProperty("--p", p.toFixed(4));
      });

      // Scroll-stack covered card scale (1 -> 0.95) and subtle brightness dim (1 -> 0.82) on desktop
      const isDesktop = window.innerWidth >= 1024;
      const cards = stackCardRefs.current;
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        if (!card) continue;
        if (!isDesktop || i === cards.length - 1) {
          card.style.setProperty("--stack-scale", "1");
          card.style.setProperty("--stack-dim", "1");
          continue;
        }
        const nextCard = cards[i + 1];
        if (!nextCard) continue;

        const currentRect = card.getBoundingClientRect();
        const nextRect = nextCard.getBoundingClientRect();
        const cardStickTop = STACK_TOP_OFFSETS[i];
        const nextStickTop = STACK_TOP_OFFSETS[i + 1];

        // As nextCard rises from bottom of card toward nextStickTop, scale current card smoothly to 0.95
        const travel = Math.max(1, currentRect.height);
        const rawCover =
          (currentRect.top + travel - nextRect.top) /
          Math.max(1, travel - (nextStickTop - cardStickTop));
        const cover = Math.max(0, Math.min(1, rawCover));

        const scale = 1 - cover * 0.05;
        const dim = 1 - cover * 0.16;
        card.style.setProperty("--stack-scale", scale.toFixed(4));
        card.style.setProperty("--stack-dim", dim.toFixed(4));
      }

      const reduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const about = aboutSectionRef.current;
      if (about) {
        const rect = about.getBoundingClientRect();
        const progress = reduced ? 1 : Math.max(0, Math.min(1, -rect.top / (vh * 0.85)));
        const ease = progress * progress * (3 - 2 * progress);
        const startSize = Math.min(390, rect.width - 28, vh);
        const width = startSize + (rect.width - startSize) * ease;
        const height = startSize + (vh - startSize) * ease;
        const heading = 30 + (Math.min(62, Math.max(36, rect.width * 0.045)) - 30) * ease;
        about.style.setProperty("--video-width", `${width}px`);
        about.style.setProperty("--video-height", `${height}px`);
        about.style.setProperty("--video-heading", `${heading}px`);
        const video = aboutVideoRef.current;
        if (video) {
          if (reduced || aboutPaused || rect.top >= vh || rect.bottom <= 0) video.pause();
          else if (video.paused) void video.play().catch(() => {});
        }
      }

      const experience = experienceSectionRef.current;
      if (experience) {
        const top = experience.getBoundingClientRect().top;
        const step = Math.floor((vh * 0.6 - top) / (vh * 0.67));
        setExperienceStep(Math.max(-1, Math.min(EXPERIENCE_ITEMS.length - 1, step)));
      }

      const agenda = agendaSectionRef.current;
      if (agenda) {
        const step = Math.floor(-agenda.getBoundingClientRect().top / (vh * 0.55));
        setAgendaStep(Math.max(0, Math.min(AGENDA_SESSIONS.length - 1, step)));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [aboutPaused]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const heroEl = heroSectionRef.current;
    if (!heroEl || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setHeroInView(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const videoEl = heroVideoRef.current;
    if (!videoEl || !showHeroVideo) return;

    if (prefersReducedMotion || !heroInView || heroVideoPaused) {
      videoEl.pause();
    } else {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }
  }, [heroInView, heroVideoPaused, prefersReducedMotion, showHeroVideo]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const target = heroMediaInnerRef.current;
    if (!target) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    target.style.setProperty("--mx", `${(relX * -8).toFixed(2)}px`);
    target.style.setProperty("--my", `${(relY * -8).toFixed(2)}px`);
  };

  useEffect(() => {
    if (speakersPaused) return;
    const timer = window.setInterval(() => {
      const el = speakersTrackRef.current;
      if (!el) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 16;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 340, behavior: "smooth" });
      }
    }, 5400);
    return () => window.clearInterval(timer);
  }, [speakersPaused]);

  const scrollTrack = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: "prev" | "next"
  ) => {
    const el = ref.current;
    if (!el) return;
    const delta = direction === "next" ? 340 : -340;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    scrollLeft: number;
    lastX: number;
    velocity: number;
    el: HTMLDivElement | null;
    inertiaId: number;
  }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    lastX: 0,
    velocity: 0,
    el: null,
    inertiaId: 0,
  });

  const handleTrackMouseDown = (
    e: React.MouseEvent<HTMLDivElement>,
    ref: React.RefObject<HTMLDivElement | null>
  ) => {
    const el = ref.current;
    if (!el) return;
    if (dragStateRef.current.inertiaId) {
      window.cancelAnimationFrame(dragStateRef.current.inertiaId);
    }
    dragStateRef.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      lastX: e.pageX,
      velocity: 0,
      el,
      inertiaId: 0,
    };
  };

  const handleTrackMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || !state.el) return;
    e.preventDefault();
    const x = e.pageX - state.el.offsetLeft;
    const walk = (x - state.startX) * 1.25;
    state.velocity = e.pageX - state.lastX;
    state.lastX = e.pageX;
    state.el.scrollLeft = state.scrollLeft - walk;
  };

  const handleTrackMouseUp = () => {
    const state = dragStateRef.current;
    if (!state.active || !state.el) return;
    state.active = false;
    const el = state.el;
    let vel = state.velocity * -1.4;
    const step = () => {
      if (Math.abs(vel) < 0.6) return;
      el.scrollLeft += vel;
      vel *= 0.92;
      state.inertiaId = window.requestAnimationFrame(step);
    };
    state.inertiaId = window.requestAnimationFrame(step);
    state.el = null;
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id.replace("#", ""));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFooterNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(footerEmail.trim())) {
      setFooterMsg({
        type: "err",
        text: "Please enter a valid email address.",
      });
      return;
    }
    setFooterMsg({
      type: "ok",
      text: "Thank you. You're subscribed for workshop updates.",
    });
    setFooterEmail("");
  };

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative min-h-screen w-full overflow-x-clip bg-[#35004F] font-sans text-[17px] leading-[1.6] text-[#FFFFFF] sm:text-[18px]",
        className
      )}
    >
      {/* Shared SVG Clip Paths */}
      <svg
        width="0"
        height="0"
        className="pointer-events-none absolute"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="heroShape" clipPathUnits="objectBoundingBox">
            <path d="M0.164 0H1V1H0.70L0.10 0.82C0.035 0.80 0 0.75 0 0.68Z" />
          </clipPath>
          <clipPath id="speaker-chevron-mask" clipPathUnits="objectBoundingBox">
            <path d="M 0.14 0.02 C 0.16 0 0.19 0 0.22 0 L 0.86 0 C 0.91 0 0.95 0.04 0.96 0.09 L 0.99 0.46 C 1 0.5 1 0.54 0.98 0.58 L 0.82 0.95 C 0.8 0.98 0.77 1 0.73 1 L 0.16 1 C 0.11 1 0.07 0.96 0.06 0.91 L 0.01 0.54 C 0 0.5 0.01 0.45 0.03 0.41 L 0.14 0.02 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Subtle Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#FF4D16] via-[#C50079] to-[#FFC4DE]"
        style={{ transform: "scaleX(var(--scroll-progress, 0.02))" }}
      />

      <main>
        {/* SECTION 1 & 2: HEADER (normal flex row at top of Hero) + HERO */}
        <section
          id="home"
          ref={heroSectionRef}
          data-parallax-section
          onMouseMove={handleHeroMouseMove}
          className="relative flex min-h-screen w-full flex-col overflow-hidden"
          style={{
            background:
              "radial-gradient(60% 70% at 62% 62%, #E0391F 0%, rgba(224, 57, 31, 0) 70%), radial-gradient(50% 50% at 25% 105%, #7A0F90 0%, transparent 70%), linear-gradient(110deg, #4D0A52 0%, #7A1070 45%, #A3204F 70%, #C4301F 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="dark-grain pointer-events-none absolute inset-0 z-0"
          />

          {/* Bottom-left small magenta diagonal shard */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-0 w-[18vw] min-w-[110px]"
            style={{
              backgroundColor: "#C2186F",
              clipPath: "polygon(0 100%, 0 88%, 100% 100%)",
            }}
          />

          {/* HEADER: Non-sticky normal flex row at top of hero, always above panel */}
          <header className="relative z-30 w-full">
            <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-6 py-5 sm:px-10 lg:px-12 lg:py-6">
              <BrandLogo
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#home");
                }}
              />

              <div className="hidden items-center gap-2 lg:flex">
                <nav
                  aria-label="Primary navigation"
                  className="flex items-center gap-1.5"
                >
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="shrink-0 whitespace-nowrap rounded-full bg-[#FFFFFF] px-4 py-2 font-sans text-[13.5px] font-medium text-[#3A0A2E] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFC4DE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>

                <button
                  type="button"
                  onClick={() => setRegisterModalOpen(true)}
                  className="shrink-0 whitespace-nowrap rounded-full bg-[#3A0A2E] px-5 py-2 font-sans text-[13.5px] font-medium text-[#FFFFFF] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4A0B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  Register Now
                </button>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-[#35004F] shadow-sm transition-transform hover:scale-105 lg:hidden"
              >
                <WorkshopIcon name="menu" className="h-5 w-5" />
              </button>
            </div>
          </header>

          {/* Mobile Full-Screen Purple Menu */}
          {mobileMenuOpen && (
            <div
              className="fixed inset-0 z-[70] flex flex-col justify-between p-6 lg:hidden"
              style={{
                background:
                  "linear-gradient(145deg, #35004F 0%, #7115A8 55%, #C50079 100%)",
              }}
            >
              <div className="flex items-center justify-between">
                <BrandLogo
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#home");
                  }}
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-[#35004F]"
                >
                  <WorkshopIcon name="close" className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-3">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.label}
                    href={link.href}
                    style={{ animationDelay: `${idx * 65}ms` }}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="mobile-menu-link w-fit rounded-full bg-[#FFFFFF] px-5 py-2.5 font-sans text-base font-medium text-[#35004F] transition-colors hover:bg-[#FFC4DE]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setRegisterModalOpen(true);
                }}
                className="w-full rounded-full bg-[#FFFFFF] py-4 text-center font-sans text-base font-medium text-[#35004F]"
              >
                Register Now
              </button>
            </div>
          )}

          {/* HERO CONTENT: Vertically centered left text column */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1360px] flex-1 items-center px-6 pb-8 pt-10 sm:px-10 min-[820px]:py-20 lg:px-12">
            <div className="w-full max-w-full min-[820px]:max-w-[min(560px,44vw)]">
              <RevealHeading
                as="h1"
                onLoad
                className="mb-6 font-serif text-[clamp(38px,4.6vw,68px)] font-normal leading-[1.1] tracking-[-0.02em] text-[#FFFFFF]"
              >
                Build Products
                <br className="hidden min-[820px]:inline" /> People Actually
                <br className="hidden min-[820px]:inline" /> Want to Use
              </RevealHeading>

              <div
                className="hero-item-anim"
                style={{ animationDelay: "180ms" }}
              >
                <p className="max-w-[460px] font-sans text-lg font-normal leading-[1.6] text-[#FFFFFF]/95 sm:text-xl">
                  A hands-on UX workshop for founders.
                </p>
              </div>

              <div
                className="hero-item-anim mt-8"
                style={{ animationDelay: "280ms" }}
              >
                <PillCtaButton
                  label="Reserve Your Spot"
                  variant="on-dark"
                  onClick={() => scrollToSection("#tickets")}
                />
              </div>
            </div>
          </div>

          {/* RIGHT MEDIA PANEL (mobile <820px block below text; >=820px right-edge absolute full height) */}
          <div className="relative z-10 mt-6 h-[320px] w-full shrink-0 min-[820px]:absolute min-[820px]:inset-y-0 min-[820px]:right-0 min-[820px]:mt-0 min-[820px]:h-auto min-[820px]:w-[51vw] min-[1260px]:min-w-[640px]">
            <div className="hero-media-wipe relative h-full w-full">
              <div
                className="hero-panel-shape relative h-full w-full overflow-hidden"
                style={{ backgroundColor: "#4D0A52" }}
              >
                <div
                  ref={heroMediaInnerRef}
                  className="pointer-events-none relative h-full w-full scale-[1.03] transition-transform duration-150 ease-out"
                  style={{
                    transform:
                      "scale(1.03) translate3d(var(--mx, 0px), var(--my, 0px), 0)",
                  }}
                >
                  {showHeroVideo ? (
                    <video
                      ref={heroVideoRef}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      poster={WORKSHOP_POSTER}
                      src={workshopVideo}
                      onError={() => setHeroVideoError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <img src={WORKSHOP_POSTER} alt="Founders reviewing UX research at a workshop table" className="h-full w-full object-cover object-center" />
                  )}

                  {/* Pink-magenta overlay tint */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20"
                    style={{ backgroundColor: "rgba(194, 39, 138, 0.40)" }}
                  />
                </div>

                {/* Video Pause / Play Button (bottom-right 24px, 36px dark maroon #3A0A2E circle) */}
                {showHeroVideo && (
                  <button
                    type="button"
                    onClick={() => setHeroVideoPaused((prev) => !prev)}
                    aria-label={
                      heroVideoPaused ? "Play hero video" : "Pause hero video"
                    }
                    aria-pressed={heroVideoPaused}
                    className="absolute bottom-6 right-6 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-[#3A0A2E] text-[#FFFFFF] shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                  >
                    {heroVideoPaused ? (
                      <WorkshopIcon name="play" className="h-4 w-4 fill-current" />
                    ) : (
                      <WorkshopIcon name="pause" className="h-4 w-4 fill-current" />
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          ref={aboutSectionRef}
          className="about-scroll bg-[#FF4D16]"
        >
          <div className="workshop-sticky about-stage">
            <div className="about-film">
              <video ref={aboutVideoRef} src={workshopVideo} poster={WORKSHOP_POSTER}
                autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
              <div className="about-film-scrim" aria-hidden="true" />
            </div>
            <div className="about-copy relative z-10 mx-auto max-w-3xl px-6 text-center">
              <h2 className="mb-4 font-serif text-[clamp(28px,4.5vw,62px)] leading-[1.1] text-white">
                Better Products Start With Better User Understanding
              </h2>
              <p className="mx-auto max-w-xl text-base leading-relaxed text-white sm:text-lg">
                Great products aren&apos;t built on assumptions — they&apos;re built around real people and real problems.
              </p>
              <div className="mt-6">
                <PillCtaButton label="Reserve Your Spot" variant="on-dark" onClick={() => scrollToSection("#tickets")} />
              </div>
            </div>
            <button type="button" className="about-film-control absolute bottom-5 right-5 z-20 grid size-10 place-items-center rounded-full bg-[#35004F] text-white"
              onClick={() => setAboutPaused((paused) => !paused)}
              aria-label={aboutPaused ? "Play About video" : "Pause About video"}>
              {aboutPaused ? <WorkshopIcon name="play" size={16} /> : <WorkshopIcon name="pause" size={16} />}
            </button>
          </div>
        </section>

        {/* SECTION 4: WHAT YOU'LL LEARN — SCROLL STACK (NO overflow-hidden on section/parent so sticky works) */}
        <section
          id="learn"
          data-parallax-section
          className="relative py-[96px] lg:py-[136px]"
          style={{
            background:
              "linear-gradient(145deg, #FF4D16 0%, #DF264A 46%, #C50079 100%)",
          }}
        >
          {/* Decorative background shapes clipped strictly inside non-ancestor inset layer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <div className="parallax-y absolute -left-32 top-16 h-[340px] w-[360px] opacity-85">
              <svg viewBox="0 0 240 240" className="h-full w-full" fill="none">
                <path
                  d="M108 16C115.5 11.7 124.5 11.7 132 16L205.9 58.6C213.4 62.9 218 70.9 218 79.5V164.5C218 173.1 213.4 181.1 205.9 185.4L132 228C124.5 232.3 115.5 232.3 108 228L34.1 185.4C26.6 181.1 22 173.1 22 164.5V79.5C22 70.9 26.6 62.9 34.1 58.6L108 16Z"
                  fill="url(#learn-petal-grad)"
                />
                <defs>
                  <linearGradient
                    id="learn-petal-grad"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#7115A8" />
                    <stop offset="100%" stopColor="#35004F" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-14">
            {/* Sticky Left Column on desktop: Heading + Glassy Hexagon ("6 / Learning Modules") */}
            <div className="lg:sticky lg:top-[120px] lg:col-span-5 lg:self-start">
              <RevealHeading className="mb-8 font-serif text-[clamp(36px,4.2vw,56px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#FFFFFF]">
                The Skills to Build More User-Centered Products
              </RevealHeading>

              <div className="relative flex h-[220px] w-[220px] items-center justify-center sm:h-[250px] sm:w-[250px]">
                <svg
                  viewBox="0 0 240 240"
                  className="soft-float h-full w-full drop-shadow-[0_18px_36px_rgba(53,0,79,0.22)]"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="learn-hex-glass"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="rgba(255,255,255,0.24)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M108 16C115.5 11.7 124.5 11.7 132 16L205.9 58.6C213.4 62.9 218 70.9 218 79.5V164.5C218 173.1 213.4 181.1 205.9 185.4L132 228C124.5 232.3 115.5 232.3 108 228L34.1 185.4C26.6 181.1 22 173.1 22 164.5V79.5C22 70.9 26.6 62.9 34.1 58.6L108 16Z"
                    fill="url(#learn-hex-glass)"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-serif text-[72px] font-normal leading-none text-[#FFFFFF] sm:text-[84px]">
                    6
                  </span>
                  <span className="mt-1.5 font-sans text-sm font-medium tracking-wide text-[#FFFFFF] sm:text-base">
                    Learning Modules
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: 6 Scroll-Stacking Cards (static vertical list on mobile) */}
            <div className="flex flex-col gap-5 lg:col-span-7 lg:block">
              {LEARN_MODULES.map((mod, idx) => {
                const topPx = STACK_TOP_OFFSETS[idx];
                const isLast = idx === LEARN_MODULES.length - 1;
                const isMaroon = idx === 2 || idx === 5;
                return (
                  <div
                    key={mod.num}
                    ref={(el) => {
                      stackCardRefs.current[idx] = el;
                    }}
                    className={cn(
                      "stack-card relative flex min-h-[220px] flex-col justify-between rounded-[24px] p-[30px] shadow-[0_20px_50px_rgba(53,0,79,0.2)] lg:sticky lg:top-[var(--stack-top)]",
                      !isLast ? "lg:mb-[24vh]" : "lg:mb-0",
                      STACK_CARD_STYLES[idx]
                    )}
                    style={
                      {
                        "--stack-top": `${topPx}px`,
                        zIndex: idx + 1,
                      } as React.CSSProperties
                    }
                  >
                    <span
                      className={cn(
                        "font-sans text-xs font-semibold tabular-nums tracking-wider",
                        isMaroon ? "text-[#FFC4DE]" : "text-[#C50079]"
                      )}
                    >
                      {mod.num}
                    </span>

                    <div className="mt-6">
                      <h3 className="mb-2 font-serif text-[28px] font-normal leading-[1.15] sm:text-[32px]">
                        {mod.title}
                      </h3>
                      <p
                        className={cn(
                          "font-sans text-base leading-relaxed sm:text-[17px]",
                          isMaroon ? "text-[#FFFFFF]/90" : "text-[#35004F]/85"
                        )}
                      >
                        {mod.line}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: WHO SHOULD ATTEND (Sequential reveal + light sweep, no borders) */}
        <section
          data-parallax-section
          className={cn(
            "audience-section relative overflow-hidden bg-[#35004F] py-[104px] lg:py-[144px]",
            audienceIn && "in"
          )}
        >
          <div
            className="pointer-events-none absolute -inset-y-12 inset-x-0 z-0"
            style={{
              transform:
                "translate3d(0, calc(var(--p, 0.5) * 44px - 22px), 0)",
              willChange: "transform",
            }}
          >
            <img
              src={WORKSHOP_IMAGES.whoShouldAttend}
              alt="Startup founders and product teams collaborating around a workshop table"
              referrerPolicy="no-referrer"
              className="audience-bg-img h-full w-full object-cover object-center"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "linear-gradient(115deg, rgba(53,0,79,0.9) 0%, rgba(113,21,168,0.74) 55%, rgba(53,0,79,0.88) 100%)",
            }}
          />

          <div
            aria-hidden="true"
            className="audience-bg-scrim pointer-events-none absolute inset-0 z-0 bg-[#180224]"
          />

          <div
            aria-hidden="true"
            className="parallax-y pointer-events-none absolute -left-24 top-0 z-0 h-full w-[280px] opacity-90 sm:w-[400px]"
          >
            <div
              className="h-full w-full"
              style={{
                background:
                  "linear-gradient(155deg, #7115A8 0%, #C50079 50%, #FF4D16 100%)",
                clipPath: "polygon(0% 0%, 100% 0%, 42% 100%, 0% 100%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-8">
            <h2 className="audience-heading mb-10 max-w-2xl pb-[0.1em] font-serif text-[clamp(36px,4.6vw,62px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#FFFFFF]">
              Built for People Building Products
            </h2>

            <div ref={audienceRevealRef} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {AUDIENCE_ITEMS.map((title, idx) => (
                <div
                  key={title}
                  className={cn(
                    "audience-card",
                    idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""
                  )}
                  style={{ transitionDelay: `${120 + idx * 125}ms`, "--fly-x": `${[-180, 165, -140, 0, 150][idx]}px`, "--fly-angle": `${[-10, 10, -8, 6, 9][idx]}deg` } as React.CSSProperties}
                >
                  <div
                    className="relative flex h-full items-center overflow-hidden rounded-[20px] p-6 backdrop-blur-md transition-transform duration-200 hover:-translate-y-[6px]"
                    style={{ backgroundColor: "rgba(58, 10, 79, 0.55)" }}
                  >
                    <span
                      aria-hidden="true"
                      className="audience-card-sweep pointer-events-none absolute inset-0 z-0"
                      style={{
                        background:
                          "linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.12) 50%, transparent 80%)",
                        animationDelay: `${280 + idx * 140}ms`,
                      }}
                    />
                    <span className="relative z-10 font-serif text-2xl font-normal leading-[1.2] text-[#FFFFFF] sm:text-[26px]">
                      {title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section ref={experienceSectionRef} className="experience-scroll bg-gradient-to-br from-[#7115A8] to-[#C50079]">
          <div className="workshop-sticky workshop-experience mx-auto grid max-w-[1200px] content-center gap-8 px-6 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div>
              <h2 className="mb-6 max-w-xl font-serif text-[clamp(32px,4.5vw,60px)] leading-[1.1] text-white">
                Learn by Doing, Not Just Listening
              </h2>
              <div className="experience-copy">
                {EXPERIENCE_ITEMS.map((item, idx) => (
                  <article key={item.title} className={cn("experience-card rounded-[20px] bg-[#35004F]/60 p-5 sm:p-7",
                    Math.max(0, experienceStep) === idx && "is-current",
                    experienceStep === idx && "is-revealed",
                    experienceStep > idx && "is-past")}>
                    <h3 className="font-serif text-2xl text-white sm:text-3xl">{item.title}</h3>
                    <p className="experience-detail mt-2 leading-relaxed text-white/90">{item.line}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="experience-images relative aspect-[16/9] overflow-hidden rounded-[20px] bg-[#35004F] lg:aspect-[5/4]">
              {[
                [WORKSHOP_IMAGES.experienceWireframe, "Sketching a product wireframe"],
                [WORKSHOP_IMAGES.experienceGroup, "Founders collaborating on a workshop exercise"],
                [WORKSHOP_IMAGES.experienceWhiteboard, "Mapping a user journey with sticky notes"],
                [WORKSHOP_IMAGES.experienceGuidance, "A mentor giving product feedback"],
              ].map(([src, alt], idx) => (
                <img key={src} src={src} alt={alt} referrerPolicy="no-referrer"
                  className={cn("experience-image h-full w-full object-cover",
                    Math.max(0, experienceStep) === idx && "is-current")} />
              ))}
            </div>
          </div>
        </section>

        <section ref={agendaSectionRef} className="agenda-scroll bg-[#FFC4DE] text-[#35004F]">
          <div className="workshop-sticky agenda-stage mx-auto flex max-w-[1200px] flex-col justify-center px-6 sm:px-8">
            <h2 className="mb-8 max-w-2xl font-serif text-[clamp(32px,4.5vw,60px)] leading-[1.1]">
              Your Learning Journey, Step by Step
            </h2>
            <div className="agenda-deck">
              {AGENDA_SESSIONS.map((title, idx) => (
                <article key={title} className={cn("agenda-session flex min-h-[200px] items-end rounded-[24px] bg-white p-7 sm:p-10",
                  agendaStep === idx && "is-current",
                  agendaStep > idx && "is-past")}>
                  <h3 className="font-serif text-[clamp(28px,4.4vw,54px)] leading-[1.12]">{title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: SPEAKERS / INSTRUCTORS */}
        <section
          id="speakers"
          data-parallax-section
          className="relative overflow-hidden bg-[#35004F] py-[96px] lg:py-[136px]"
        >
          <div
            aria-hidden="true"
            className="dark-grain pointer-events-none absolute inset-0 z-0"
          />

          <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <RevealHeading className="mb-4 font-serif text-[clamp(36px,4.4vw,58px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#FFFFFF]">
                  Learn From Experienced UX Practitioners
                </RevealHeading>
                <RevealBlock delayMs={90}>
                  <p className="max-w-2xl font-sans text-[17px] leading-[1.6] text-[#FFFFFF]/90 sm:text-[18px]">
                    Meet the practitioners guiding your workshop sessions.
                  </p>
                </RevealBlock>
              </div>

              <div className="flex shrink-0 items-center gap-2.5 lg:hidden">
                <button
                  type="button"
                  onClick={() => scrollTrack(speakersTrackRef, "prev")}
                  aria-label="Previous speakers"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF]/[0.14] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#35004F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  <WorkshopIcon name="arrowLeft" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(speakersTrackRef, "next")}
                  aria-label="Next speakers"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF]/[0.14] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#35004F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  <WorkshopIcon name="arrowRight" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSpeakersPaused((p) => !p)}
                  aria-label={
                    speakersPaused
                      ? "Play speakers carousel"
                      : "Pause speakers carousel"
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF]/[0.14] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#35004F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  {speakersPaused ? (
                    <WorkshopIcon name="play" className="h-4 w-4" />
                  ) : (
                    <WorkshopIcon name="pause" className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div
              ref={speakersTrackRef}
              onMouseDown={(e) => handleTrackMouseDown(e, speakersTrackRef)}
              onMouseMove={handleTrackMouseMove}
              onMouseUp={handleTrackMouseUp}
              onMouseLeave={handleTrackMouseUp}
              className="no-scrollbar relative z-10 mt-12 flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-2 active:cursor-grabbing lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible"
            >
              {SPEAKERS.map((speaker, idx) => (
                <RevealBlock
                  key={speaker.name}
                  delayMs={idx * 90}
                  className="w-[290px] shrink-0 snap-start sm:w-[320px] lg:w-auto"
                >
                  <article className="group flex h-full flex-col">
                    <div
                      className="relative overflow-hidden rounded-[24px] p-4 shadow-2xl"
                      style={{
                        background:
                          "linear-gradient(135deg, #FF4D16 0%, #C50079 65%, #7115A8 100%)",
                      }}
                    >
                      <RevealPhoto
                        src={speaker.image}
                        alt={speaker.name}
                        clipPath="url(#speaker-chevron-mask)"
                        className="aspect-[4/4.3] w-full"
                        imgClassName="object-cover object-[50%_18%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                        delayMs={idx * 80}
                      />
                    </div>

                    <div className="mt-5 px-1">
                      <h3 className="mb-1 font-serif text-[28px] font-normal leading-[1.15] text-[#FFFFFF]">
                        {speaker.name}
                      </h3>
                      <p className="font-sans text-sm font-medium text-[#FFC4DE]">
                        {speaker.role}
                      </p>
                      <p className="mt-2 font-sans text-[15.5px] leading-relaxed text-[#FFFFFF]/85">
                        {speaker.bio}
                      </p>
                    </div>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9: KEY TAKEAWAYS (5 short lines) */}
        <section
          data-parallax-section
          className="relative overflow-hidden bg-[#35004F] py-[104px] lg:py-[144px]"
        >
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <img
              src={WORKSHOP_IMAGES.takeawaysBg}
              alt="Conference audience attending a UX workshop session"
              referrerPolicy="no-referrer"
              className="h-full w-full scale-105 object-cover opacity-40 blur-[2px]"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "linear-gradient(160deg, rgba(53,0,79,0.88) 0%, rgba(113,21,168,0.82) 52%, rgba(197,0,121,0.84) 100%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1200px] px-6 text-center sm:px-8">
            <div className="mx-auto max-w-3xl">
              <RevealHeading className="mb-10 font-serif text-[clamp(36px,4.5vw,60px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#FFFFFF]">
                Leave With More Than Just Knowledge
              </RevealHeading>

              <ul className="mx-auto max-w-xl space-y-4 text-left">
                {TAKEAWAY_ITEMS.map((item, idx) => (
                  <TakeawayRow key={item} item={item} index={idx} />
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 10: REGISTRATION / TICKETS (Heading, one line, card) */}
        <section
          id="tickets"
          data-parallax-section
          className="relative overflow-hidden bg-[#FFC4DE] py-[96px] text-[#35004F] lg:py-[140px]"
        >
          <div
            aria-hidden="true"
            className="parallax-y-reverse pointer-events-none absolute -bottom-16 -left-16 z-0 h-56 w-80 opacity-90"
          >
            <div
              className="h-full w-full"
              style={{
                background:
                  "linear-gradient(135deg, #FF4D16 0%, #C50079 100%)",
                clipPath: "polygon(0% 28%, 100% 100%, 0% 100%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <RevealHeading className="mb-4 font-serif text-[clamp(36px,4.5vw,60px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#35004F]">
                Invest in Building Better Products
              </RevealHeading>
              <RevealBlock delayMs={90}>
                <p className="max-w-md font-sans text-[17px] leading-[1.6] text-[#35004F]/90 sm:text-[18.5px]">
                  Choose your ticket and secure your place in the workshop.
                </p>
              </RevealBlock>
            </div>

            <RevealBlock delayMs={90} className="lg:col-span-6">
              <div className="rounded-[24px] bg-[#FFFFFF] p-7 shadow-[0_22px_54px_rgba(53,0,79,0.12)] transition-transform duration-300 hover:-translate-y-1 sm:p-10">
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6">
                  <h3 className="font-serif text-3xl font-normal leading-[1.15] text-[#35004F]">
                    General Admission
                  </h3>
                  <span className="font-serif text-2xl font-normal text-[#35004F] sm:text-3xl">
                    {WORKSHOP_DETAILS.ticketPrice}
                  </span>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {TICKET_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-center gap-3">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFC4DE] text-[#35004F]">
                        <WorkshopIcon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      <span className="font-sans text-base text-[#35004F]">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <PillCtaButton
                    label="Register Now"
                    variant="on-light"
                    onClick={() => setRegisterModalOpen(true)}
                    className="w-full"
                  />
                </div>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* SECTION 11: FAQ */}
        <section
          id="faq"
          data-parallax-section
          className="relative bg-[#FFFFFF] py-[96px] text-[#35004F] lg:py-[136px]"
        >
          <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
              <RevealHeading className="mb-4 font-serif text-[clamp(36px,4.4vw,58px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#35004F]">
                Frequently Asked Questions
              </RevealHeading>
            </div>

            <div className="lg:col-span-7">
              <UnboundAccordion items={FAQ_ITEMS} defaultOpen={0} />
            </div>
          </div>
        </section>

        {/* SECTION 12: FINAL CTA (Heading + one short line + CTA) */}
        <section
          data-parallax-section
          className="relative overflow-hidden py-[96px] lg:py-[136px]"
          style={{
            background:
              "linear-gradient(112deg, #35004F 0%, #7115A8 40%, #C50079 74%, #FF4D16 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="dark-grain pointer-events-none absolute inset-0 z-0"
          />

          <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <div className="relative h-[320px] overflow-hidden rounded-[24px] shadow-2xl sm:h-[400px] lg:col-span-6 lg:h-[460px]">
              <RevealPhoto
                src={WORKSHOP_IMAGES.finalCtaNetworking}
                alt="Founders networking and reviewing UX concepts around a laptop"
                direction="left"
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(53,0,79,0.1) 0%, rgba(113,21,168,0.45) 70%, rgba(113,21,168,0.88) 100%)",
                }}
              />
            </div>

            <div className="lg:col-span-6">
              <RevealHeading className="mb-5 font-serif text-[clamp(36px,4.5vw,58px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#FFFFFF]">
                Stop Guessing. Start Building for Your Users
              </RevealHeading>

              <RevealBlock delayMs={100}>
                <p className="max-w-xl font-sans text-[17px] leading-[1.6] text-[#FFFFFF]/95 sm:text-[18.5px]">
                  Turn real user insights into better product experiences.
                </p>
              </RevealBlock>

              <RevealBlock delayMs={200} className="mt-8">
                <PillCtaButton
                  label="Secure Your Spot"
                  variant="on-dark"
                  pulse
                  onClick={() => setRegisterModalOpen(true)}
                />
              </RevealBlock>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 13: FOOTER */}
      <footer
        className="relative overflow-hidden py-16 sm:py-20"
        style={{
          background:
            "linear-gradient(135deg, #250038 0%, #35004F 55%, #7115A8 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="dark-grain pointer-events-none absolute inset-0 z-0"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-12 z-0 h-[360px] w-[520px] opacity-20"
          style={{
            background: "linear-gradient(135deg, #FF4D16 0%, #C50079 100%)",
            clipPath: "polygon(30% 0%, 100% 0%, 70% 100%, 0% 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <BrandLogo
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#home");
                }}
              />
              <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-[#FFFFFF]/80">
                A hands-on UX workshop helping founders build better digital
                experiences.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href="#home"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF]/[0.14] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#35004F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  <WorkshopIcon name="linkedin" className="h-4 w-4" />
                </a>
                <a
                  href="#home"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF]/[0.14] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#35004F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  <WorkshopIcon name="instagram" className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-8">
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                <h3 className="font-serif text-[28px] font-normal leading-[1.2] text-[#FFFFFF] md:col-span-5 sm:text-[34px]">
                  Stay ahead of what&apos;s next
                </h3>

                <div className="md:col-span-7">
                  <form
                    onSubmit={handleFooterNewsletter}
                    className="flex items-center rounded-full bg-[#FFFFFF]/[0.14] p-1.5 backdrop-blur-sm transition-colors focus-within:bg-[#FFFFFF]/[0.20]"
                  >
                    <input
                      type="email"
                      value={footerEmail}
                      onChange={(e) => setFooterEmail(e.target.value)}
                      placeholder="Enter your email address"
                      aria-label="Enter your email address"
                      className="w-full rounded-full bg-transparent px-4 py-2 font-sans text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/70 focus-visible:outline-none sm:text-base"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe for updates"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] text-[#35004F] transition-transform duration-200 hover:scale-105 hover:bg-[#FFC4DE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                    >
                      <WorkshopIcon name="arrowRight" className="h-4 w-4" />
                    </button>
                  </form>
                  {footerMsg && (
                    <p
                      className={cn(
                        "mt-2 font-sans text-xs font-medium",
                        footerMsg.type === "ok"
                          ? "text-[#FFC4DE]"
                          : "text-[#FF4D16]"
                      )}
                    >
                      {footerMsg.text}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 pt-10 text-sm text-[#FFFFFF]/85 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]/65">
                Quick Links
              </p>
              <ul className="mt-3 space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="transition-colors hover:text-[#FFFFFF]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]/65">
                Contact Information
              </p>
              <p className="mt-3 text-[#FFFFFF]/85">
                UX for Founders Workshop Team
              </p>
            </div>

            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]/65">
                Email Address
              </p>
              <a
                href="mailto:hello@uxforfounders.com"
                className="mt-3 inline-block transition-colors hover:text-[#FFFFFF]"
              >
                hello@uxforfounders.com
              </a>
            </div>

            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]/65">
                Privacy Policy
              </p>
              <a
                href="#home"
                className="mt-3 inline-block transition-colors hover:text-[#FFFFFF]"
              >
                View Privacy Policy
              </a>
            </div>

            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]/65">
                Terms &amp; Conditions
              </p>
              <a
                href="#home"
                className="mt-3 inline-block transition-colors hover:text-[#FFFFFF]"
              >
                View Terms &amp; Conditions
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 text-xs text-[#FFFFFF]/60">
            <p>© 2027 UX for Founders Workshop. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <RegistrationModal
        open={registerModalOpen}
        onClose={() => setRegisterModalOpen(false)}
      />
    </div>
  );
}
