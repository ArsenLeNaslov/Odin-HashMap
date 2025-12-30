function HashMap() {
  let capacity = 16;
  let loadFactor = 0.75;
  let size = 0;

  let buckets = new Array(capacity).fill(null).map(() => []);

  function checkIndex(index) {
    if (index < 0 || index >= buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }
  }

  function hash(key) {
    let hashCode = 0;
    const prime = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (hashCode * prime + key.charCodeAt(i)) % capacity;
    }

    return hashCode;
  }

  function set(key, value) {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      const entry = bucket[i];
      if (entry[0] === key) {
        entry[1] = value;
        return;
      }
    }

    bucket.push([key, value]);
    size++;

    if (size / capacity > loadFactor) {
      resize();
    }
  }

  function get(key) {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      const entry = bucket[i];
      if (entry[0] === key) {
        return entry[1];
      }
    }

    return null;
  }

  function has(key) {
    return get(key) !== null;
  }

  function remove(key) {
    const index = hash(key);
    checkIndex(index);

    const bucket = buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      const entry = bucket[i];
      if (entry[0] === key) {
        bucket.splice(i, 1);
        size--;
        return true;
      }
    }

    return false;
  }

  function length() {
    return size;
  }

  function clear() {
    buckets = new Array(capacity).fill(null).map(() => []);
    size = 0;
  }

  function keys() {
    const result = [];

    for (let i = 0; i < buckets.length; i++) {
      const bucket = buckets[i];

      for (let j = 0; j < bucket.length; j++) {
        const entry = bucket[j];
        result.push(entry[0]);
      }
    }

    return result;
  }

  function values() {
    const result = [];

    for (let i = 0; i < buckets.length; i++) {
      const bucket = buckets[i];

      for (let j = 0; j < bucket.length; j++) {
        const entry = bucket[j];
        result.push(entry[1]);
      }
    }

    return result;
  }

  function entries() {
    const result = [];

    for (let i = 0; i < buckets.length; i++) {
      const bucket = buckets[i];

      for (let j = 0; j < bucket.length; j++) {
        const entry = bucket[j];
        result.push([entry[0], entry[1]]);
      }
    }

    return result;
  }

  function resize() {
    const oldBuckets = buckets;
    capacity *= 2;
    buckets = new Array(capacity).fill(null).map(() => []);
    size = 0;

    for (let i = 0; i < oldBuckets.length; i++) {
      const bucket = oldBuckets[i];

      for (let j = 0; j < bucket.length; j++) {
        const entry = bucket[j];
        const key = entry[0];
        const value = entry[1];
        set(key, value);
      }
    }
  }

  return {
    hash,
    set,
    get,
    has,
    remove,
    length,
    clear,
    keys,
    values,
    entries,
  };
}

export default HashMap;
