import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[440px] flex-col items-center px-6 pt-20 pb-10 sm:pt-28">
      <ProfileHeader name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />
      <div className="mt-12 w-full">
        <LinkList links={profile.links} />
      </div>
      <footer className="mt-auto pt-16 text-xs font-medium tracking-wide text-stone-400">
        🌳 링크나무
      </footer>
    </main>
  );
}
