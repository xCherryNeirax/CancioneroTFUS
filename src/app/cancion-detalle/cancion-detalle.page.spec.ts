import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CancionDetallePage } from './cancion-detalle.page';

describe('CancionDetallePage', () => {
  let component: CancionDetallePage;
  let fixture: ComponentFixture<CancionDetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CancionDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
