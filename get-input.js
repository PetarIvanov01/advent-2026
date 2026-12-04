export async function getInput(day, year = 2026) {
  if (!process.env.AOC_SESSION) throw new Error("Set AOC_SESSION in .env");

  const res = await fetch(`https://adventofcode.com/${year}/day/${day}/input`, {
    headers: {
      Cookie: `session=${process.env.AOC_SESSION}`,
    },
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  return (await res.text()).trimEnd();
}
