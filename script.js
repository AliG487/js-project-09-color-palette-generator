let paletteContainer = document.getElementById("palette")
let btnGen = document.getElementById("generateBtn")
const toast = document.getElementById("toast")

//palette array
let palette = []

//total number of colors in the palette
const TOTAL_COLORS = 5

//Geanerate a rabdom color
function generateColor() {
  let color = "#"
  for (let i = 0; i < 6; i++) {
    color += Math.floor(Math.random() * 16).toString(16)
  }
  return color
}

//Generating palette
function createPalette() {
  //when a user locks a color
  if (palette.length > 0) {
    palette = palette.map((item) => ({
      ...item,
      color: item.locked ? item.color : generateColor(),
    }))
  } else {
    while (palette.length < TOTAL_COLORS) {
      palette.push({ color: generateColor(), locked: false })
    }
  }
  // console.log(palette)
  renderPalette()
}
//rendering the color palette
function renderPalette() {
  //delete already rendered palette
  paletteContainer.innerHTML = ""

  //render a new color palette
  palette.forEach((item, index) => {
    const card = document.createElement("div")
    card.className = "color-card"

    card.innerHTML = `
            <div 
                class="color-preview" 
                style="background:${item.color}"
            ></div>

            <div class="color-info">
                <div class="hex-code">${item.color}</div>

                <div class="actions">
                    <button class="btn copy-btn">
                        <i class="fa-regular fa-copy"></i>
                        Copy
                    </button>

                    <button class="btn lock-btn ${item.locked ? "locked" : ""}">
                        <i class="fa-solid ${
                          item.locked ? "fa-lock" : "fa-lock-open"
                        }"></i>
                        ${item.locked ? "Locked" : "Lock"}
                    </button>
                </div>
            </div>
        `
    //selecting buttons
    const copyBtn = card.querySelector(".copy-btn")
    const lockBtn = card.querySelector(".lock-btn")

    //handling copy event when a user copies a color
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(item.color)

      copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied'
      //message on copy
      showToast(`✅ Copied ${item.color} to clipboard`)

      setTimeout(() => {
        copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy'
      }, 1200)
    })

    lockBtn.addEventListener("click", () => {
      palette[index].locked = !palette[index].locked
      renderPalette()
    })

    paletteContainer.appendChild(card)
  })
}

//showing the user a message when the user copies a color
function showToast(message) {
  toast.textContent = message
  toast.classList.add("show")

  clearTimeout(toast.timeout)

  toast.timeout = setTimeout(() => {
    toast.classList.remove("show")
  }, 2500)
}

btnGen.addEventListener("click", createPalette)

//generating palette with "Space" button on physical keyboard
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault()
    createPalette()
  }
})

//first render on page load
createPalette()
