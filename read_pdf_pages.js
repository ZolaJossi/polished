import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse');

const pdfPath = 'C:/Users/hp/Documents/Overflow Websites/Hatfam/hatfam-branding/HATFAM_Business_Group_Brand_Assets/00_START_HERE/HATFAM_Group_Command_Manual.pdf';

const dataBuffer = fs.readFileSync(pdfPath);

pdfParse(dataBuffer).then(function(data) {
  console.log('Total pages:', data.numpages);
  console.log('=== FULL PDF TEXT ===');
  console.log(data.text);
}).catch(err => {
  console.error(err);
});
