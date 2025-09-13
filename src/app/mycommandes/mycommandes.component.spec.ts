import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MycommandesComponent } from './mycommandes.component';

describe('MycommandesComponent', () => {
  let component: MycommandesComponent;
  let fixture: ComponentFixture<MycommandesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MycommandesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MycommandesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
