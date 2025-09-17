
import {
  Component,
  Input,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  inject,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-iframe-remote',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="iframe-wrap">
      <ng-container *ngIf="!error(); else errTpl">
        <iframe
          #frame
          class="remote-iframe"
          [attr.id]="'iframe-' + remote"
          [src]="safeUrl"
          (load)="onLoad()"
          frameborder="0"
          allowtransparency="true"
        ></iframe>
        <div *ngIf="loading()" class="loading">Loading…</div>
      </ng-container>

      <ng-template #errTpl>
        <div class="remote-error">
          <p>Remote URL is not available or invalid.</p>
          <div class="actions">
            <button (click)="retry()">Retry</button>
          </div>
        </div>
      </ng-template>
    </div>
  `,
  styles: [
    `
      :host { display:block; height:100% }
      .iframe-wrap{ position:relative; height:100%; width:100%; display:flex; flex-direction:column; }
      
      .remote-iframe {
        flex:1 1 auto;
        width:100%;
        height:100%;
        border:0;
        display:block;
        min-height:0; 
      }

      .loading{
        position:absolute; left:0; right:0; top:0; bottom:0;
        display:flex; align-items:center; justify-content:center;
        pointer-events:none; font-weight:600; color:#666;
      }
      .remote-error{
        height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center;
        color:#666; background:#fafafa; border-radius:6px; padding:16px;
      }
      .remote-error .actions{ margin-top:12px; }
    `,
  ],
})
export class IframeRemoteComponent implements AfterViewInit, OnDestroy {
  @Input() remote?: 'customer' | 'order' | string;
  @ViewChild('frame', { static: false }) frameEl!: ElementRef<HTMLIFrameElement>;

  private sanitizer = inject(DomSanitizer);
  loading = signal(true);
  ready = signal(false);
  error = signal(false);

  // initialize to a sanitized value to avoid 'unsafe value' on first render
  safeUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl('about:blank');

  ngAfterViewInit(): void {
    this.setupUrl();
    // register a small map so other code can message frames:
    (window as any).__mf_iframe_map = (window as any).__mf_iframe_map || {};
    setTimeout(() => {
      if (this.frameEl?.nativeElement && this.remote) {
        (window as any).__mf_iframe_map[this.remote] = this.frameEl.nativeElement;
      }
    }, 50);
  }

  ngOnDestroy(): void {
    if (this.remote) {
      (window as any).__mf_iframe_map = (window as any).__mf_iframe_map || {};
      delete (window as any).__mf_iframe_map[this.remote];
    }
  }

  private setupUrl() {
    const r =
      this.remote === 'customer'
        ? 'http://localhost:4201'
        : this.remote === 'order'
        ? 'http://localhost:4202'
        : '';

    if (!r) {
      this.error.set(true);
      this.loading.set(false);
      this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl('about:blank');
      return;
    }

    
    this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(r);
    this.loading.set(true);
    this.error.set(false);

    
    fetch(r, { method: 'GET' })
      .then(resp => {
        if (!resp.ok) {
          this.error.set(true);
          this.loading.set(false);
        }
      })
      .catch(() => {
        
        this.error.set(true);
        this.loading.set(false);
      });
  }

  onLoad() {
    this.loading.set(false);
    this.ready.set(true);

    if (this.remote && this.frameEl?.nativeElement) {
      (window as any).__mf_iframe_map = (window as any).__mf_iframe_map || {};
      (window as any).__mf_iframe_map[this.remote] = this.frameEl.nativeElement;
    }

    
    try {
      const w = this.frameEl?.nativeElement?.contentWindow;
      if (w) {
        w.postMessage({ type: 'microfrontend:init', payload: { name: this.remote } }, '*');
      }
    } catch (e) {
      
    }
  }

  retry() {
    this.loading.set(true);
    this.error.set(false);
    this.setupUrl();
    setTimeout(() => {
      try {
        this.frameEl?.nativeElement?.contentWindow?.location?.reload();
      } catch (e) {}
    }, 200);
  }
}
