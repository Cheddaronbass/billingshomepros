export function changes(before, next) {
  return [...new Set([...Object.keys(before), ...Object.keys(next)])].filter(url => {
    const old = before[url], current = next[url];
    return !old || !current || old.date !== current.date ||
      Boolean(old.hash && current.hash && old.hash !== current.hash);
  });
}
