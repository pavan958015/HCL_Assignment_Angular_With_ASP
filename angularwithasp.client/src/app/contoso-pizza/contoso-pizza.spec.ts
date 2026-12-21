import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { ContosoPizza } from './contoso-pizza';

describe('ContosoPizza', () => {
  let component: ContosoPizza;
  let fixture: ComponentFixture<ContosoPizza>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContosoPizza],
      imports: [HttpClientTestingModule, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ContosoPizza);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
