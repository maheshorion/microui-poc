import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ContainerConfigService {
  private cfg: Record<string, any> = {};

  set(key: string, value: any) {
    this.cfg[key] = value;
  }

  get<T = any>(key: string, fallback?: T): T | undefined {
    return (this.cfg[key] ?? fallback) as T;
  }

  clear() {
    this.cfg = {};
  }
}
