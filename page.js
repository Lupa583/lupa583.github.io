// Loops play only while they're on screen, and not at all for people who ask for less motion.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const loops = document.querySelectorAll('.loop')
if (still) loops.forEach(v => { v.src = v.dataset.src; v.controls = true; v.preload = 'none' })
else {
  const seen = new IntersectionObserver(all => all.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}) } else v.pause()
  }), { threshold: .2 })
  loops.forEach(v => seen.observe(v))
}
document.querySelectorAll('video').forEach(v => v.addEventListener('contextmenu', e => e.preventDefault()))

const film = document.getElementById('film')
document.getElementById('watch').addEventListener('click', () => film.play().catch(() => {}))

const said = [
  ['0:05', 'build walls 30 by 22 metres, 7 metres tall, 1 metre thick'], ['0:08', 'put battlements on the walls'], ['0:11', 'add 4 round towers on the corners'],
  ['0:14', 'put battlements on the towers'], ['0:19', 'put cone roofs on the towers'], ['0:21', 'put a flag on the tower'], ['0:24', 'make the walls stone'],
  ['0:31', 'make hills 130 metres wide'], ['0:34', 'make a river'], ['0:39', 'plant 200 trees on the hills'], ['0:43', 'let it snow']]
const list = document.getElementById('list'), now = document.getElementById('now'), next = document.getElementById('next')
const name = i => `media/step-${String(i + 1).padStart(2, '0')}.jpg`
let latest = 0
async function show(i) {
  latest = i
  list.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', k === i))
  next.className = ''
  next.src = name(i)
  await next.decode().catch(() => {})
  if (latest !== i) return
  next.className = 'on'
  setTimeout(() => { if (latest === i) { now.src = name(i); now.alt = `The room after “${said[i][1]}”` } }, 360)
}
said.forEach(([time, words], i) => {
  const li = document.createElement('li'), b = document.createElement('button')
  b.innerHTML = `<time>${time}</time><span>${words}</span>`
  b.setAttribute('aria-pressed', i === 0)
  b.onclick = () => show(i)
  li.append(b); list.append(li)
})
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { said.forEach((_, i) => { new Image().src = name(i) }); o.disconnect() } }, { rootMargin: '600px' }).observe(list)
