// Draws one card. Any page can use this along with tags.js and card.css.
//
//   const el = makeCard(card);   // a <button>; add your own click handler
//
// Hold Ctrl while pointing at a card (or while it has focus) to see its details.

const isActive = card => card.status !== "idea" && card.status !== "shelved";

// A card's stances in axis order, so strips always read the same way.
const stancesOf = card =>
  Object.keys(TAGS.stances).filter(s => (card.stances || []).includes(s));

function make(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

// The details for a card, as [label, text] pairs. Shared by the Ctrl view and the pop-up.
function cardDetails(card) {
  const list = v => v === undefined ? "not tagged yet" : v.length ? v.join(", ") : "none";
  const rows = [
    ["Stances", list(card.stances)],
    ["Does", list(card.does)],
    ["Family", list(card.families)],
    ["Situations", list(card.situations)],
    ["Reaction", card.reaction || "not tagged yet"],
  ];
  if (card.reaction && card.reaction !== "no") rows.push(["Moments", list(card.moments)]);
  const motion = [card.grip && card.grip + " grip", card.part, card.height, card.side].filter(Boolean);
  if (motion.length) rows.push(["Motion", motion.join(", ")]);
  rows.push(
    ["Source", (card.source || "not tagged yet") + (card.weapon ? " (" + card.weapon + ")" : "")],
    ["Rarity", card.rarity || "not tagged yet"],
    ["Status", card.status || "not set"],
  );
  if (card.drawn === false) rows.push(["Drawn", "not in normal draws"]);
  return rows;
}

function detailList(card) {
  const dl = make("dl", "card-details");
  for (const [label, text] of cardDetails(card)) {
    dl.append(make("dt", "", label), make("dd", "", text));
  }
  return dl;
}

function stanceStrip(card) {
  const strip = make("span", "card-strip");
  const stances = stancesOf(card);
  for (const s of stances) {
    const part = make("span", "", s);
    part.style.background = TAGS.stances[s].color;
    part.style.color = TAGS.stances[s].ink;
    strip.append(part);
  }
  if (!stances.length) {
    const why = card.reaction && card.reaction !== "no" ? "reaction"
      : card.stances ? "no stance" : "not tagged";
    strip.append(make("span", "", why));
  }
  return strip;
}

function makeCard(card) {
  const el = make("button", "card");
  el.type = "button";
  el.dataset.id = card.id;
  el.dataset.rarity = card.rarity || "common";
  if (!isActive(card)) el.classList.add("card-inactive");

  const front = make("span", "card-front");
  front.append(make("span", "card-name", card.name), make("span", "card-text", card.text || ""));
  if (card.status !== "draft") front.append(make("span", "card-status", card.status || "no status"));
  const tags = [...(card.does || []), ...(card.situations || [])];
  front.append(make("span", "card-tags", tags.join(" · ")));

  // Spans rather than a <dl>, because a button can only hold inline content.
  const back = make("span", "card-back");
  back.setAttribute("aria-hidden", "true");
  back.append(make("span", "card-back-name", card.name));
  if (card.catch) back.append(make("span", "card-catch", card.catch));
  for (const [label, text] of cardDetails(card)) {
    if (label === "Stances") continue; // already on the strip
    const row = make("span", "card-row");
    row.append(make("b", "", label), " " + text);
    back.append(row);
  }

  el.append(front, back, stanceStrip(card));
  if (card.rarity === "legendary") {
    el.append(make("span", "card-sheen"));
    el.addEventListener("pointermove", e => {
      const box = el.getBoundingClientRect();
      el.style.setProperty("--sheen", ((e.clientX - box.left) / box.width * 100) + "%");
    });
  }
  return el;
}

{
  const setCtrl = on => document.documentElement.classList.toggle("ctrl-held", on);
  addEventListener("keydown", e => { if (e.key === "Control") setCtrl(true); });
  addEventListener("keyup", e => { if (e.key === "Control") setCtrl(false); });
  addEventListener("blur", () => setCtrl(false)); // Ctrl let go in another window
}
