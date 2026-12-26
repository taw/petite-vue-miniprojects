function App(props) {
  return {
    ...props,
    target: "world",
    $template: '#app-template'
  }
}

PetiteVue.createApp({App}).mount('#app')
