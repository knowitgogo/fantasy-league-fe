import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RecycleBin {
  constructor(private http: HttpClient) {}

  getRecycleBin() {
    return this.http.get(
      'http://127.0.0.1:8000/api/admin/recycle-bin-api',
    );
  }
}
