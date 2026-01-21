import { Injectable } from '@nestjs/common';
import { log } from 'console';

@Injectable()
export class CounterService {
  private counter = { count: 0 };

  getCounter() {
    return {
      count: this.counter.count,
      message: 'Contador actual',
      timestamp: new Date().toISOString(),
      status: 'success',
    };
  }

  async createCounter(valor: string) {

    const porDos = Number(valor) * 2;


    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${valor}`, {

          method: 'GET',
        });

    const data = await response.json();

    // console.log(data.results);
        

    
    // const numeroPokemon = data.results[0].url.split('/');
    // const indicePoke = numeroPokemon[numeroPokemon.length - 2]
    // console.log(indicePoke);
    
    return {

      valorDuplicado: porDos,
      pokemon: data
    }
  }




  incrementCounter() {
    this.counter.count += 1;
    return this.counter;
  }

  multiply(factor: number) {
    this.counter.count *= factor;
    return this.counter;
  }

  resetCounter() {
    this.counter.count = 0;
    return this.counter;
  }
}


