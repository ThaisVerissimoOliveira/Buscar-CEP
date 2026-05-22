import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CepResponse } from '../models/cep-response';

@Injectable({
  providedIn: 'root'
})
export class ViaCepService {

  private apiUrl = 'https://viacep.com.br/ws';

  constructor(private http: HttpClient) {}

  buscarCep(cep: string): Observable<CepResponse> {
    return this.http.get<CepResponse>(
      `${this.apiUrl}/${cep}/json/`
    );
  }
}