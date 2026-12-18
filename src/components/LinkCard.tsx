"use client";

type Props = {
  id: string;
  title: string;
  url: string;
  count: number;
  onClick: (id: string) => void;
};

function recordClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // sendBeacon은 페이지를 떠나도 전송이 보장되어 링크 이동을 막지 않습니다.
  if (navigator.sendBeacon?.("/api/clicks", new Blob([body], { type: "application/json" }))) {
    return;
  }
  fetch("/api/clicks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

export default function LinkCard({ id, title, url, count, onClick }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        recordClick(id);
        onClick(id);
      }}
      className="relative block w-full rounded-[22px] border border-white/70 bg-white/45 px-16 py-[18px] text-center text-[15px] font-medium tracking-tight text-stone-800 shadow-[0_1px_2px_rgba(120,60,30,0.04),0_8px_24px_-12px_rgba(120,60,30,0.18)] backdrop-blur-xl backdrop-saturate-150 transition duration-300 ease-out hover:border-white hover:bg-white/65 hover:shadow-[0_1px_2px_rgba(120,60,30,0.05),0_12px_32px_-14px_rgba(120,60,30,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:scale-[0.99] motion-reduce:transition-none"
    >
      {title}
      <span className="absolute top-1/2 right-6 -translate-y-1/2 text-xs font-normal text-stone-400 tabular-nums"
      >
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
