
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    
    <aside class="left-nav">
      <ul>
        <li><a (click)="go('customer')" routerLink="/home" >👤 Customer</a></li>
        <li><a (click)="go('order')" routerLink="/home" >📦 Order</a></li>
      </ul>
    </aside>
  `,
  styles: [
    `
      .topbar { height:56px; background:#0b66c2; color:white; display:flex; align-items:center; padding:0 16px; }
      .brand { font-weight:700; }
      .top-links { margin-left:auto; }
      .top-links a { color: #fff; text-decoration:underline; margin-left:12px; }
      .left-nav { position:fixed; left:0; top:56px; bottom:0; width:200px; background:#0b66c2; color:#fff; padding:16px; }
      .left-nav ul { list-style:none; padding:0; margin:0; }
      .left-nav li { margin:8px 0; }
      .left-nav a { color:#fff; text-decoration:none; }
    `
  ]
})
export class HeaderComponent {
  go(_r: string) {
    
  }
}
