import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableServices } from './table-services';

describe('TableServices', () => {
  let component: TableServices;
  let fixture: ComponentFixture<TableServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableServices]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
