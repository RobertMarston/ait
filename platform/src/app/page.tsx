import { loadPack } from "@/lib/content/schema";
import { getSession } from "@/lib/auth";
import sampleJson from "@/content/sample-101.json";

// Placeholder page proving the content pipeline end to end: the sample pack is
// validated through loadPack() and its lessons/screens are listed. No styling
// effort — the design system arrives later.
export default async function Home() {
  const pack = loadPack(sampleJson);
  const session = await getSession();

  return (
    <main style={{ padding: "2rem", maxWidth: 720, margin: "0 auto", lineHeight: 1.5 }}>
      <h1>Scaffold</h1>
      <p>
        Signed in as <strong>{session?.user.name ?? "nobody"}</strong> (team{" "}
        {session?.user.teamId ?? "—"})
      </p>

      <h2>{pack.manifest.title}</h2>
      <p>{pack.manifest.description}</p>
      <p>
        Level {String(pack.manifest.level)} · {pack.manifest.xpTotal} XP total ·{" "}
        {pack.lessons.length} lesson(s)
      </p>

      {pack.lessons.map((lesson) => (
        <section key={lesson.id}>
          <h3>{lesson.title}</h3>
          <ol>
            {lesson.screens.map((screen) => (
              <li key={screen.id}>
                <code>{screen.kind}</code> — {screen.title} ({screen.xp} XP)
              </li>
            ))}
          </ol>
        </section>
      ))}

      <p style={{ marginTop: "2rem", color: "#888", fontSize: "0.85rem" }}>
        Content pipeline verified: sample-101.json validated through loadPack().
      </p>
    </main>
  );
}
