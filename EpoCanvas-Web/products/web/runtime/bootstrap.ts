import type { ProductServices } from '../../../shared/core-ports/product-services';
import { createWorkbench } from '../../../adapters/testing/workbench';
import { RemoteTestApplication } from '../../../adapters/testing/remote-application';

/** Browser releases are immutable TEST ONLY per r29 NC-003. Never a production API switch. */
export function bootstrapWeb():Promise<ProductServices>{
  const params=new URL(window.location.href).searchParams;
  const mode=params.get('backend');
  const requested=params.get('fixture');
  if(requested&&!['standard','community','empty'].includes(requested))return Promise.reject(Error('Unknown isolated fixture.'));
  const fixture: 'standard'|'community'|'empty'=requested==='standard'?'standard':requested==='empty'?'empty':'community';
  if(mode==='production')return Promise.reject(Error('BLOCKED_BY_R29: Production Web is forbidden by §31.3 NC-003.'));
  if(mode==='service')return RemoteTestApplication.connect({fixture});
  if(mode&&mode!=='local')return Promise.reject(Error('Unknown test configuration.'));
  return Promise.resolve(createWorkbench({fixture}));
}
