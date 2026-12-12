import { useEffect, useState } from "react";

interface Link { id: string; title: string; url: string; }

export default function Home() {
  const [links, setLinks] = useState<Link[]>([]);
  const [name, setName] = useState("Your Name");
  const [bio, setBio] = useState("Your bio here");

  useEffect(() => {
    fetch("/api/links").then(r => r.json()).then(setLinks).catch(() => {});
  }, []);

  return (
    <div className="container">
      <div className="avatar" />
      <h1 className="name">{name}</h1>
      <p className="bio">{bio}</p>
      {links.map(l => (
        <a key={l.id} className="link" href={l.url} target="_blank" rel="noopener noreferrer">{l.title}</a>
      ))}
    </div>
  );
}