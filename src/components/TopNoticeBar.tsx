import Image from "next/image";

/**
 * TopNoticeBar Component
 * Promotional banner displayed at the top of the page
 */
const TopNoticeBar = () => {
  return (
    <div className="bg-primary text-white h-[44px] min-h-[44px] px-4 text-center text-xs font-semibold tracking-wide uppercase flex items-center justify-center gap-2">
      <Image
        src="/icons/flash.svg"
        alt=""
        width={12}
        height={12}
        className="inline-block w-3 h-3"
      />
      <span className="border-b border-white border-solid leading-none">
        UNLOCK THE PRE-RACE PASTE
      </span>
      <span className="ml-3">Find the spirit to be finish! 1 FREE with a 7 pack</span>
    </div>
  );
};

export default TopNoticeBar;
