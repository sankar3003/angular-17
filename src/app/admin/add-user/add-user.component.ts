import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { Style } from 'util';


@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.scss',

})
export class AddUserComponent {
  navStyle = 'font-size: 1.2rem; color: cornflowerblue;';
  userName:string = "Salar"
}
