type IframePreviewProps = {
  src: string;
  title: string;
};

export function IframePreview({ src, title }: IframePreviewProps) {
  return (
    <div className="absolute inset-0">
      {/* Fallback — sits behind iframe, visible if iframe is blank or blocked */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-ink">
        <p className="eyebrow text-paper/25">{title}</p>
        <span className="eyebrow text-sienna">Visit site &#8599;</span>
      </div>

      {/* Live preview */}
      <iframe
        src={src}
        title={title}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0 saturate-[0.85]"
      />

      {/* Clickable overlay — hover effect + opens site in new tab */}
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="group absolute inset-0 z-10"
        aria-label={`Visit ${title} live site`}
      >
        <div className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/50">
          <span className="eyebrow translate-y-2 text-paper opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Visit site &#8599;
          </span>
        </div>
      </a>
    </div>
  );
}
