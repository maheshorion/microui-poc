// Minimal Angular + Jest setup file (projects/container-app/src/setup-jest.ts)
import { Buffer } from 'buffer';
if (typeof (globalThis as any).Buffer === 'undefined') {
  (globalThis as any).Buffer = Buffer;
}

import 'zone.js';
import 'zone.js/testing';

import { getTestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';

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
