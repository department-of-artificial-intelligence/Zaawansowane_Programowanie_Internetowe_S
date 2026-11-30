import { Component, signal } from '@angular/core';
@Component({
selector: 'app-first',
imports: [],
templateUrl: './first.component.html',
styleUrl: './first.component.css',
})
export class First {
style = {"font-size.px":12, "color":"red" }
protected readonly h1Class = signal({});
protected readonly title = signal("Pierwsza wartosc przekazana z komponentu");
method() { return "Wartosc zwrocona z metody"; }
onClick() {
this.title.set("Po kliknieciu");
this.h1Class.set({"selected":true, "clicked":false});
}
}