// The public Branda configuration supplies the original cookie names and expiry.
// Dismissing the notice on a static site only needs the browser cookies.
const notice = document.querySelector(ub_cookie_notice.id)
const cookie = ub_cookie_notice.cookie
const closeCookie = cookie.name + '_close=hide'
const attributes = '; path=' + cookie.path + (cookie.secure === 'on' ? '; secure' : '')

document.querySelector(ub_cookie_notice.id + '-wrap').style.display = 'block'
notice.style.display = document.cookie.split('; ').includes(closeCookie) ? 'none' : 'block'
notice.querySelector('.ub-cn-set-cookie').addEventListener('click', (event) => {
  event.preventDefault()
  const expiry = new Date(Date.now() + 1000 * (Number(cookie.value) + Number(cookie.timezone)))
  document.cookie =
    cookie.name + '=' + expiry.getTime() / 1000 + '; expires=' + expiry.toUTCString() + attributes
  document.cookie = closeCookie + attributes
  notice.style.display = 'none'
})
