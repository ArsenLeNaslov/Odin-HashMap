import HashMap from "./HashMap";

function HashSet() {
  const map = HashMap();
  const PRESENT = true;

  function add(value) {
    map.set(value, PRESENT);
  }

  function has(value) {
    return map.has(value);
  }

  function remove(value) {
    return map.remove(value);
  }

  function size() {
    return map.length();
  }

  function clear() {
    map.clear();
  }

  function values() {
    return map.keys();
  }

  return {
    add,
    has,
    remove,
    size,
    clear,
    values,
  };
}

export default HashSet;
