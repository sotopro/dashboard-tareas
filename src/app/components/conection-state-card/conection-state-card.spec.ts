import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConectionStateCard } from './conection-state-card';

describe('ConectionStateCard', () => {
  let component: ConectionStateCard;
  let fixture: ComponentFixture<ConectionStateCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConectionStateCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConectionStateCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
