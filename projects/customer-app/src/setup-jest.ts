// projects/customer-app/src/setup-jest.ts
// Minimal Angular + Jest setup file

// Provide Buffer globally for libs that expect Node Buffer
import { Buffer } from 'buffer';
if (typeof (globalThis as any).Buffer === 'undefined') {
  (globalThis as any).Buffer = Buffer;
}

// jest-preset-angular convenience: if you have the preset installed we could import it.
// But we will not require it here — we instead init Angular TestBed ourselves below.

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
  // optional log: console.log('[setup-jest] Angular TestBed initialized');
} catch (err) {
  // If this fails, it typically means Angular or zone.js wasn't resolvable.
  // Throw with clear message so the test run fails early.
  throw new Error(
    'Could not initialize Angular TestBed in setup-jest.ts. Ensure @angular packages and zone.js are installed and resolvable.'
  );
}

