export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 (예: "/profile.jpg"). 비워 두면 이름 첫 글자로 대체됩니다. */
  imageUrl?: string;
  links: LinkItem[];
};

// TODO: 실제 내 정보와 링크로 바꿔 주세요.
export const profile: Profile = {
  name: "이주호",
  bio: "바이브 코딩 입문자",
  imageUrl: undefined,
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "blog", title: "Blog", url: "https://example.com/blog" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com/" },
    { id: "youtube", title: "YouTube", url: "https://youtube.com/" },
  ],
};
