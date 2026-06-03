const axios = require("axios");

const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "Token Missing",
      });
    }

    const response = await axios.get(
      `${process.env.USER_SERVICE_URL}/api/users/profile`,
      {
        headers: {
          Authorization: token,
        },
      }
    );

    req.user = response.data;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
};

module.exports = auth;