import { encryptData, decryptData } from "../utils/crypto.js";

// encrypt API
export const encrypt = async (req, res) => {
  try {
    const { data } = req.body;

    const encrypted = encryptData(data);

    res.json({
      encrypted
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// decrypt API
export const decrypt = async (req, res) => {
  try {
    const { encrypted } = req.body;

    const decrypted = decryptData(encrypted);

    res.json({
      decrypted
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};