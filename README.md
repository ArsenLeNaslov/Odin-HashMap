# Odin-HashMap

A custom HashMap and HashSet built from scratch.  
The HashMap uses separate chaining for collision handling, a polynomial rolling hash function, and automatic resizing when the load factor exceeds 0.75. The HashSet is implemented on top of the HashMap, storing only unique values with constant‑time lookups. This project demonstrates low-level data structure design without relying on JavaScript’s built-in Map or Set.

Referencing Odin's Project [HashMap](https://www.theodinproject.com/lessons/javascript-hashmap)

## Features

### HashMap
- Custom polynomial rolling hash function
- Fixed-size bucket array with bounds checking
- Collision handling via separate chaining
- Full key-value API: set, get, has, remove
- Utility methods: length, clear, keys, values, entries
- Automatic resizing to maintain performance
- Fully tested with Jest (collisions, resizing, API behaviour)

### HashSet
- Built on top of the HashMap
- Stores unique values only
- Constant-time add/has/remove operations
- Automatically inherits HashMap resizing
- Minimal, clean API: add, has, remove, size, clear, values

