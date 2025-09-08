const express = require('express');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/build')));

app.get('/api/templates', async (req, res) => {
  try {
    const templatePath = path.join(__dirname, '../templates');
    
    if (!fs.existsSync(templatePath)) {
      return res.status(500).json({ error: 'Templates directory not found' });
    }

    const files = await fs.readdir(templatePath);
    const templates = files
      .filter(file => file.endsWith('.md'))
      .map(file => ({
        name: file,
        path: path.join(templatePath, file)
      }));

    res.json(templates);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read templates directory' });
  }
});

app.get('/api/template-content', async (req, res) => {
  try {
    const { templatePath } = req.query;
    
    if (!templatePath || !fs.existsSync(templatePath)) {
      return res.status(400).json({ error: 'Template file does not exist' });
    }

    const content = await fs.readFile(templatePath, 'utf8');
    res.json({ content });
  } catch (error) {
    res.status(500).json({ error: 'Failed to read template file' });
  }
});

app.post('/api/create-note', async (req, res) => {
  try {
    const { templateContent, noteName, variables = {} } = req.body;
    
    if (!noteName || !templateContent) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const notesPath = path.join(__dirname, '../notes');
    await fs.ensureDir(notesPath);
    
    const savePath = path.join(notesPath, `${noteName}.md`);

    let processedContent = templateContent;
    
    Object.entries(variables).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      processedContent = processedContent.replace(regex, value);
    });

    const currentDate = new Date().toISOString().split('T')[0];
    const currentTime = new Date().toLocaleTimeString();
    processedContent = processedContent.replace(/{{date}}/g, currentDate);
    processedContent = processedContent.replace(/{{time}}/g, currentTime);
    processedContent = processedContent.replace(/{{title}}/g, noteName);

    await fs.writeFile(savePath, processedContent);
    
    res.json({ 
      success: true, 
      message: 'Note created successfully',
      path: savePath 
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create note' });
  }
});

app.get('/api/directories', async (req, res) => {
  try {
    const { basePath } = req.query;
    
    if (!basePath || !fs.existsSync(basePath)) {
      return res.status(400).json({ error: 'Base path does not exist' });
    }

    const items = await fs.readdir(basePath);
    const directories = [];
    
    for (const item of items) {
      const itemPath = path.join(basePath, item);
      const stat = await fs.stat(itemPath);
      
      if (stat.isDirectory()) {
        directories.push({
          name: item,
          path: itemPath
        });
      }
    }
    
    res.json(directories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read directories' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});