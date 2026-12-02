import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Drugi } from './drugi';

describe('Drugi', () => {
  let component: Drugi;
  let fixture: ComponentFixture<Drugi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Drugi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Drugi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
