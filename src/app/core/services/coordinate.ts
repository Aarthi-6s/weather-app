import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CoordinateService {
  private coordinateSubject = new Subject<{ lat: number; lng: number }>();

  // Observable to subscribe
  coordinates$ = this.coordinateSubject.asObservable();

  // Emit coordinates
  sendCoordinates(lat: number, lng: number) {
    this.coordinateSubject.next({ lat, lng });
  }
}
