export abstract class InMemoryDAO<T> {
  private currentId: number;
  private readonly objects: T[] = [];

  protected constructor() {
    this.currentId = 1;
  }

  protected findMany(condition: (object: T) => boolean): T[] {
    return this.objects.filter(condition);
  }

  protected findOne(condition: (object: T) => boolean): T | null {
    return this.objects.find(condition) ?? null;
  }

  insert(object: T): void {
    this.setIdIfPossible(object);
    this.objects.push(object);
  }

  private setIdIfPossible(object: T): void {
    try {
      if (!("id" in (object as object))) {
        return;
      }
      (object as any).id = this.currentId;
      this.currentId++;
    } catch (e) {
      //
    }
  }
}
