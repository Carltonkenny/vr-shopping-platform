export function ErrorMessage({ message }) {
  if (!message) return null

  return (
    <div className="bg-red-900/50 border border-red-500 rounded-lg p-4 text-red-300">
      {message}
    </div>
  )
}
