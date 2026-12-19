import type {OrganizationChange as Change, OrganizationCommitResult as Outcome, OrganizationManagementPort} from '../../../shared/core-ports/organization-management';
import type {OwnerFence} from '../../../shared/core-ports/ui-owner';
import {sameFence} from '../../../shared/view-model/fence';
import type {SyntheticOrganizationAuthority} from './index';

/** Isolated, memory-only. One immutable review per handle. No ECIPC extension. */
export function localManagement(authority:SyntheticOrganizationAuthority, current:(f:OwnerFence)=>boolean, update:(change:Change)=>void):OrganizationManagementPort {
  type Entry={fence:OwnerFence, revision:number, change:Change, expiresAt:number, outcome?:Outcome};
  const reviews=new Map<string,Entry>();
  let seq=0;
  const invalid={status:'revoked',reason:'Access or review changed. Reopen the current details. / 權限或審閱內容已變更，請重新開啟。'} as const;
  function get(id:string,f:OwnerFence){
    const item=reviews.get(id);
    return item&&current(f)&&sameFence(f,item.fence)?item:undefined;
  }
  return {
    async review(input,fence){
      if(!current(fence))return invalid;
      const change=structuredClone(input);
      const plan=authority.prepare(change);
      if(!plan)return {status:'denied',reason:'Check this object’s permissions and entries. Use a new synthetic contact such as iris for invitations. / 請核對本項權限與內容，邀請請用尚未加入的合成聯絡人，如 iris。'};
      for(const [key,val] of reviews)if(!val.outcome&&Date.now()>=val.expiresAt)reviews.delete(key);
      const reviewHandle='local-review-'+(++seq);
      const expiresAt=Date.now()+60000;
      reviews.set(reviewHandle,{fence:{...fence},revision:authority.projection().revision,change,expiresAt});
      return {status:'prepared',reviewHandle,expiresAt,summary:[plan.scope,plan.detail,'Only this isolated session changes. / 僅變更本次隔離工作階段。']};
    },
    async confirm(id,fence){
      const item=get(id,fence);
      if(!item)return invalid;
      if(item.outcome)return item.outcome;
      if(Date.now()>=item.expiresAt||item.revision!==authority.projection().revision)return invalid;
      const plan=authority.prepare(item.change);
      if(!plan)return invalid;
      plan.apply();
      item.outcome={status:'confirmed',summary:plan.effect};
      update(item.change);
      return item.outcome;
    },
    async reconcile(id,fence){return get(id,fence)?.outcome??invalid;},
    async cancel(id){if(!reviews.get(id)?.outcome)reviews.delete(id);}
  };
}
