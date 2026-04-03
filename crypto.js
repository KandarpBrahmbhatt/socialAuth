import CryptoJS from "crypto-js";

const SECRET_KEY = "mySecretKey123";

// encrypt
export const encryptData = (data) => {
  return CryptoJS.AES.encrypt(data, SECRET_KEY).toString();
};

// decrypt
export const decryptData = (encryptedData) => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};

// This file does:
// encrypt
// decrypt