import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SafeUrlPipe } from "./safe-url.pipe";

@Component({
  standalone: true,
  selector: 'iframe-remote',
  template: `
    <div style="height:100vh; display:flex; flex-direction:column">
      <div style="padding:8px; background:#f3f3f3">Remote: {{url}}</div>
      <iframe [src]="url | safeUrl" style="flex:1;border:0;width:100%"></iframe>
    </div>
  `,
  imports: [SafeUrlPipe]
})
export class IframeRemoteComponent {
  url = '';
  constructor(route: ActivatedRoute){
    const remote = route.snapshot.paramMap.get('remote');
    // map route param to dev host
    this.url = remote === 'customer' ? 'http://localhost:4201' : 'http://localhost:4202';
  }
}
