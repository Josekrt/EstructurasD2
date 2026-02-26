import type { Product } from '../types/Product';

class Node {
  product: Product;
  next: Node | null = null;
  prev: Node | null = null;

  constructor(product: Product) {
    this.product = product;
  }
}

export class DoublyCircularList {
  private head: Node | null = null;
  private tail: Node | null = null;
  private size: number = 0;


  append(product: Product): void {
    const newNode = new Node(product);

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
      newNode.next = newNode;
      newNode.prev = newNode;
    } else {
      
      if (this.tail === null) return;
      
      this.tail.next = newNode;
      newNode.prev = this.tail;
      newNode.next = this.head;
      if (this.head !== null) {
        this.head.prev = newNode;
      }
      this.tail = newNode;
    }

    this.size++;
  }

  getHead(): Node | null {
    return this.head;
  }

  getNext(node: Node): Node | null {
    return node.next;
  }

  getPrev(node: Node): Node | null {
    return node.prev;
  }

  getSize(): number {
    return this.size;
  }


  isEmpty(): boolean {
    return this.size === 0;
  }

  getAllProducts(): Product[] {
    const products: Product[] = [];
    if (this.head === null) return products;

    let current: Node | null = this.head;
    for (let i = 0; i < this.size; i++) {
      if (current !== null) {
        products.push(current.product);
        current = current.next;
      }
    }
    return products;
  }
}
