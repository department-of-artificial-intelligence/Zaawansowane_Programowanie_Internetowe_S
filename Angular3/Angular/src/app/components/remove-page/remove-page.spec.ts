import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemovePage } from './remove-page';

describe('RemovePage', () => {
  let component: RemovePage;
  let fixture: ComponentFixture<RemovePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemovePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemovePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
