import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page.component';
import { ViewLogComponent } from './view-log/view-log.component';
import { TrackMoodComponent } from './track-mood/track-mood.component';

const routes: Routes = [
    { path: '', component: HomePageComponent},
    { path: 'view-log', component: ViewLogComponent},
    { path: 'track-mood', component: TrackMoodComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
