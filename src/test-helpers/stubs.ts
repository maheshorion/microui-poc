import { Component, Input } from '@angular/core'; 
 
@Component({ selector: 'customer-avatar', template: '' }) 
export class CustomerAvatarStub { @Input() src: string | undefined; } 
 
@Component({ selector: 'customer-preview', template: '' }) 
export class CustomerPreviewStub { @Input() customer: any; } 
