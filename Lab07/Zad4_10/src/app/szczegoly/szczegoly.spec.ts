import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Szczegoly } from './szczegoly';

describe('Szczegoly', () => {
  let component: Szczegoly;
  let fixture: ComponentFixture<Szczegoly>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Szczegoly],
    }).compileComponents();

    fixture = TestBed.createComponent(Szczegoly);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
