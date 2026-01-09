import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Users } from './users/users';
import { Setting } from './setting/setting';

export const routes: Routes = [
      { path: 'dashboard', component: Dashboard},
      {path:'users',component:Users},
      {path:'setting',component:Setting},
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }


];
