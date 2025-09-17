
import { environment } from './environments/environment';

async function start() {
  try {
    if (environment.enableNativeFederation) {
      try {
        
        const { initFederation } = await import('@angular-architects/native-federation');
        await initFederation().catch(err => {
          console.error('[main] initFederation failed', err);
        });
      } catch (err) {
        console.warn('[main] native federation runtime not available', err);
      }
    } else {
      console.log('[main] skipping native federation init (DEV_IFRAME)');
    }

    
    await import('./bootstrap');
    console.log('[main] remote bootstrap complete');
  } catch (err) {
    console.error('[main] bootstrap failed', err);
  }
}

void start();
