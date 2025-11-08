const { parentPort } = require('worker_threads');

parentPort.on('message', (msg) => {
    if (msg === 'startBlocking') {
        let count = 0;
        for (let i = 0; i < 20_000_000_000; i++) {
            count += i;
        }
        parentPort.postMessage(count);
    }
});