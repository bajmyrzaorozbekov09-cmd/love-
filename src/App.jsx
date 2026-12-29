// Вся анимация лежит в public/love.html, слова меняются там же
function App() {
  return (
    <iframe
      src={`/love.html${window.location.search}`}
      title="Для тебя"
      allow="autoplay"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0 }}
    />
  )
}

export default App