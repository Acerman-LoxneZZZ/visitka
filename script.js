// Только мобильное меню. Палитра dark задаётся в HTML.
const nav = document.querySelector('.nav')
const navList = document.querySelector('.nav__list')
const menuButton = document.querySelector('.nav__hamburger')

const setMenuOpen = (open) => {
  navList.classList.toggle('display-nav-list', open)
  menuButton.setAttribute('aria-expanded', String(open))
  menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню')
  menuButton.firstElementChild.textContent = open ? 'Закрыть' : 'Меню'
}

nav.classList.add('nav--enhanced')
menuButton.hidden = false
menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true')
})

navList.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false)
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false)
    menuButton.focus()
  }
})

matchMedia('(min-width: 601px)').addEventListener('change', () => setMenuOpen(false))
