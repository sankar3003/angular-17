import { CommonModule } from '@angular/common';
import { Component, computed, effect, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signal.component.html',
  styleUrl: './signal.component.scss'
})
export class SignalComponent implements OnInit {

// a = 10
// b=20
// c = this.a+this.b

a = signal(10)
b = signal(10)
c = computed(()=>  this.a()+ this.b())

price = signal(100)
qty= signal(2)

total = computed(()=>this.price()* this.qty())
  counter=  signal(0);
userSignal:any = signal(['sdf' , 'sdfs'])

constructor(){
  effect(()=>{
    console.log('signla chnaegs', this.counter())
    console.log('signla chnaegs', this.userSignal())

  })
}
  ngOnInit(): void {
    debugger
    console.log(this.c())
 this.a.set(50)
    console.log("c" , this.c())
  }



  updateCounter(label:string){
this.userSignal.update((values:any)=> [...values, 'bluw'] )

    if(label=='inc'){
    this.counter.update(c=>c+1)
    }else{
    this.counter.update(c=>c-1)
    }

  }
}
