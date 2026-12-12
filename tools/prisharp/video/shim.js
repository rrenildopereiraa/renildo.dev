// Screenshot only: read the tab named in ?tab= instead of the popup's own.
const query_ = new URLSearchParams(location.search);
const want = query_.get("tab");
if (want) {
  const query = chrome.tabs.query.bind(chrome.tabs);
  chrome.tabs.query = async (q) => {
    if (q.active && q.currentWindow) {
      const all = await query({});
      return all.filter((t) => t.url && t.url.includes(want)).slice(0, 1);
    }
    return query(q);
  };
}
// ?count=off: the recording copy already holds access to every site, so the
// switch for the count on the icon would start on. This makes it start off,
// as in a fresh install, until the switch asks for that access.
if (query_.get("count") === "off") {
  let asked = false;
  const contains = chrome.permissions.contains.bind(chrome.permissions);
  const request = chrome.permissions.request.bind(chrome.permissions);
  chrome.permissions.contains = async (p) => asked && contains(p);
  chrome.permissions.request = async (p) => {
    asked = true;
    return request(p);
  };
}
