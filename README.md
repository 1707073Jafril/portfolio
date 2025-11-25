# Portfolio Website - Md. Jafril Alam

A terminal-style portfolio website with a Linux bash CLI aesthetic, featuring an interactive command-line interface to explore professional experience, skills, projects, and achievements.

## Features

- 🖥️ **Linux Terminal Aesthetic** - Authentic bash terminal look and feel
- ⌨️ **Interactive Commands** - Type commands to navigate through portfolio sections
- 🎨 **CLI Theme** - Classic green-on-black terminal color scheme
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⚡ **Command History** - Navigate through previous commands using arrow keys
- 🔍 **Tab Completion** - Auto-complete commands with Tab key
- ✨ **Smooth Animations** - Terminal-style typing effects and transitions

## Available Commands

Type these commands in the terminal to explore:

- `help` - Show all available commands
- `about` - Display professional summary and contact info
- `experience` - Show work experience
- `education` - Display education background
- `skills` - List technical skills
- `projects` - Show project portfolio
- `research` - Display research publications
- `achievements` - Show achievements and awards
- `contact` - Display contact information
- `all` - Show complete portfolio
- `clear` - Clear the terminal

## How to Use

1. Open `index.html` in your web browser
2. Type `help` to see available commands
3. Use arrow keys (↑/↓) to navigate command history
4. Press Tab for command auto-completion
5. Click anywhere in the terminal to refocus the input

## Technologies Used

- **HTML5** - Structure and semantics
- **CSS3** - Styling with terminal theme and animations
- **JavaScript** - Interactive command processing
- **Fira Code Font** - Monospace font for authentic terminal look

## File Structure

```
portfolio/
├── index.html      # Main HTML structure
├── style.css       # CLI-themed styling
├── script.js       # Interactive terminal functionality
└── README.md       # Documentation
```

## Customization

### Changing Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --bg-primary: #0c0c0c;        /* Background color */
    --text-primary: #00ff00;       /* Primary text (green) */
    --text-white: #e0e0e0;         /* Secondary text */
    --link: #5fd7ff;               /* Link color */
}
```

### Adding New Commands

Add new commands in `script.js`:

```javascript
const commands = {
    yourcommand: () => {
        return `<h2>Your Title</h2><p>Your content here</p>`;
    }
};
```

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## Local Development

Simply open `index.html` in your browser. No build process or server required!

For a local server (optional):

```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server
```

Then visit `http://localhost:8000`

## Contact

**Md. Jafril Alam**
- Email: jafrilalamshihab.kuetcse@gmail.com
- LinkedIn: [linkedin.com/in/jafrilalam](https://www.linkedin.com/in/jafrilalam/)
- GitHub: [github.com/1707073Jafril](https://github.com/1707073Jafril)

---

*Built with ❤️ using vanilla HTML, CSS, and JavaScript*
