import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-convertidor',
  templateUrl: './convertidor.component.html',
  styleUrls: ['./convertidor.component.css']
})
export class ConvertidorComponent implements OnInit {
  cantidad = 0;
  tengo = 'USD';
  quiero = 'EUR';
  total = 0;

  monedas: string[] = ['USD', 'EUR', 'PEN'];

  constructor() { }

  ngOnInit(): void {
  }

  convertir() {
    switch(this.tengo) {
      case 'USD':
        if(this.quiero === 'USD'){
          this.total = this.cantidad
        } 
        if(this.quiero === 'EUR') {
          this.total = this.cantidad * 0.84
        }
        if(this.quiero === 'PEN') {
          this.total = this.cantidad * 3.47
        }
        break;     
      case 'EUR':
        if(this.quiero === 'USD'){
          this.total = this.cantidad * 1.16
        } 
        if(this.quiero === 'EUR') {
          this.total = this.cantidad
        }
        if(this.quiero === 'PEN') {
          this.total = this.cantidad * 4.04
        }
        break;
      case 'PEN':
        if(this.quiero === 'USD'){
          this.total = this.cantidad * 0.29
        } 
        if(this.quiero === 'EUR') {
          this.total = this.cantidad * 0.25
        }
        if(this.quiero === 'PEN') {
          this.total = this.cantidad
        }
      break;
    }
  }
}
