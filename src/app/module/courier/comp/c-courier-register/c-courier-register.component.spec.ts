import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CCourierRegisterComponent } from './c-courier-register.component';

describe('CCourierRegisterComponent', () => {
  let component: CCourierRegisterComponent;
  let fixture: ComponentFixture<CCourierRegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CCourierRegisterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CCourierRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
