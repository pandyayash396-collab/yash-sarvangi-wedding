(function () {
  var box = document.querySelector('.invitation')
  var doors = document.querySelector('.doors')
  var main = document.querySelector('main')
  var seal = document.querySelector('.seal')
  var root = document.documentElement
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  main.inert = true
  root.style.overflow = 'hidden'

  seal.addEventListener('click', function () {
    if (box.dataset.phase !== 'closed') return
    box.dataset.phase = 'opening'
    main.inert = false
    root.style.overflow = ''
    window.scrollTo(0, 0)
    main.focus({ preventScroll: true })
    setTimeout(function () {
      box.dataset.phase = 'open'
      doors.remove()
    }, calm ? 500 : 2600)

    if (calm || !window.IntersectionObserver) return
    main.dataset.motion = 'on'
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return
        e.target.setAttribute('data-in', '')
        seen.unobserve(e.target)
      })
    }, { threshold: 0.15 })
    main.querySelectorAll('[data-reveal]').forEach(function (el) { seen.observe(el) })
  })
})()

// Background music: needs music.mp3 next to index.html
;(function () {
  var seal = document.querySelector('.seal')
  var song = new Audio('music.mp3')
  song.loop = true
  song.volume = 0.5
  var btn = document.createElement('button')
  btn.type = 'button'
  btn.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:100;padding:10px 16px;border:1px solid #b08a47;border-radius:99px;background:#fcf8ee;color:#96291f;font:inherit;cursor:pointer'
  function label() { btn.textContent = song.paused ? '♪ Play music' : '♪ Pause music' }
  song.onplay = song.onpause = label
  btn.onclick = function () { song.paused ? song.play() : song.pause() }
  seal.addEventListener('click', function () {
    label()
    document.body.appendChild(btn)
    song.play().catch(label)
  }, { once: true })
})()
