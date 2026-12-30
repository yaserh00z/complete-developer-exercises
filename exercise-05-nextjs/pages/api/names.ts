import type { NextApiRequest, NextApiResponse } from "next";

type NamesResponse = responseItemType[] | { error: string };

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse<NamesResponse>,
): Promise<void> {
  const url = "https://www.usemodernfullstack.dev/api/v1/users";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      res.status(502).json({ error: "The names service is unavailable." });
      return;
    }

    const data: unknown = await response.json();

    if (!Array.isArray(data)) {
      res.status(502).json({ error: "The names service returned invalid data." });
      return;
    }

    const names = data.map((item) => {
      const user = item as Partial<responseItemType>;
      return {
        id: String(user.id ?? ""),
        name: String(user.name ?? ""),
      };
    });

    res.status(200).json(names);
  } catch {
    res.status(502).json({ error: "The names service is unavailable." });
  }
}
