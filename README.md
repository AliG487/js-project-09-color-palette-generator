# Color Palette Generator

![Status](https://img.shields.io/badge/status-completed-brightgreen)
![Level](https://img.shields.io/badge/level-intermediate-orange)

## 📋 Description

A sleek, browser-based tool that generates beautiful 5-color palettes instantly. Users can lock their favorite colors to preserve them while regenerating the rest, copy HEX codes to their clipboard with one click, and trigger new palettes via button or keyboard shortcut. Built with pure Vanilla JavaScript and a modern glassmorphism UI.

**Live Demo:** [View Live](https://alig487.github.io/js-project-09-color-palette-generator/)

## ✨ Features

- ✅ Instant random HEX color palette generation (5 colors)
- ✅ Lock/unlock individual colors to preserve them on regeneration
- ✅ One-click copy HEX code to clipboard with visual feedback
- ✅ Spacebar keyboard shortcut to generate new palettes
- ✅ Toast notification confirming the copied color code
- ✅ Fully responsive layout across desktop, tablet, and mobile

## 🎯 Technologies Used

- **HTML5** - Semantic page structure and layout
- **CSS3** - Glassmorphism UI, CSS Grid, Flexbox, and responsive design
- **Vanilla JavaScript** - DOM manipulation, Clipboard API, and palette logic
- **Font Awesome 6** - Icons for copy, lock, and generate buttons

## 📸 Screenshots

![Screenshot 1](screenshots/screenshot-1.png)
![Screenshot 2](screenshots/screenshot-2.png)
![Screenshot 3](screenshots/screenshot-3.png)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/AliG487/js-project-09-color-palette-generator.git

# Navigate to project folder
cd js-project-09-color-palette-generator

# Open in browser
# Method 1: Direct open
open index.html

# Method 2: Using Python server
python -m http.server 8000
# Visit http://localhost:8000

# Method 3: VS Code Live Server
# Right-click index.html → Open with Live Server
```

## 📖 How to Use

1. Open the app — a palette of 5 random colors is generated automatically
2. Click **Generate New Palette** (or press `Space`) to get a new set of colors
3. Click **Lock** on any color card to preserve that color during regeneration
4. Click **Copy** on any color card to copy its HEX code to your clipboard
5. A toast notification will confirm the copied color code

## 🎓 Key Concepts Learned

- **Random Number Generation** - Using `Math.random()` and `toString(16)` to build valid HEX color strings
- **Clipboard API** - Writing text to the clipboard asynchronously with `navigator.clipboard.writeText()`
- **Array Mapping with State** - Preserving locked colors by mapping over a state array and conditionally regenerating values
- **Dynamic DOM Rendering** - Clearing and rebuilding the palette UI from a JavaScript array on every state change
- **Keyboard Events** - Listening to `keydown` events to trigger app actions via the Spacebar key

## 🔄 Challenges Faced

### Challenge 1: Generating a valid random HEX color

Building a properly formatted HEX color string from scratch required generating 6 random hexadecimal digits and concatenating them.

```javascript
function generateColor() {
  let color = "#"
  for (let i = 0; i < 6; i++) {
    color += Math.floor(Math.random() * 16).toString(16)
  }
  return color
}
```

### Challenge 2: Initializing the palette array on first load

The palette array needed to be populated with color objects (each holding a `color` value and a `locked` flag) only on the very first generation, using a `while` loop to fill it to the target count.

```javascript
while (palette.length < TOTAL_COLORS) {
  palette.push({ color: generateColor(), locked: false })
}
```

### Challenge 3: Respecting locked colors during regeneration

On subsequent generations, the palette had to update only the unlocked colors while leaving locked ones untouched. This was solved by mapping over the existing array and conditionally regenerating each item.

```javascript
if (palette.length > 0) {
  palette = palette.map((item) => ({
    ...item,
    color: item.locked ? item.color : generateColor(),
  }))
}
```

The lock toggle itself updates the state and re-renders the palette:

```javascript
lockBtn.addEventListener("click", () => {
  palette[index].locked = !palette[index].locked
  renderPalette()
})
```

### Challenge 4: Copying the HEX code to the clipboard

Using the modern asynchronous Clipboard API to write the color value directly to the user's clipboard.

```javascript
navigator.clipboard.writeText(item.color)
```

## 📚 Files Explained

- `index.html` - App shell: container, palette grid, generate button, and toast notification element
- `style.css` - Full styling including glassmorphism card design, CSS Grid layout, lock/copy button states, toast animations, and media queries for responsive behavior
- `script.js` - All application logic: color generation, palette state management, DOM rendering, clipboard API integration, toast notifications, and keyboard event handling

## ✅ Features Breakdown

| Feature                 | Implementation                                                                          |
| ----------------------- | --------------------------------------------------------------------------------------- |
| Random color generation | Loop builds a 6-digit HEX string using `Math.random()` + `toString(16)`                 |
| Lock color              | Boolean `locked` flag per palette item; toggled on click, respected during regeneration |
| Copy to clipboard       | `navigator.clipboard.writeText()` with temporary button state change                    |
| Spacebar shortcut       | `document.addEventListener("keydown")` checks `e.code === "Space"`                      |
| Toast notification      | CSS `opacity` + `transform` transition toggled by adding/removing `.show` class         |
| Responsive layout       | CSS Grid with `auto-fit` / `minmax` columns, adjusted via media queries                 |

## 🔮 Future Improvements

1. **Export Palette** - Allow users to download the current palette as CSS variables or a JSON file for direct use in projects
2. **Saved Favorites** - Let users save and revisit their favorite palettes across sessions using localStorage
3. **Adjustable Palette Size** - Add a slider or input to control the number of colors generated (from 3 up to 10)

## 🎯 Learning Outcomes

This project helped me understand:

- ✅ How to generate and format random HEX color values using JavaScript math and string methods
- ✅ How to manage a stateful array and use it as the single source of truth for rendering the UI
- ✅ How to use the modern Clipboard API to interact with the user's system clipboard
- ✅ How to implement keyboard event listeners to enhance UX with shortcuts
- ✅ How to build smooth toast notifications using CSS transitions and JavaScript class toggling
- ✅ How to create a fully responsive grid layout using CSS `auto-fit` and `minmax`

## 📝 License

MIT License - Feel free to use this project!

## 👨‍💻 Author

**Gohar Ali**

- GitHub: [@AliG487](https://github.com/AliG487)
- Email: engr.ali487@gmail.com

---

Made with ❤️ by Gohar Ali
