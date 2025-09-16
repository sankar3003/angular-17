import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Comp1Component } from './comp1/comp1.component';
import { Comp2Component } from './comp2/comp2.component';
import { HighlightDirective } from './highlight.directive';
import { SignalComponent } from './signal/signal.component';
import { UserModule } from './user/user.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, RouterModule,FormsModule,
     Comp1Component, HighlightDirective ,Comp2Component , UserModule,
     SignalComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  userName:string ="I am sankar"
  title = 'Angular17Project';
  count?: number=0;
  url:string="https://www.google.com"
isadmin:boolean=false
  updateCount(count:number){
this.count = count
  }

  submit(){
    console.log("form submitted");
  }
}
