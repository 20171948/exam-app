import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './comp/home/home.component';
import { UserprofileComponent } from './comp/userprofile/userprofile.component';
import { RegisterComponent } from './comp/register/register.component';
export const routes: Routes = [
  { path: '',
    component: HomeComponent 
},
  { path: 'profile',
    component: UserprofileComponent 
},
  { path: 'register',
    component: RegisterComponent 
},
  { path: '**',
    redirectTo: ''
}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
