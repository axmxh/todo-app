import { BrowserModule } from '@angular/platform-browser';
import { NgModule, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { TodosService } from './services/todos.service';
import { AppComponent } from './app.component';
import { DateComponent } from './date/date.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [AppComponent, DateComponent],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [provideZoneChangeDetection(), provideHttpClient(), TodosService],
  bootstrap: [AppComponent],
})
export class AppModule {}
