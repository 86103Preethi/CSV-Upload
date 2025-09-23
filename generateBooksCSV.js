import { faker } from '@faker-js/faker';
import fs from 'fs';

const numberOfBooks = 10000; // number of rows
const filePath = './books.csv';

// CSV header
let csvContent = 'Title,Author,Genre,PublishedYear,ISBN\n';

for (let i = 0; i < numberOfBooks; i++) {
  const title = faker.word.words(3);          // book title
  const author = faker.person.fullName();     // author name
  const genre = faker.music.genre();          // genre
  const year = faker.date.past({ years: 50 }).getFullYear(); // published year
  const isbn = faker.string.numeric(13);      // ISBN

  csvContent += `${title},${author},${genre},${year},${isbn}\n`;
}

// Write CSV file
fs.writeFileSync(filePath, csvContent);

console.log(`Generated ${numberOfBooks} books in ${filePath}`);
