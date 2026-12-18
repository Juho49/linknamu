import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  imageUrl?: string;
};

export default function ProfileHeader({ name, bio, imageUrl }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-white/50 p-1.5 shadow-[0_8px_30px_-12px_rgba(120,60,30,0.35)] ring-1 ring-white/70 backdrop-blur-md">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`${name} 프로필 사진`}
            width={96}
            height={96}
            priority
            className="h-24 w-24 rounded-full object-cover"
          />
        ) : (
          <div
            aria-label={`${name} 프로필 사진`}
            className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-orange-300 via-rose-300 to-amber-200 text-3xl font-semibold text-white"
          >
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-6 text-[22px] font-semibold tracking-tight text-stone-900">{name}</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-stone-500">{bio}</p>
    </header>
  );
}
