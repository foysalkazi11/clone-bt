export class BrowserStorage<
  T extends Record<string, unknown> = Record<string, unknown>,
> {
  constructor(private readonly storage: Storage) {}
  getItem<K extends keyof T>(name: K): T[K] | undefined {
    const item = this.storage.getItem(name as string);
    if (item) {
      try {
        return JSON.parse(item);
      } catch (e) {
        console.log(e);
      }
    }
    return undefined;
  }

  setItem<K extends keyof T>(name: K, value: T[K]): void {
    try {
      const data = JSON.stringify(value);
      this.storage.setItem(name as string, data);
    } catch (e) {
      console.log(e);
    }
  }

  removeItem<K extends keyof T>(name: K): void {
    this.storage.removeItem(name as string);
  }

  clear(): void {
    this.storage.clear();
  }
}
