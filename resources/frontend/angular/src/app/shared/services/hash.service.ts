import { Injectable } from '@angular/core';
import SecureLS from 'secure-ls';

@Injectable({
  providedIn: 'root'
})
export class HashService {
  private ls = new SecureLS({ encodingType: 'aes' });

  setItem(key: string, value: any): void {
    this.ls.set(key, value);
  }

  getItem(key: string): any {
    return this.ls.get(key);
  }

  removeItem(key: string): void {
    this.ls.remove(key);
  }
}
