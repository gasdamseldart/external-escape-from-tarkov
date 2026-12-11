// external-escape-from-tarkov — state dump (xrsc-aafe10)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[xrsc-aafe10]", list.join(", ")));
// 3g27-36b6
