import { initFederation } from '@angular-architects/native-federation';

initFederation({
  'micro1': 'http://micro1.example.com/remoteEntry.json',
  'micro2': 'http://micro2.example.com/remoteEntry.json'
})
  .catch(err => console.error(err))
  .then(_ => import('./bootstrap'))
  .catch(err => console.error(err));
