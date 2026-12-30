import bcrypt from 'bcryptjs';

// 10 is the cost: higher means slower to compute and harder to guess.
const hash = await bcrypt.hash('mango123', 10);
console.log(hash);

// compare reads the salt stored inside the hash, then checks the password.
console.log(await bcrypt.compare('mango123', hash));
console.log(await bcrypt.compare('apple999', hash));
