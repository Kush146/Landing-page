/**
 * Navbar icons – Figma specs
 * Search: 14×14 (viewBox 16×16) | Bag: 16×16 (viewBox 18×18) | User: 15×18 (viewBox 16×20)
 */

export function SearchIcon({ className = "w-[14px] h-[14px] text-white" }: { className?: string }) {
  return (
    <svg
      className={className}
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M14.6 14.6001L11.0563 11.0564M11.0563 11.0564C11.6251 10.4877 12.0763 9.81242 12.3841 9.06928C12.6919 8.32614 12.8503 7.52964 12.8503 6.72527C12.8503 5.9209 12.6919 5.12441 12.3841 4.38127C12.0763 3.63813 11.6251 2.9629 11.0563 2.39412C10.4875 1.82534 9.81229 1.37417 9.06915 1.06635C8.32601 0.75853 7.52952 0.600098 6.72515 0.600098C5.92078 0.600098 5.12429 0.75853 4.38115 1.06635C3.63801 1.37417 2.96277 1.82535 2.394 2.39412C1.24531 3.54281 0.599976 5.10078 0.599976 6.72527C0.599976 8.34977 1.24531 9.90773 2.394 11.0564C3.54269 12.2051 5.10065 12.8504 6.72515 12.8504C8.34965 12.8504 9.90761 12.2051 11.0563 11.0564Z"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BagIcon({ className = "w-4 h-4 text-white" }: { className?: string }) {
  return (
    <svg
      className={className}
      width={18}
      height={18}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M1.40173 12.4247C0.650114 9.41485 0.274303 7.91081 1.06359 6.89876C1.85288 5.88672 3.40255 5.88672 6.50101 5.88672H10.557C13.6563 5.88672 15.2051 5.88672 15.9944 6.89876C16.7837 7.91081 16.4079 9.41572 15.6562 12.4247C15.1779 14.3391 14.9397 15.2959 14.2266 15.8537C13.5135 16.4106 12.528 16.4106 10.557 16.4106H6.50101C4.52998 16.4106 3.54447 16.4106 2.83139 15.8537C2.11831 15.2959 1.87916 14.3391 1.40173 12.4247Z"
        stroke="currentColor"
        strokeWidth={1.25}
      />
      <path
        d="M15.0987 6.32539L14.4767 4.04084C14.2367 3.15946 14.1166 2.71921 13.8705 2.38683C13.625 2.05662 13.2917 1.80224 12.9086 1.6528C12.5232 1.50195 12.0676 1.50195 11.1566 1.50195M1.95844 6.32539L2.58041 4.04084C2.82043 3.15946 2.94045 2.71921 3.18661 2.38683C3.43205 2.05662 3.76538 1.80224 4.14847 1.6528C4.53392 1.50195 4.98945 1.50195 5.9005 1.50195"
        stroke="currentColor"
        strokeWidth={1.25}
      />
      <path
        d="M5.90155 1.50199C5.90155 1.2694 5.99384 1.04633 6.15813 0.881864C6.32241 0.717397 6.54523 0.625 6.77756 0.625H10.2816C10.514 0.625 10.7368 0.717397 10.9011 0.881864C11.0653 1.04633 11.1576 1.2694 11.1576 1.50199C11.1576 1.73458 11.0653 1.95765 10.9011 2.12211C10.7368 2.28658 10.514 2.37898 10.2816 2.37898H6.77756C6.54523 2.37898 6.32241 2.28658 6.15813 2.12211C5.99384 1.95765 5.90155 1.73458 5.90155 1.50199Z"
        stroke="currentColor"
        strokeWidth={1.25}
      />
    </svg>
  );
}

export function UserIcon({ className = "w-[15px] h-[18px] text-white" }: { className?: string }) {
  return (
    <svg
      className={className}
      width={16}
      height={20}
      viewBox="0 0 16 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M10.4113 12.0454H5.50566C2.79609 12.0454 0.599976 14.2415 0.599976 16.9511V17.7687C0.599976 17.7687 3.15502 18.5863 7.9585 18.5863C12.762 18.5863 15.317 17.7687 15.317 17.7687V16.9511C15.317 14.2415 13.1209 12.0454 10.4113 12.0454Z"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeMiterlimit={10}
        strokeLinecap="square"
      />
      <path
        d="M3.87048 4.68816C3.87048 2.43073 5.70112 0.600098 7.95855 0.600098C10.216 0.600098 12.0466 2.43073 12.0466 4.68816C12.0466 6.9456 10.216 9.59385 7.95855 9.59385C5.70112 9.59385 3.87048 6.9456 3.87048 4.68816Z"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeMiterlimit={10}
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Hamburger menu icon (mobile) – three lines
 */
export function HamburgerIcon({ className = "text-white" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-1.5 ${className}`} aria-hidden>
      <span className="block h-0.5 w-5 rounded bg-current" />
      <span className="block h-0.5 w-5 rounded bg-current" />
      <span className="block h-0.5 w-5 rounded bg-current" />
    </div>
  );
}
