import type { NextApiRequest, NextApiResponse } from "next";

const links = [
  { id: "1", title: "GitHub", url: "https://github.com" },
  { id: "2", title: "Twitter", url: "https://twitter.com" },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") return res.status(200).json(links);
  if (req.method === "POST") {
    const { title, url } = req.body;
    const newLink = { id: String(Date.now()), title, url };
    links.push(newLink);
    return res.status(201).json(newLink);
  }
  if (req.method === "DELETE") {
    const idx = links.findIndex(l => l.id === req.query.id);
    if (idx >= 0) links.splice(idx, 1);
    return res.status(200).json({ ok: true });
  }
  res.status(405).end();
}