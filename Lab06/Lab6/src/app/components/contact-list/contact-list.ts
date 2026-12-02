import { Component, computed, OnInit, signal } from '@angular/core';
import { Contact } from '../../model/contact';
import { Email } from '../../model/email';
import { createGuid } from '../../model/guid';
@Component({
    selector: 'app-contact-list',
    templateUrl: './contact-list.html',
    styleUrl: './contact-list.css',
})
export class ContactList implements OnInit {
    protected contacts = signal<Contact[]>([]);
    protected isListShown = signal(true);
    protected title = computed(() => this.isListShown() ? "Ukryj listę":
        "Pokaż listę")
    ngOnInit(): void {
        this.contacts.set([
            new Contact(createGuid(), "Ala", "Kot",
                'Female',
                [
                    new Email(
                        "ala.kot@przyklad.pl",
                        { id: createGuid(), name: "Prywatny" })
                ],
                23),
            new Contact(createGuid(), "Tomasz", "Nowak",
                'Male',
                [
                    new Email(
                        "tomasz.nowak@przyklad.pl",
                        { id: createGuid(), name: "Służbowy" })
                ],
                34),
            new Contact(createGuid(), "Cezary", "Adamski",
                'Male',
                [
                    new Email("cezary.adamski@przyklad.pl",
                        { id: createGuid(), name: "Inny" })
                ],
                45)
        ]);
    }
    protected onClick() {
        this.isListShown.update(shown => !shown);
    }
}