// Provide Buffer globally if needed
import { Buffer } from 'buffer';
if (typeof (globalThis as any).Buffer === 'undefined') {
  (globalThis as any).Buffer = Buffer;
}

// Load zone.js for Angular testing
import 'zone.js';
import 'zone.js/testing';

// Angular TestBed initialization
import { getTestBed } from '@angular/core/testing';
import {
  BrowserTestingModule,
  platformBrowserTesting
} from '@angular/platform-browser/testing';

try {
  getTestBed().initTestEnvironment(
    BrowserTestingModule,
    platformBrowserTesting()
  );
} catch (err) {
  throw new Error(
    'Could not initialize Angular TestBed in setup-jest.ts. Ensure @angular packages and zone.js are installed and resolvable.'
  );
}

