const axios = require("axios");

const executeCode = async ({
  source_code,
  language_id,
  stdin,
}) => {
  try {
    const response = await axios.post(
      "https://ce.judge0.com/submissions?base64_encoded=false&wait=true",
      {
        source_code,
        language_id,
        stdin,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;

  } catch (error) {

    console.log(
      "Judge0 Error:",
      error.response?.data || error.message
    );

    throw new Error("Code execution failed");
  }
};

module.exports = {
  executeCode,
};