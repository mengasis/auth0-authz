let dataStore = [
  { id: '1', title: 'Sample Data 1', content: 'This is sample content for the first item' },
  { id: '2', title: 'Sample Data 2', content: 'This is sample content for the second item' },
  { id: '3', title: 'Sample Data 3', content: 'This is sample content for the third item' }
];

export const getData = (req, res) => {
  try {
    res.json(dataStore);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve data' });
  }
};

export const getDataById = (req, res) => {
  try {
    const { id } = req.params;
    const item = dataStore.find(d => d.id === id);
    
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve item' });
  }
};

export const createData = (req, res) => {
  try {
    const { title, content } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }
    
    const newItem = {
      id: String(dataStore.length + 1),
      title,
      content
    };
    
    dataStore.push(newItem);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create item' });
  }
};

export const updateData = (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    
    const index = dataStore.findIndex(d => d.id === id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    dataStore[index] = {
      ...dataStore[index],
      ...(title && { title }),
      ...(content && { content })
    };
    
    res.json(dataStore[index]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update item' });
  }
};

export const deleteData = (req, res) => {
  try {
    const { id } = req.params;
    const index = dataStore.findIndex(d => d.id === id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    dataStore.splice(index, 1);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete item' });
  }
};
