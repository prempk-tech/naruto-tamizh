import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnihomeComponent } from './anihome.component';

describe('AnihomeComponent', () => {
  let component: AnihomeComponent;
  let fixture: ComponentFixture<AnihomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnihomeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AnihomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
