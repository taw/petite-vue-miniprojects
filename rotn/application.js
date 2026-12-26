function Rotation(props) {
  return {
    ...props,
    get rotated() {
      return this.rotate_string(this.text, props.i)
    },
    $template: '#rotation-template'
  }
}

function App(props) {
  let text = "Hello, world!"

  let rotate_char = (c, n) => {
    let i = c.charCodeAt(0)
    if (i >= 97 && i <= 122) {
      return String.fromCharCode(((i - 97 + n) % 26) + 97)
    } else if (i >= 65 && i <= 90) {
      return String.fromCharCode(((i - 65 + n) % 26) + 65)
    } else {
      return c
    }
  }

  let rotate_string = (text, n) => text.replace(/[a-z]/gi, (c) => rotate_char(c, n))

  return {
    ...props,
    text,
    rotate_string,
    upload(event) {
      let file = event.target.files[0]
      if(!file) return;
      let reader = new FileReader()
      reader.onload = (ev) => {
        this.text = ev.target.result
      }
      reader.readAsText(file)
    },
    $template: '#app-template'
  }
}

PetiteVue.createApp({App}).mount('#app')
