export default function SectionHeading({ id, eyebrow, title, intro }) {
  return (
    <div className="mb-10 max-w-2xl">
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold tracking-wider text-teal-400 uppercase">
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="text-3xl font-bold text-white sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-slate-400">{intro}</p>}
    </div>
  )
}
