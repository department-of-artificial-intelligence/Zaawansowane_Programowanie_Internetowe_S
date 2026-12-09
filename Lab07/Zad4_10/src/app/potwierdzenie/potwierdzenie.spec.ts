import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Potwierdzenie } from './potwierdzenie';

describe('Potwierdzenie', () => {
  let component: Potwierdzenie;
  let fixture: ComponentFixture<Potwierdzenie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Potwierdzenie],
    }).compileComponents();

    fixture = TestBed.createComponent(Potwierdzenie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
