const form = document.querySelector('#request-form')
const draft = document.querySelector('#draft')
const message = document.querySelector('#message')
const status = document.querySelector('#copy-status')
const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  dateStyle: 'long',
  timeZone: 'Asia/Yekaterinburg',
})
const currentDate = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'Asia/Yekaterinburg',
})

form.elements.day.min = currentDate.format(new Date())
form.hidden = false

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const values = new FormData(form)
  const day = dateFormat.format(new Date(values.get('day') + 'T12:00:00+05:00'))
  const time = values.get('time')
  const place = values.get('place').trim()
  const preferences = [day, time, place].filter(Boolean).join(', ')
  message.value = `Здравствуйте! Хочу записаться на экспресс-фотосессию. Мне удобно: ${preferences}. Подскажите, пожалуйста, какие варианты есть?`
  status.textContent = ''
  draft.hidden = false
  message.focus()
})

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value)
    status.textContent = 'Сообщение скопировано. Отправьте его нам во ВКонтакте.'
  } catch {
    message.focus()
    message.select()
    status.textContent = 'Скопируйте выделенное сообщение и отправьте его нам во ВКонтакте.'
  }
})
