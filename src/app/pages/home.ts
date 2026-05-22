import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { HttpClientModule } from '@angular/common/http';
import { ViaCepService } from '../services/via-cep.service';
import { CepResponse } from '../models/cep-response';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  formulario: FormGroup;

  endereco: CepResponse | null = null;

  loading = false;

  mensagemErro = '';

  constructor(
    private fb: FormBuilder,
    private viaCepService: ViaCepService
  ) {

    this.formulario = this.fb.group({
      cep: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{8}$')
        ]
      ]
    });

  }

  buscarCep() {

    this.mensagemErro = '';
    this.endereco = null;

    if (this.formulario.invalid) {
      this.mensagemErro =
        'Digite um CEP válido com 8 números.';
      return;
    }

    const cep = this.formulario.value.cep;

    this.loading = true;

    this.viaCepService.buscarCep(cep).subscribe({

      next: (dados) => {

        this.loading = false;

        if (dados.erro) {
          this.mensagemErro =
            'CEP não encontrado.';
          return;
        }

        this.endereco = dados;
      },

      error: () => {

        this.loading = false;

        this.mensagemErro =
          'Erro ao buscar CEP.';

      }

    });

  }

}