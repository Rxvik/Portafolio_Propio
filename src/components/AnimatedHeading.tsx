import { Fragment, type CSSProperties } from 'react'

interface AnimatedHeadingProps {
  lines: string[]
  className?: string
}

export default function AnimatedHeading({ lines, className }: AnimatedHeadingProps) {
  return (
    <h1 className={className}>
      {lines.map((line, index) => (
        <Fragment key={line}>
          {index > 0 && <br />}
          <span
            className="heading-line inline-block max-w-full"
            style={{ '--line-delay': `${index * 85}ms` } as CSSProperties}
          >
            {line}
          </span>
        </Fragment>
      ))}
    </h1>
  )
}
