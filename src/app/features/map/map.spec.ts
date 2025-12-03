import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MapComponent } from './map';

describe('MapComponent', () => {
  let component: MapComponent;
  let fixture: ComponentFixture<MapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapComponent]   // Correct for standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(MapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // Basic test
  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // DOM render test
  it('should render map container in DOM', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#map')).toBeTruthy();
  });

  // Method test (only if your component has initMap() method)
  // it('should call initMap method', () => {
  //   const spy = spyOn(component as any, 'initMap').and.callThrough();
  //   component.ngOnInit();
  //   expect(spy).toHaveBeenCalled();
  // });
});
