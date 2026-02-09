import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common'; // Aquí reside 'number' y 'date'
import { AppComponent } from './app.component';
import { CryptoDataService } from './core/services/crypto-data.service';
import { HighlightChangeDirective } from './highlight-change.directive';

@NgModule({
  declarations: [
    AppComponent, 
    HighlightChangeDirective
  ],
  imports: [
    BrowserModule,
    CommonModule
  ],
  providers: [CryptoDataService],
  bootstrap: [AppComponent]
})
export class AppModule { }