import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-[6] bg-paper px-6 pb-8 text-ink lg:px-20">
      <div className="border-t hairline-ink pt-6 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-ink/70">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
