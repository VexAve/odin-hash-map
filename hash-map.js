import LinkedList from "./linked-lists.js";

class HashMap {
    #length = 0;
    #hashmap;
    #loadFactor;
    #capacity;

    constructor(loadFactor = 0.75, capacity = 16) {
        this.#loadFactor = loadFactor;
        this.#capacity = capacity;
        this.#hashmap = Array.from({ length: capacity }, () => new LinkedList());
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.#capacity;
        }

        return hashCode;
    }

    set(key, value) {
        const hashedKey = this.hash(key);
        const node = this.#hashmap[hashedKey].findNode(key);
        if (node === undefined) {
            this.#hashmap[hashedKey].prepend(key, value);
            this.#length++;
        } else {
            node.value = value;
        }

        if (this.#length > this.#loadFactor * this.#capacity) {
            const temp = this.entries();
            this.#capacity *= 2;
            this.clear();
            temp.forEach(entry => {
                this.set(entry[0], entry[1]);
            });
        }
    }

    get(key) {
        const hashedKey = this.hash(key);
        const node = this.#hashmap[hashedKey].findNode(key);
        if (node === undefined) {
            return null;
        } else {
            return node.value;
        }
    }

    has(key) {
        const hashedKey = this.hash(key);
        const node = this.#hashmap[hashedKey].findNode(key);
        return node !== undefined;
    }

    remove(key) {
        const hashedKey = this.hash(key);
        const index = this.#hashmap[hashedKey].findIndex(key);
        this.#hashmap[hashedKey].removeAt(index);
        return index !== -1;
    }

    length() {
        return this.#length;
    }

    clear() {
        this.#hashmap = Array.from({ length: this.#capacity }, () => new LinkedList());
    }

    keys() {
        const arr = [];
        this.#hashmap.forEach(list => {
            arr.push(...list.keys());
        });
        return arr;
    }

    values() {
        const arr = [];
        this.#hashmap.forEach(list => {
            arr.push(...list.values());
        });
        return arr;
    }

    entries() {
        const arr = [];
        this.#hashmap.forEach(list => {
            arr.push(...list.entries());
        });
        return arr;
    }

    testPrint() {
        this.#hashmap.forEach(list => {
            console.log(list.toString());
        });
    }
}

export default HashMap;