const { exec } = require('child_process');
const _ = require('lodash');

const userInput = process.argv[2] || '1';

// FLAW 1: command injection (user input goes straight into a shell command)
exec('ls ' + userInput, (err, out) => console.log(out));

// FLAW 2: eval on user input
eval('console.log(' + userInput + ')');

console.log(_.VERSION);
