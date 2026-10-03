export function ExhibitFilm({ poster, alt }: { poster: string; alt: string }) {
  const src = poster.replace(/\.jpg$/, ".mp4");

  return (
    <>
      <video
        className="aspect-photo w-full object-cover motion-reduce:hidden"
        autoPlay
        muted
        loop
        playsInline
        poster={poster}
        aria-label={alt}
      >
        <source src={src} type="video/mp4" />
      </video>
      <img
        src={poster}
        alt={alt}
        className="aspect-photo hidden w-full object-cover motion-reduce:block"
      />
    </>
  );
}
