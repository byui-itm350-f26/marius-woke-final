const { createApp } = require('./app');
const port = process.env.PORT || 3000;
const { createStore } = require('./notices');
const store = createStore();
[['General', 'Welcome to the Campus Notice Board', 'Post announcements, events and reminders for students and staff.'],
 ['Events', 'Study night at the library', 'Bring your notes and questions. All majors welcome.'],
 ['Safety', 'Watch for phishing emails', 'Do not click unexpected links asking for your password. Report them to IT.']
].forEach(([category, title, body]) => store.add({ category, title, body }));
createApp(store).listen(port, () => console.log(`Listening on ${port}`));
