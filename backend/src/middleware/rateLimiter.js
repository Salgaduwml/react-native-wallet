import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
  try {
    // In a real application, you might use user-specific identifiers like user id and ip address
    const { success } = await ratelimit.limit("my-rate-limit");
    if (!success) {
      return res.status(429).send("Too many requests - try again later");
    }
    next();
  } catch (error) {
    console.log("Rate limit exceeded", error);
    next(error);
  }
};

export default rateLimiter;
