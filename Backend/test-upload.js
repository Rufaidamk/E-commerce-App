import 'dotenv/config';
import { v2 as cloudinary } from 'cloudinary';

const timestamp = Math.floor(Date.now() / 1000);
const signature = cloudinary.utils.api_sign_request(
  { timestamp },
  process.env.CLOUDINARY_SECRET_KEY
);

const tinyPng =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

const form = new FormData();
form.append('file', tinyPng);
form.append('api_key', process.env.CLOUDINARY_API_KEY);
form.append('timestamp', String(timestamp));
form.append('signature', signature);

const res = await fetch(
  `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_NAME}/image/upload`,
  { method: 'POST', body: form }
);

console.log('STATUS:', res.status);
console.log('BODY:', await res.text());