import type { NextApiRequest, NextApiResponse } from "next";

type WeatherResponse = WeatherDetailType | { error: string };

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<WeatherResponse>,
): void {
  const { zipcode } = req.query;

  if (typeof zipcode !== "string") {
    res.status(400).json({ error: "A single zipcode is required." });
    return;
  }

  res.status(200).json({
    zipcode,
    weather: "sunny",
    temp: 35,
  });
}
