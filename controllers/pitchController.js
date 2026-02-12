const geminiClient = require('../config/gemini');

exports.generatePitch = async (req, res) => {
  try {
    const { topic, level } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error('Missing GEMINI_API_KEY in environment variables');
      return res.status(500).json({ message: 'Server configuration error' });
    }

    const response = await geminiClient.post('/v1beta/models/gemini-2.5-flash-lite:generateContent', {
      contents: [
        {
          parts: [
            {
              text: `Create a 2-minute elevator pitch about \"${topic}\" for a \"${level}\" audience.`
            }
          ]
        }
      ]
    },
    {
      params: {
        key: apiKey  
      }
    }
  );

    const pitch = response.data.candidates[0].content.parts[0].text;
    console.log(pitch)
    return res.status(200).json({ pitch });

  } catch (error) {
    if (error.response) {
      console.error('Gemini API Error:', error.response.status, error.response.data);
    } else {
      console.error('Request Error:', error.message);
    }
    return res.status(500).json({ message: 'Error generating pitch!' });
  }
};