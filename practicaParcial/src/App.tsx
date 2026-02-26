import { useEffect, useState } from 'react';
import { DoublyCircularList } from './structures/DoublyCircularList';
import type { Product } from './types/Product';
import { ProductCarousel } from './components/ProductCarousel';
import './App.css';

interface ListNode {
  product: Product;
  next: ListNode | null;
  prev: ListNode | null;
}

export default function App() {
  const [list] = useState<DoublyCircularList>(() => {
    const newList = new DoublyCircularList();

    const products: Product[] = [
      {
        id: 1,
        name: 'Laptop Profesional',
        price: 5899900,
        description: 'Potente laptop para trabajo profesional',
      },
      {
        id: 2,
        name: 'Smartphone Premium',
        price: 3499900,
        description: 'Último modelo con cámara de 108MP',
      },
      {
        id: 3,
        name: 'Auriculares Inalámbricos',
        price: 799900,
        description: 'Sonido de calidad premium con cancelación de ruido',
      },
      {
        id: 4,
        name: 'Smartwatch Deportivo',
        price: 649900,
        description: 'Reloj inteligente con múltiples sensores',
      },
      {
        id: 5,
        name: 'Teclado Mecánico',
        price: 450000,
        description: 'Switches RGB personalizables',
      },
    ];

    products.forEach((product) => newList.append(product));
    return newList;
  });

  const [currentNode, setCurrentNode] = useState<ListNode | null>(() => {
    const head = list.getHead();
    if (head) {
      return {
        product: head.product,
        next: head.next,
        prev: head.prev,
      } as ListNode;
    }
    return null;
  });

  const handleNext = () => {
    if (!currentNode || !currentNode.next) return;

    const nextNode = currentNode.next;
    setCurrentNode({
      product: nextNode.product,
      next: nextNode.next,
      prev: nextNode.prev,
    } as ListNode);
  };

  const handlePrevious = () => {
    if (!currentNode || !currentNode.prev) return;

    const prevNode = currentNode.prev;
    setCurrentNode({
      product: prevNode.product,
      next: prevNode.next,
      prev: prevNode.prev,
    } as ListNode);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNode((prevNode) => {
        if (!prevNode || !prevNode.next) return prevNode;

        const nextNode = prevNode.next;
        return {
          product: nextNode.product,
          next: nextNode.next,
          prev: nextNode.prev,
        } as ListNode;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1>Carrusel de Productos</h1>
        </header>

        <main className="app-main">
          <ProductCarousel
            product={currentNode?.product || null}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        </main>

        <footer className="app-footer">
          <p>
            Los productos avanzan automáticamente cada 3 segundos o usa los
            botones para navegar
          </p>
        </footer>
      </div>
    </div>
  );
}
