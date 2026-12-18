"use client";

type Props = {
  id: string;
  title: string;
  url: string;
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

export default function LinkCard({ id, title, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(id)}
      className="block w-full rounded-[22px] border border-white/70 bg-white/45 px-6 py-[18px] text-center text-[15px] font-medium tracking-tight text-stone-800 shadow-[0_1px_2px_rgba(120,60,30,0.04),0_8px_24px_-12px_rgba(120,60,30,0.18)] backdrop-blur-xl backdrop-saturate-150 transition duration-300 ease-out hover:border-white hover:bg-white/65 hover:shadow-[0_1px_2px_rgba(120,60,30,0.05),0_12px_32px_-14px_rgba(120,60,30,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:scale-[0.99] motion-reduce:transition-none"
    >
      {title}
    </a>
  );
}
