import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PacksListeComponent } from './packs-liste.component';

describe('PacksListeComponent', () => {
  let component: PacksListeComponent;
  let fixture: ComponentFixture<PacksListeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PacksListeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PacksListeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
