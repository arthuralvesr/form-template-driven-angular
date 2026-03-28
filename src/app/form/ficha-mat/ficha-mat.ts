import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-ficha-mat',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './ficha-mat.html',
  styleUrl: './ficha-mat.css',
})
export class FichaMat {

  nome: string = '';
  email: string = '';
  idade: number | null = null;
  senha: string = '';
  senhaConfirmar: string = '';
  genero: string = '';
  cidade: string = '';
  termos: boolean = false;


  maiorIdade(): boolean {
    return this.idade !== null && this.idade >= 18;
  }

  senhasConferem(): boolean {
    return this.senha === this.senhaConfirmar;
  }

  enviar(propForm: NgForm) {

    if (propForm.valid) {
      alert('Enviado');
    } else {
      alert('Não foi válido');
    }
  }

}
