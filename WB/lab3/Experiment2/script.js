const header = document.getElementById('header')
const title = document.getElementById('title')
const excerpt = document.getElementById('excerpt')
const profile_img = document.getElementById('profile_img')
const nameEl = document.getElementById('name')
const date = document.getElementById('date')

const animated_bgs = document.querySelectorAll('.animated-bg')
const animated_bg_texts = document.querySelectorAll('.animated-bg-text')

setTimeout(getData, 2500)

function getData() {
  header.innerHTML = '<img src="header.jpg" alt="" />'
  title.innerHTML = 'Computer Science Student'
  excerpt.innerHTML = 'Hi, I’m Alex K., a graphic designer and coffee enthusiast..'
  profile_img.innerHTML = '<img src="author.jpg" alt="" />'
  nameEl.innerHTML = 'Alex'
  date.innerHTML = '17 September 1950'

  animated_bgs.forEach((bg) => bg.classList.remove('animated-bg'))
  animated_bg_texts.forEach((bg) => bg.classList.remove('animated-bg-text'))
}