import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EditSuerComponent } from './edit-suer/edit-suer.component';
import { AddUserComponent } from './add-user/add-user.component';

const routes: Routes = [

  {
    path:"edit-user",
    component:EditSuerComponent
  },
  {
    redirectTo:"edit-user", pathMatch:"full", path:""
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
