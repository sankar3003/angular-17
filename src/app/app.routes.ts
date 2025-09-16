import { Routes } from '@angular/router';
import { UserModule } from './user/user.module';
import { AdminModule } from './admin/admin.module';

export const routes: Routes = [
  // {
  //   path:'comp1',
  //   loadComponent: () => import('./comp1/comp1.component').then(c => c.Comp1Component)
  // }

  {
    path:"admin",
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule)
  },
  {
    path:"adduser",
    loadComponent:()=>import("./admin/add-user/add-user.component").then(c=>c.AddUserComponent    )
  }
];
