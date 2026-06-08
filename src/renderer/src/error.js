const params = new URLSearchParams(window.location.search)
const message = params.get('message')
const messageElement = document.querySelector('#error-message')
const retryButton = document.querySelector('#retry-button')

if (message && messageElement) {
  messageElement.textContent = message
}

retryButton?.addEventListener('click', () => {
  window.pomodoroDrak?.retry()
})
