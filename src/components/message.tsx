type MessageProps = {
  /** Which lifeline sends it: `a` is the left one, `b` the right. */
  from: 'a' | 'b'
  /** Name of the sender. */
  who: string
  label: string
}

/** One arrow of the sequence: a labelled line that runs from one lifeline to the other. */
export const Message = ({ from, who, label }: MessageProps) => (
  <p className="msg" data-from={from}>
    <span className="msg__text">
      <span className="msg__who">{who}</span>
      {label}
    </span>
    <span className="msg__line" aria-hidden="true" />
    <span className="msg__head" aria-hidden="true" />
    <span className="msg__dot" aria-hidden="true" />
  </p>
)
