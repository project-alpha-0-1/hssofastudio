import { TestBed } from '@angular/core/testing';
import { Order, OrderLine, orderEmail, orderMessage, orderWhatsapp } from './order';
import { shop } from './shop.config';

const line: OrderLine = {
  category: 'sofas',
  product: 'aangan',
  finish: 'Teal',
  size: '3 seater, 215 cm',
  quantity: 2,
};
const customer = { name: 'Asha & Ravi', phone: '9876543210', address: '12 MG Road', note: '' };

describe('Order', () => {
  beforeEach(() => localStorage.clear());

  it('merges the same choice and keeps different ones apart', () => {
    const order = TestBed.inject(Order);
    order.add(line);
    order.add({ ...line, quantity: 1 });
    order.add({ ...line, finish: 'Rust' });
    expect(order.lines().map((l) => l.quantity)).toEqual([3, 2]);
    expect(order.count()).toBe(5);
  });

  it('keeps quantities between 1 and 99', () => {
    const order = TestBed.inject(Order);
    order.add(line);
    order.setQuantity(0, 0);
    expect(order.lines()[0].quantity).toBe(1);
    order.setQuantity(0, 500);
    expect(order.lines()[0].quantity).toBe(99);
  });

  it('saves the list, and drops products that no longer exist when loading it', () => {
    localStorage.setItem('order-list', JSON.stringify([line, { ...line, product: 'gone' }, null]));
    const order = TestBed.inject(Order);
    expect(order.lines()).toEqual([line]);
    order.remove(0);
    TestBed.tick();
    expect(localStorage.getItem('order-list')).toBe('[]');
  });

  it('starts empty when the saved list is damaged', () => {
    localStorage.setItem('order-list', '{oops');
    expect(TestBed.inject(Order).lines()).toEqual([]);
  });
});

describe('order message', () => {
  it('lists the choice and the customer', () => {
    const text = orderMessage([line], customer);
    for (const part of [
      'Aangan three-seater',
      'Upholstery: Teal',
      '3 seater, 215 cm',
      'Quantity: 2',
      '12 MG Road',
    ]) {
      expect(text).toContain(part);
    }
    expect(text).not.toContain('Note:');
  });

  it('survives being put in a link', () => {
    const whatsapp = new URL(orderWhatsapp([line], customer));
    expect(whatsapp.pathname).toBe(`/${shop.whatsapp}`);
    expect(whatsapp.searchParams.get('text')).toBe(orderMessage([line], customer));
    const email = new URL(orderEmail([line], customer));
    expect(email.searchParams.get('subject')).toBe('Order from Asha & Ravi');
  });
});
