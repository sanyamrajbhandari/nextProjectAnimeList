export default function Footer() {
  return (
    <footer className="border-t border-line py-6 text-center text-xs text-muted">
      Data from{" "}
      <a href="https://anilist.co" target="_blank" rel="noreferrer" className="text-brand hover:underline">
        AniList
      </a>{" "}
      · Built live on YouTube
    </footer>
  );
}
