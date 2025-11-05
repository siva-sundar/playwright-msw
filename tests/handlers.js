const { http, HttpResponse } = require('msw');

// Mock data for sample items
const mockItems = {
    items: [
        { name: 'Item 1', description: 'First sample item' },
        { name: 'Item 2', description: 'Second sample item' },
        { name: 'Item 3', description: 'Third sample item' },
        { name: 'Item 4', description: 'Fourth sample item' }
    ]
};

// Define request handlers
const handlers = [
    http.get('/api/items', async () => {
        // Wait 3 seconds before returning the response
        await new Promise(resolve => setTimeout(resolve, 3000));
        return HttpResponse.json(mockItems);
    })
];

module.exports = { handlers, mockItems };

