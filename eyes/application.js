function Eye(props) {
  function pupil({x, y, sz, mx, my}) {
    let max_eye_movement = 0.3 * sz
    let rx = x
    let ry = y
    let dx = mx - x
    let dy = my - y
    let dl = Math.sqrt(dx*dx + dy*dy)
    if (dl > max_eye_movement) {
      dx = max_eye_movement * dx/dl
      dy = max_eye_movement * dy/dl
    }
    rx += dx
    ry += dy
    return [rx, ry]
  }

  return {
    ...props,
    get rx() { return pupil(this)[0] },
    get ry() { return pupil(this)[1] },
    // this nonsense is needed due to svg namespacing
    $template: document.querySelector('#eye-template').innerHTML
  }
}

function App(props) {
  let wh = window.innerHeight
  let ww = window.innerWidth
  let eyes = []
  // just pick random values if mouse is outside the viewport when the page is opened
  let mx = Math.random() * ww
  let my = Math.random() * wh

  function random_color() {
    let h = Math.random() * 360
    let s = Math.round(50 + Math.random() * 50)
    let l = Math.round(30 + Math.random() * 40)
    return `hsl(${h}, ${s}%, ${l}%)`
  }

  function eye_distance(eye1, eye2) {
    let dx = eye1.x - eye2.x
    let dy = eye1.y - eye2.y
    return Math.sqrt((dx * dx) + (dy * dy))
  }

  function can_place_eye(new_eye) {
    return eyes.every(eye => eye_distance(eye, new_eye) >= eye.sz + new_eye.sz + 5)
  }

  for (let i = 1; i <= 100; i++) {
    let sz = 20 + Math.random() * 60
    let x = sz + Math.random() * (ww - 2 * sz)
    let y = sz + Math.random() * (wh - 2 * sz)
    let new_eye = {x,y , sz, color: random_color()}
    if (can_place_eye(new_eye)) {
      eyes.push(new_eye)
    }
  }

  return {
    ...props,
    eyes,
    mx,
    my,
    onmousemove(e) {
      // svg takes the entire viewport so we don't need coordinate transform here
      this.mx = e.clientX
      this.my = e.clientY
    },
    $template: '#app-template'
  }
}

PetiteVue.createApp({App}).mount('#app')
