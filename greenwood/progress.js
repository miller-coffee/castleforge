const key = "castleforge.greenwood.layout.v1";
const cookieName = "greenwood_layout_v1=";
const types = ["Wall", "Tower", "Gate", "Block", "Deck", "Fence"];

function valid(layout) {
  return Array.isArray(layout) && layout.length <= 150 && layout.every(
    p => p && types.includes(p.type) &&
      [p.x, p.z, p.r, p.y].every(Number.isInteger) &&
      Math.abs(p.x) <= 4 && Math.abs(p.z) <= 4 &&
      p.r >= 0 && p.r <= 3 && p.y >= 0 && p.y <= 9
  );
}

// Each grid coordinate, rotation and base height fits in one digit.
// A leading v distinguishes an intentionally empty meadow from a missing save.
export function pack(layout) {
  return "v" + layout.map(p =>
    [types.indexOf(p.type), p.x + 4, p.z + 4, p.r, p.y].join("")
  ).join("");
}

export function unpack(data){
  if(!/^v(?:[0-9]{5}){0,150}$/.test(data))return null
  const layout=[]
  for(let i=1;i<data.length;i+=5){
    const [type,x,z,r,y]=[...data.slice(i,i+5)].map(Number)
    layout.push({type:types[type],x:x-4,z:z-4,r,y})
  }
  return valid(layout)?layout:null
}

function cookie() {
  return document.cookie.split(/; */).find(s => s.startsWith(cookieName))
    ?.slice(cookieName.length);
}

export function loadProgress(fallback) {
  try {
    const layout = JSON.parse(localStorage.getItem(key));
    if (valid(layout)) return layout;
  } catch { /* Storage disabled or damaged. Try the independent backup. */ }
  try {
    const data = cookie();
    return unpack(data)??fallback
  } catch { /* Cookies may also be disabled. */ }
  return fallback;
}

export function saveProgress(layout) {
  let saved = false;
  try {
    localStorage.setItem(key, JSON.stringify(layout));
    saved = true;
  } catch { /* Try the cookie even if local storage is full. */ }
  try {
    const data = pack(layout);
    const path = new URL(".", location.href).pathname;
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = cookieName + data + "; Path=" + path +
      "; Max-Age=31536000; SameSite=Lax" + secure;
    if (cookie() === data) return true;
  } catch { /* Keep the primary save if cookies are blocked. */ }
  return saved;
}
