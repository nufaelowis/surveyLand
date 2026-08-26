export default function CardText({ text }: { text?: string }) {
  return (
    <p className="text-(--color-text-secondary) text-center font-medium text-md">
      {text}
    </p>
  )
}
