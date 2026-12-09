import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Zdjecie } from './zdjecie';

describe('Zdjecie', () => {
  let component: Zdjecie;
  let fixture: ComponentFixture<Zdjecie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zdjecie],
    }).compileComponents();

    fixture = TestBed.createComponent(Zdjecie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
