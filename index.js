//const fs = require('fs');
import*as fs from 'fs';

console.log('choo choo!');

const words = ['unicorn', 'cupcake', 'rainbow', 'kitten'];
const output = words.join9('\n');
fs.writeFile('words.txt', output, fileWritten);

function fileWritten() {
    console.log('file written!')
}