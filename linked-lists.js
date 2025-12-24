class Node {
    constructor(key, value) {
        this.key = key
        this.value = value;
        this.nextNode = null;
    }
}

class LinkedList {
    #head = null;
    #tail = null;
    #size = 0;

    prepend(key, value) {
        const newNode = new Node(key, value);
        this.#size++;
        if (this.#head === null) {
            this.#head = newNode;
            this.#tail = newNode;
        } else {
            newNode.nextNode = this.#head;
            this.#head = newNode;
        }
    }

    at(index) {
        let currentNode = this.#head, currentIndex = 0;
        while (currentNode !== null) {
            if (currentIndex === index) {
                return currentNode;
            }
            currentNode = currentNode.nextNode;
            currentIndex++;
        }
    }

    findIndex(key) {
        let currentNode = this.#head, currentIndex = 0;
        while (currentNode !== null) {
            if (currentNode.key === key) {
                return currentIndex;
            }
            currentNode = currentNode.nextNode;
            currentIndex++;
        }
        return -1;
    }

    findNode(key) {
        let currentNode = this.#head;
        while (currentNode !== null) {
            if (currentNode.key === key) {
                return currentNode;
            }
            currentNode = currentNode.nextNode;
        }
    }

    removeAt(index) {
        if (index >= 0 && index < this.#size) {
            this.#size--;

            if (index === 0) {
                this.#head = this.#head.nextNode;
            } else {
                this.at(index - 1).nextNode = this.at(index).nextNode;
            }
        }
    }

    keys() {
        const arr = [];
        let currentNode = this.#head;
        while (currentNode !== null) {
            arr.push(currentNode.key);
            currentNode = currentNode.nextNode;
        }
        return arr;
    }

    values() {
        const arr = [];
        let currentNode = this.#head;
        while (currentNode !== null) {
            arr.push(currentNode.value);
            currentNode = currentNode.nextNode;
        }
        return arr;
    }

    entries() {
        const arr = [];
        let currentNode = this.#head;
        while (currentNode !== null) {
            arr.push([currentNode.key, currentNode.value]);
            currentNode = currentNode.nextNode;
        }
        return arr;
    }

    toString() {
        let str = "", currentNode = this.#head;
        while (currentNode !== null) {
            str += `( ${currentNode.key}: ${currentNode.value} ) -> `;
            currentNode = currentNode.nextNode;
        }
        return str + "null";
    }
}

export default LinkedList;