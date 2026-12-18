const _ = require('lodash');

const n = Number(process.argv[2] || '1');
if (Number.isNaN(n)) {
  console.error('Please give a number');
  process.exit(1);
}
console.log(_.range(n));
