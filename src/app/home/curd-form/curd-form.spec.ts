import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurdForm } from './curd-form';

describe('CurdForm', () => {
  let component: CurdForm;
  let fixture: ComponentFixture<CurdForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurdForm],
    }).compileComponents();

    fixture = TestBed.createComponent(CurdForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
