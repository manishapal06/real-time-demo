// app.js
// Demo: Simple Real-Time Notification System with Node's EventEmitter

const { EventEmitter } = require('events');

class NotificationSystem extends EventEmitter {
  // convenience helpers (not required, just nicer API)
  login(user) {
    this.emit('userLoggedIn', user);
  }

  receiveMessage(message) {
    this.emit('messageReceived', message);
  }

  // simulate an async data sync operation
  syncData(user) {
    // announce sync start immediately
    this.emit('dataSyncStart', { user });

    // simulate async work (e.g., DB sync, network call)
    setTimeout(() => {
      this.emit('dataSynced', {
        user,
        completedAt: new Date().toISOString(),
        durationMs: 1200 // pretend it took ~1200ms
      });
    }, 1200);
  }
}

const system = new NotificationSystem();

/* ===== Register listeners ===== */

/* userLoggedIn listeners */
system.on('userLoggedIn', (user) => {
  console.log(`> User ${user.name} logged in`);
});

system.on('userLoggedIn', (user) => {
  console.log(`> Notification sent to ${user.name}`);
});

// Another listener that starts a background sync when the user logs in
system.on('userLoggedIn', (user) => {
  // start a background async sync for the user
  system.syncData(user.name);
});

/* messageReceived listeners */
system.on('messageReceived', (msg) => {
  console.log(`> Message received from ${msg.from} to ${msg.to}: "${msg.text}"`);
});

system.on('messageReceived', (msg) => {
  console.log(`> Push notification to ${msg.to}: New message from ${msg.from}`);
});

/* dataSyncStart listener */
system.on('dataSyncStart', ({ user }) => {
  console.log(`> Syncing user data for ${user}...`);
});

/* dataSynced listeners (multiple listeners for same event) */
system.on('dataSynced', (info) => {
  console.log(`> Data sync complete for ${info.user} (completed at ${info.completedAt})`);
});

system.on('dataSynced', (info) => {
  console.log(`> Logged data sync for ${info.user} (took ~${info.durationMs}ms)`);
});

/* ===== Simulate a sequence of async operations ===== */

const demoUser = { name: 'John' };

// simulate user login after 500ms
setTimeout(() => {
  system.login(demoUser);
}, 500);

// simulate incoming messages at different times
setTimeout(() => {
  system.receiveMessage({ from: 'Alice', to: 'John', text: 'Hey John — are you free for a call?' });
}, 1200);

setTimeout(() => {
  system.receiveMessage({ from: 'Bob', to: 'John', text: 'Reminder: stand-up at 10am' });
}, 2100);

// manual trigger of a data sync (demonstrates emit from anywhere)
setTimeout(() => {
  console.log('> Manual data sync triggered (outside of login).');
  system.syncData(demoUser.name);
}, 3400);

// show listener counts (info)
setTimeout(() => {
  console.log(`\n[Info] Listener counts: userLoggedIn=${system.listenerCount('userLoggedIn')}, messageReceived=${system.listenerCount('messageReceived')}, dataSynced=${system.listenerCount('dataSynced')}`);
}, 4200);

// exit demo after a short while
setTimeout(() => {
  console.log('\n[Info] Demo finished. Exiting.');
  process.exit(0);
}, 6000);
