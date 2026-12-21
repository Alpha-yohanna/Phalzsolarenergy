const reviewed = (date) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function FaqList({ items }) {
  return (
    <div className="faq-list">
      {items.map(({ topic, question, answer, verified }) => (
        <details key={question}>
          <summary><span><small>{topic}</small>{question}</span></summary>
          <p>{answer}</p>
          <p className="faq-date">Last verified: {reviewed(verified)}</p>
        </details>
      ))}
    </div>
  )
}
