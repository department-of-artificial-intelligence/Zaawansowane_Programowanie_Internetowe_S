import { Injectable, signal } from '@angular/core';
import { Page } from '../model/page';

@Injectable({ providedIn: 'root' })
export class PageService {

    private pagesCollection = signal<Page[]>([
        { id: 1, name: "Angular", url: "https://angular.dev", description: "Dokumentacja frameworka Angular" },
        { id: 2, name: "MDN", url: "https://developer.mozilla.org", description: "Wszystko o HTML, CSS i JS" },
        { id: 3, name: "GitHub", url: "https://github.com", description: "Hosting repozytoriów git" }
    ]);

    pages = this.pagesCollection.asReadonly();
    private nextId = 4;

    findById(id: number): Page | undefined {
        return this.pagesCollection().find(p => p.id === id);
    }

    addPage(name: string, url: string, description: string) {
        const page: Page = { id: this.nextId++, name, url, description };
        this.pagesCollection.update(list => [...list, page]);
    }

    removePage(id: number) {
        this.pagesCollection.update(list => list.filter(p => p.id !== id));
    }
}