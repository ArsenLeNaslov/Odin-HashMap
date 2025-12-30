import HashMap from "./HashMap";
import HashSet from "./HashSet";

describe("HashMap", () => {
  test("sets and gets values", () => {
    const map = HashMap();
    map.set("name", "Andrea");
    expect(map.get("name")).toBe("Andrea");
    expect(map.get("missing")).toBeNull();
  });

  test("detects existing keys", () => {
    const map = HashMap();
    map.set("a", 1);
    expect(map.has("a")).toBe(true);
    expect(map.has("b")).toBe(false);
  });

  test("handles collisions", () => {
    const map = HashMap();

    // Force collisions by overriding hash() to always return 0
    map.hash = () => 0;

    map.set("a", 1);
    map.set("b", 2);
    map.set("c", 3);

    expect(map.get("a")).toBe(1);
    expect(map.get("b")).toBe(2);
    expect(map.get("c")).toBe(3);
  });

  test("removes keys", () => {
    const map = HashMap();
    map.set("x", 10);
    expect(map.remove("x")).toBe(true);
    expect(map.remove("x")).toBe(false);
    expect(map.get("x")).toBeNull();
  });

  test("resizes when load factor exceeded", () => {
    const map = HashMap();

    for (let i = 0; i < 50; i++) {
      map.set(`key-${i}`, i);
    }

    expect(map.length()).toBe(50);
    expect(map.get("key-25")).toBe(25);
  });

  test("keys, values, entries return correct arrays", () => {
    const map = HashMap();
    map.set("a", 1);
    map.set("b", 2);

    expect(map.keys().sort()).toEqual(["a", "b"]);
    expect(map.values().sort()).toEqual([1, 2]);
    expect(map.entries().sort()).toEqual([
      ["a", 1],
      ["b", 2],
    ]);
  });
});

describe("HashSet", () => {
  test("adds and checks values", () => {
    const set = HashSet();
    set.add("Andrea");
    expect(set.has("Andrea")).toBe(true);
    expect(set.has("Missing")).toBe(false);
  });

  test("removes values", () => {
    const set = HashSet();
    set.add("x");
    expect(set.remove("x")).toBe(true);
    expect(set.remove("x")).toBe(false);
    expect(set.has("x")).toBe(false);
  });

  test("handles duplicates gracefully", () => {
    const set = HashSet();
    set.add("a");
    set.add("a");
    set.add("a");
    expect(set.size()).toBe(1);
  });

  test("resizes internally via HashMap", () => {
    const set = HashSet();
    for (let i = 0; i < 50; i++) {
      set.add(`v-${i}`);
    }
    expect(set.size()).toBe(50);
    expect(set.has("v-25")).toBe(true);
  });

  test("returns all values", () => {
    const set = HashSet();
    set.add("a");
    set.add("b");
    expect(set.values().sort()).toEqual(["a", "b"]);
  });
});
