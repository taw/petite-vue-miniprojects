function Calculator(props) {
  return {
    ...props,
    memory: 0,
    display: "0",
    operator: null,
    waiting: false,
    digit(d) {
      if (this.waiting) {
        this.display = "0"
        this.waiting = false
      }
      if(d == "." && this.display.includes(".")) return;
      this.display += d;
      this.display = this.display.replace(/^0(?=\d)/, "");
    },
    op(o) {
      // Skip if no second number was typed yet, so "5 + x" just switches to x
      if (!this.waiting) this.calculate();
      this.memory = this.display
      this.operator = o
      this.display = "0"
    },
    calculate() {
      let a = parseFloat(this.memory)
      let b = parseFloat(this.display)
      if (this.operator == "+") {
        this.set_result(a + b)
      } else if (this.operator == "-") {
        this.set_result(a - b)
      } else if (this.operator == "x") {
        this.set_result(a * b)
      } else if (this.operator == "÷") {
        if (b == 0) {
          this.set_result(0)
        } else {
          this.set_result(a / b)
        }
      }
      // Do nothing if operator is null
    },
    set_result(result) {
      this.display = result
      this.memory = 0
      this.operator = null
      this.waiting = true
    },
    $template: '#calculator-template'
  }
}

function App(props) {
  return {
    ...props,
    $template: '#app-template'
  }
}

PetiteVue.createApp({App}).mount('#app')
