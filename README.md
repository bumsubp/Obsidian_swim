# Obsidian Note Creator

A web application that allows you to create new Obsidian notes using templates located in specific paths and save them to your desired location.

## Features

- 📁 Browse and select from templates in any directory
- 🗂️ **NEW:** Built-in directory browser with GUI navigation
- 🎯 Variable substitution with custom placeholders
- 📝 Real-time template preview
- 💾 Save notes to any location in your Obsidian vault
- 🌐 Clean, responsive web interface
- ⚡ Live server with automatic template loading

## Built-in Variables

The app automatically replaces these variables in your templates:

- `{{date}}` - Current date (YYYY-MM-DD format)
- `{{time}}` - Current time
- `{{title}}` - Note name you enter

## Custom Variables

You can add custom variables to your templates using `{{variableName}}` syntax. The app will automatically detect them and provide input fields.

## Installation

1. Clone this repository:
```bash
git clone <repository-url>
cd obsidian-note-creator
```

2. Install dependencies:
```bash
npm run install-all
```

3. Start the application:
```bash
npm run dev
```

The app will be available at http://localhost:3000

## Usage

1. **Select Template Directory**: 
   - Enter the full path to your Obsidian templates directory, OR
   - Click the "Browse" button to use the built-in directory navigator
2. **Choose Template**: Click on any template to select it and preview its content
3. **Configure Note**: 
   - Enter a name for your new note
   - Specify the save location (type path or use "Browse" button)
   - Fill in any custom variables detected in the template
4. **Create Note**: Click "Create Note" to generate and save your new note

### Example Templates Included

The app comes with sample templates in the `examples/templates/` directory:
- **daily-note.md** - Daily planning and reflection template
- **meeting-notes.md** - Comprehensive meeting documentation
- **project-template.md** - Project planning and tracking
- **simple-note.md** - Basic note structure

## Example Template

```markdown
# {{title}}

Created: {{date}} at {{time}}
Author: {{author}}
Tags: {{tags}}

## Notes

Your content here...

## Next Steps

- [ ] Review and refine
- [ ] Add relevant links
```

## API Endpoints

- `GET /api/templates?templatePath=<path>` - Get list of templates
- `GET /api/template-content?templatePath=<path>` - Get template content
- `POST /api/create-note` - Create new note from template
- `GET /api/directories?basePath=<path>` - Get directory listing

## Project Structure

```
obsidian-note-creator/
├── server/           # Node.js/Express backend
│   └── index.js
├── client/           # React frontend
│   ├── src/
│   │   ├── App.js
│   │   └── App.css
│   └── public/
├── examples/         # Example templates
└── package.json
```

## License

MIT License