const resized = import.meta.glob<string>("../assets/responsive/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

export const photoUrl = (name: string, width: number) => resized[`../assets/responsive/${name}-${width}.webp`];

interface PhotoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  name: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}

/** Site photo served at the smallest width that fits its slot. */
const Photo = ({ name, alt, sizes, priority = false, ...props }: PhotoProps) => (
  <img
    {...props}
    alt={alt}
    sizes={sizes}
    srcSet={`${photoUrl(name, 480)} 480w, ${photoUrl(name, 640)} 640w, ${photoUrl(name, 800)} 800w`}
    src={photoUrl(name, 800)}
    loading={priority ? "eager" : "lazy"}
    decoding="async"
    {...(priority ? { fetchpriority: "high" } : {})}
  />
);

export default Photo;
